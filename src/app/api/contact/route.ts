import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import { generateFibcSpecPdf } from "@/lib/fibc/generateSpecPdf";
import {
  EmailConfigError,
  EmailDeliveryError,
  sendWebsiteEmail,
} from "@/lib/email/mailer";

// Simple per-IP sliding window rate limiter to protect against spam/abuse
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 10;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (rateLimitMap.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitMap.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateLimitMap.set(ip, recent);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const fibcConfigSchema = z
  .object({
    bagSelection: z.string().nullable().optional(),
    construction: z.string().nullable(),
    containerSpouts: z.number().optional(),
    lifting: z.string().nullable(),
    filling: z.string().nullable(),
    discharge: z.string().nullable(),
    specialFeature: z.string().nullable(),
    specs: z.object({
      safeWorkingLoad: z.string(),
      safetyFactor: z.string(),
      lengthCm: z.string(),
      widthCm: z.string(),
      heightCm: z.string(),
      fabricGsm: z.string(),
      fabricColour: z.string(),
      customColourHex: z.string().optional(),
      lamination: z.string(),
      innerLiner: z.string(),
      printing: z.string().nullable(),
      uvStabilisation: z.string(),
      quantity: z.string(),
      additionalInstructions: z.string().optional(),
    }),
  })
  .optional();

const schema = z.object({
  name: z.string().min(2),
  company: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(7),
  productCategory: z.string().min(1),
  quantity: z.string().min(1),
  specifications: z.string().optional(),
  deliveryDestination: z.string().min(1),
  message: z.string().optional(),
  fibcConfig: fibcConfigSchema,
  previewImage: z
    .string()
    .max(5_000_000, "Preview image exceeds maximum allowed size")
    .regex(
      /^data:image\/(?:jpeg|png);base64,[A-Za-z0-9+/=]+$/,
      "Invalid preview image format"
    )
    .optional(),
});

export async function POST(req: NextRequest) {
  try {
    const clientIp =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const data = schema.parse(body);

    const now = new Date();
    const dateStamp = now.toISOString().slice(0, 10).replace(/-/g, "");
    const randomSuffix = Math.random().toString(36).slice(2, 6).toUpperCase();
    const inquiryRef = `VT-FIBC-${dateStamp}-${randomSuffix}`;
    const submittedAt = now.toISOString().slice(0, 10);

    const safe = {
      name: escapeHtml(data.name),
      company: escapeHtml(data.company),
      email: escapeHtml(data.email),
      phone: escapeHtml(data.phone),
      productCategory: escapeHtml(data.productCategory),
      quantity: escapeHtml(data.quantity),
      deliveryDestination: escapeHtml(data.deliveryDestination),
      specifications: data.specifications ? escapeHtml(data.specifications) : "",
      message: data.message ? escapeHtml(data.message) : "",
    };

    const fc = data.fibcConfig;
    const orUnselected = (val: string | null | undefined) =>
      val ? escapeHtml(val) : "Not selected";
    const isContainer = fc?.specialFeature === "Container Bag";
    const isPlaten = fc?.specialFeature === "Platen Bags";
    const fibcHtml = fc
      ? `
  <div style="margin-top: 24px; padding: 16px; background-color: #F8FAFC; border: 1px solid #E5ECEF; border-radius: 8px;">
    <h3 style="color: #005B7F; margin: 0 0 12px 0; font-size: 16px;">Custom FIBC Configuration</h3>
    <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
      <tr><td style="padding: 6px 0; color: #647782; width: 190px;">1. Bag Construction</td><td style="padding: 6px 0; font-weight: 600;">${isContainer ? "Container Bag (Wide Rectangular Cuboid)" : isPlaten ? "Platen Bags (Rectangular Cuboid)" : orUnselected(fc.construction)}</td></tr>
      <tr><td style="padding: 6px 0; color: #647782;">2. Lifting Configuration</td><td style="padding: 6px 0; font-weight: 600;">${isPlaten ? "Integrated Front &amp; Back Vertical Webbing Loops" : orUnselected(fc.lifting)}</td></tr>
      <tr><td style="padding: 6px 0; color: #647782;">3. Top / Filling Option</td><td style="padding: 6px 0; font-weight: 600;">${isContainer ? "Full Right-Side Flap Opening" : isPlaten ? "Closed Top Panel" : orUnselected(fc.filling)}</td></tr>
      <tr><td style="padding: 6px 0; color: #647782;">4. Bottom / Discharge</td><td style="padding: 6px 0; font-weight: 600;">${isContainer || isPlaten ? "Closed Base" : orUnselected(fc.discharge)}</td></tr>
      <tr><td style="padding: 6px 0; color: #647782;">5. Special Features</td><td style="padding: 6px 0; font-weight: 600;">${orUnselected(fc.specialFeature)}</td></tr>
      <tr><td style="padding: 6px 0; color: #647782;">Printing / Branding</td><td style="padding: 6px 0; font-weight: 600;">${orUnselected(fc.specs.printing)}</td></tr>
      <tr><td style="padding: 6px 0; color: #647782;">Safe Working Load</td><td style="padding: 6px 0;">${escapeHtml(fc.specs.safeWorkingLoad)}</td></tr>
      <tr><td style="padding: 6px 0; color: #647782;">Safety Factor</td><td style="padding: 6px 0;">${escapeHtml(fc.specs.safetyFactor)}</td></tr>
      <tr><td style="padding: 6px 0; color: #647782;">Dimensions (L × W × H)</td><td style="padding: 6px 0;">${escapeHtml(fc.specs.lengthCm)} × ${escapeHtml(fc.specs.widthCm)} × ${escapeHtml(fc.specs.heightCm)} cm</td></tr>
      <tr><td style="padding: 6px 0; color: #647782;">Fabric GSM</td><td style="padding: 6px 0;">${escapeHtml(fc.specs.fabricGsm)} GSM</td></tr>
      <tr><td style="padding: 6px 0; color: #647782;">Fabric Colour</td><td style="padding: 6px 0;">${escapeHtml(fc.specs.fabricColour)}${fc.specs.fabricColour === "Custom" && fc.specs.customColourHex ? ` (${escapeHtml(fc.specs.customColourHex)})` : ""}</td></tr>
      <tr><td style="padding: 6px 0; color: #647782;">Lamination</td><td style="padding: 6px 0;">${escapeHtml(fc.specs.lamination)}</td></tr>
      <tr><td style="padding: 6px 0; color: #647782;">Inner Liner</td><td style="padding: 6px 0;">${escapeHtml(fc.specs.innerLiner)}</td></tr>
      <tr><td style="padding: 6px 0; color: #647782;">UV Stabilisation</td><td style="padding: 6px 0;">${escapeHtml(fc.specs.uvStabilisation)}</td></tr>
      <tr><td style="padding: 6px 0; color: #647782;">Quantity</td><td style="padding: 6px 0; font-weight: 600;">${escapeHtml(fc.specs.quantity)}</td></tr>
      ${fc.specs.additionalInstructions ? `<tr><td style="padding: 6px 0; color: #647782;">Additional Instructions</td><td style="padding: 6px 0;">${escapeHtml(fc.specs.additionalInstructions)}</td></tr>` : ""}
    </table>
  </div>`
      : "";

    const attachments: {
      filename: string;
      content: string | Buffer;
      encoding?: string;
      cid?: string;
      contentType?: string;
    }[] = [];

    if (
      data.previewImage &&
      (data.previewImage.startsWith("data:image/jpeg;base64,") ||
        data.previewImage.startsWith("data:image/png;base64,"))
    ) {
      const isJpg = data.previewImage.startsWith("data:image/jpeg;base64,");
      attachments.push({
        filename: isJpg
          ? `Vihani_Bag_Design_${inquiryRef}.jpg`
          : `Vihani_Bag_Design_${inquiryRef}.png`,
        content: data.previewImage.replace(/^data:image\/(?:jpeg|png);base64,/, ""),
        encoding: "base64",
        contentType: isJpg ? "image/jpeg" : "image/png",
      });
    }

    const pdfFilename = `Vihani_FIBC_Quote_${inquiryRef}.pdf`;
    if (fc) {
      try {
        let logoBase64: string | null = null;
        try {
          const logoPath = path.join(process.cwd(), "public", "vihani-logo-white.png");
          if (fs.existsSync(logoPath)) {
            logoBase64 = `data:image/png;base64,${fs.readFileSync(logoPath).toString("base64")}`;
          }
        } catch {
          logoBase64 = null;
        }

        const pdfDoc = generateFibcSpecPdf({
          inquiryRef,
          submittedAt,
          customer: {
            name: data.name,
            company: data.company,
            email: data.email,
            phone: data.phone,
            country: data.deliveryDestination,
            additionalRequirements: data.message,
          },
          config: fc,
          previewImageJpg: data.previewImage,
          logoBase64,
        });
        const pdfBuffer = Buffer.from(pdfDoc.output("arraybuffer"));
        if (!pdfBuffer.length) {
          throw new Error("Generated PDF buffer is empty");
        }
        attachments.push({
          filename: pdfFilename,
          content: pdfBuffer,
          contentType: "application/pdf",
        });
      } catch (pdfErr) {
        console.error("[contact/route] PDF generation failed", {
          inquiryRef,
          error: pdfErr instanceof Error ? pdfErr.message : String(pdfErr),
        });
        return NextResponse.json(
          { error: "Failed to generate quotation specification PDF. Please try again." },
          { status: 500 }
        );
      }
    }

    const quoteIntroHtml = fc
      ? `<p style="font-size: 14px; line-height: 1.6; color: #172B35; margin: 0 0 18px 0;">
          Dear Dhrutika,<br /><br />
          A new FIBC / Jumbo Bag quote request has been submitted through the Vihani Transoceanic website.<br />
          Please find the attached PDF (<strong>${pdfFilename}</strong>) containing the customer's bag design, 3D preview, and complete technical specifications.<br /><br />
          Please review the requirements and contact the customer regarding pricing and production feasibility.<br /><br />
          Regards,<br />
          Vihani Transoceanic Website - Automated Quote System
        </p>`
      : "";

    const emailHtml = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>New Packaging Enquiry — Vihani Transoceanic</title></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #172B35; max-width: 600px; margin: 0 auto; padding: 24px; background-color: #FFFFFF;">
  <div style="border-bottom: 2px solid #005B7F; padding-bottom: 16px; margin-bottom: 24px;">
    <h2 style="color: #005B7F; margin: 0 0 6px 0; font-size: 20px;">
      Vihani Transoceanic Pvt. Ltd.
    </h2>
    <p style="color: #647782; margin: 0; font-size: 14px;">
      ${fc ? "Custom FIBC Bag Quotation Request" : "New Industrial Packaging Requirement"}
    </p>
  </div>
  ${quoteIntroHtml}
  
  <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
    <tr><td style="padding: 10px 0; color: #647782; width: 160px; border-bottom: 1px solid #E5ECEF;">Inquiry Reference</td><td style="padding: 10px 0; font-weight: 600; color: #005B7F; border-bottom: 1px solid #E5ECEF;">${inquiryRef} (${submittedAt})</td></tr>
    <tr><td style="padding: 10px 0; color: #647782; width: 160px; border-bottom: 1px solid #E5ECEF;">Name</td><td style="padding: 10px 0; font-weight: 600; color: #172B35; border-bottom: 1px solid #E5ECEF;">${safe.name}</td></tr>
    <tr><td style="padding: 10px 0; color: #647782; border-bottom: 1px solid #E5ECEF;">Company</td><td style="padding: 10px 0; font-weight: 600; color: #172B35; border-bottom: 1px solid #E5ECEF;">${safe.company}</td></tr>
    <tr><td style="padding: 10px 0; color: #647782; border-bottom: 1px solid #E5ECEF;">Email</td><td style="padding: 10px 0; border-bottom: 1px solid #E5ECEF;"><a href="mailto:${safe.email}" style="color: #005B7F; text-decoration: none;">${safe.email}</a></td></tr>
    <tr><td style="padding: 10px 0; color: #647782; border-bottom: 1px solid #E5ECEF;">Phone</td><td style="padding: 10px 0; color: #172B35; border-bottom: 1px solid #E5ECEF;">${safe.phone}</td></tr>
    <tr><td style="padding: 10px 0; color: #647782; border-bottom: 1px solid #E5ECEF;">Product Category</td><td style="padding: 10px 0; font-weight: 600; color: #005B7F; border-bottom: 1px solid #E5ECEF;">${safe.productCategory}</td></tr>
    <tr><td style="padding: 10px 0; color: #647782; border-bottom: 1px solid #E5ECEF;">Quantity</td><td style="padding: 10px 0; color: #172B35; border-bottom: 1px solid #E5ECEF;">${safe.quantity}</td></tr>
    <tr><td style="padding: 10px 0; color: #647782; border-bottom: 1px solid #E5ECEF;">Delivery Destination</td><td style="padding: 10px 0; color: #172B35; border-bottom: 1px solid #E5ECEF;">${safe.deliveryDestination}</td></tr>
    ${safe.specifications ? `<tr><td style="padding: 10px 0; color: #647782; vertical-align: top; border-bottom: 1px solid #E5ECEF;">Specifications</td><td style="padding: 10px 0; color: #172B35; border-bottom: 1px solid #E5ECEF;">${safe.specifications}</td></tr>` : ""}
    ${safe.message ? `<tr><td style="padding: 10px 0; color: #647782; vertical-align: top; border-bottom: 1px solid #E5ECEF;">Additional Message</td><td style="padding: 10px 0; color: #172B35; border-bottom: 1px solid #E5ECEF;">${safe.message}</td></tr>` : ""}
  </table>
  ${fibcHtml}

  <p style="margin-top: 24px; color: #647782; font-size: 12px; border-top: 1px solid #E5ECEF; padding-top: 16px;">
    Sent via vihanitransoceanic.com enquiry desk
  </p>
</body>
</html>`;

    const result = await sendWebsiteEmail({
      kind: fc ? "quote" : "contact",
      replyTo: data.email,
      subject: fc
        ? "New FIBC Bag Design Quote Request - Vihani Transoceanic"
        : "New Business Enquiry - VIHANI Transoceanic",
      html: emailHtml,
      attachments,
      inquiryRef,
      text: `
New Enquiry from vihanitransoceanic.com (Ref: ${inquiryRef})

Name: ${data.name}
Company: ${data.company}
Email: ${data.email}
Phone: ${data.phone}
Product Category: ${data.productCategory}
Quantity: ${data.quantity}
Delivery: ${data.deliveryDestination}
Specifications: ${data.specifications || "—"}
Message: ${data.message || "—"}
      `.trim(),
    });

    // Send automatic customer confirmation email (never fail internal submission if confirmation fails)
    let confirmationSent = false;
    try {
      const confirmationHtml = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Enquiry Confirmation — Vihani Transoceanic</title></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #172B35; max-width: 600px; margin: 0 auto; padding: 24px; background-color: #FFFFFF;">
  <div style="border-bottom: 2px solid #005B7F; padding-bottom: 16px; margin-bottom: 24px;">
    <h2 style="color: #005B7F; margin: 0 0 6px 0; font-size: 20px;">
      Vihani Transoceanic Pvt. Ltd.
    </h2>
    <p style="color: #647782; margin: 0; font-size: 13px;">
      Industrial Packaging &amp; FIBC Bulk Solutions
    </p>
  </div>

  <p style="font-size: 14px; line-height: 1.65; color: #172B35; margin: 0 0 16px 0;">
    Dear ${safe.name},
  </p>
  <p style="font-size: 14px; line-height: 1.65; color: #172B35; margin: 0 0 16px 0;">
    Thank you for contacting <strong>Vihani Transoceanic Pvt. Ltd.</strong> We confirm that your ${
      fc
        ? "custom FIBC bag specifications and 3D design enquiry"
        : "packaging enquiry"
    } have been received by our team.
  </p>

  <div style="background-color: #F8FAFC; border: 1px solid #E5ECEF; border-radius: 8px; padding: 16px; margin-bottom: 20px;">
    <p style="margin: 0 0 10px 0; font-size: 13px; color: #005B7F; font-weight: 600;">
      Enquiry Summary (Ref: ${inquiryRef})
    </p>
    <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
      <tr><td style="padding: 5px 0; color: #647782; width: 160px;">Reference Number</td><td style="padding: 5px 0; font-weight: 600; color: #172B35;">${inquiryRef}</td></tr>
      <tr><td style="padding: 5px 0; color: #647782;">Date</td><td style="padding: 5px 0; color: #172B35;">${submittedAt}</td></tr>
      <tr><td style="padding: 5px 0; color: #647782;">Company</td><td style="padding: 5px 0; color: #172B35;">${safe.company}</td></tr>
      <tr><td style="padding: 5px 0; color: #647782;">Product Category</td><td style="padding: 5px 0; color: #172B35;">${safe.productCategory}</td></tr>
      <tr><td style="padding: 5px 0; color: #647782;">Quantity</td><td style="padding: 5px 0; color: #172B35;">${safe.quantity}</td></tr>
      <tr><td style="padding: 5px 0; color: #647782;">Delivery Destination</td><td style="padding: 5px 0; color: #172B35;">${safe.deliveryDestination}</td></tr>
      ${
        fc
          ? `<tr><td style="padding: 5px 0; color: #647782;">Bag Dimensions</td><td style="padding: 5px 0; color: #172B35;">${escapeHtml(fc.specs.lengthCm)} &times; ${escapeHtml(fc.specs.widthCm)} &times; ${escapeHtml(fc.specs.heightCm)} cm</td></tr>`
          : ""
      }
    </table>
  </div>

  <p style="font-size: 14px; line-height: 1.65; color: #172B35; margin: 0 0 18px 0;">
    Our export and technical team will review your requirements and get back to you shortly. If you need to share additional details, simply reply to this email.
  </p>

  <p style="font-size: 14px; line-height: 1.65; color: #172B35; margin: 0;">
    Regards,<br />
    <strong>Dhrutika</strong><br />
    Vihani Transoceanic Pvt. Ltd.<br />
    <a href="mailto:dhrutika@vihanitransoceanic.com" style="color: #005B7F; text-decoration: none;">dhrutika@vihanitransoceanic.com</a>
  </p>
</body>
</html>`;

      await sendWebsiteEmail({
        kind: "confirmation",
        toOverride: data.email,
        replyTo: "dhrutika@vihanitransoceanic.com",
        subject: `We Received Your Enquiry (${inquiryRef}) - Vihani Transoceanic`,
        html: confirmationHtml,
        inquiryRef,
        text: `
Dear ${data.name},

Thank you for contacting Vihani Transoceanic Pvt. Ltd. We confirm that your ${
          fc
            ? "custom FIBC bag specifications and 3D design enquiry"
            : "packaging enquiry"
        } have been received.

Reference Number: ${inquiryRef}
Date: ${submittedAt}
Company: ${data.company}
Product Category: ${data.productCategory}
Quantity: ${data.quantity}
Delivery Destination: ${data.deliveryDestination}

Our team will review your requirements and get back to you shortly.

Regards,
Dhrutika
Vihani Transoceanic Pvt. Ltd.
dhrutika@vihanitransoceanic.com
        `.trim(),
      });
      confirmationSent = true;
    } catch (confirmErr) {
      console.error("[contact/route] Customer confirmation email failed", {
        inquiryRef,
        error: confirmErr instanceof Error ? confirmErr.message : String(confirmErr),
      });
    }

    return NextResponse.json({
      success: true,
      inquiryRef,
      submittedAt,
      messageId: result.messageId,
      confirmationSent,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid form data", details: error.errors },
        { status: 400 }
      );
    }
    if (error instanceof EmailConfigError) {
      return NextResponse.json(
        {
          error: error.message,
          mode: "preview_only",
        },
        { status: 503 }
      );
    }
    if (error instanceof EmailDeliveryError) {
      return NextResponse.json({ error: error.message }, { status: 502 });
    }
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send enquiry" },
      { status: 500 }
    );
  }
}
