import { jsPDF } from "jspdf";

export interface FibcPdfPayload {
  inquiryRef: string;
  submittedAt: string;
  customer: {
    name: string;
    company: string;
    email: string;
    phone: string;
    country: string;
    additionalRequirements?: string;
  };
  config: {
    construction: string | null;
    lifting: string | null;
    filling: string | null;
    discharge: string | null;
    specialFeature: string | null;
    containerSpouts?: number;
    specs: {
      safeWorkingLoad: string;
      safetyFactor: string;
      lengthCm: string;
      widthCm: string;
      heightCm: string;
      fabricGsm: string;
      fabricColour: string;
      customColourHex?: string;
      lamination: string;
      innerLiner: string;
      printing: string | null;
      uvStabilisation: string;
      quantity: string;
      additionalInstructions?: string;
    };
  };
  previewImageJpg?: string | null;
  logoBase64?: string | null;
}

export function generateFibcSpecPdf(payload: FibcPdfPayload): jsPDF {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const margin = 16;
  const contentW = pageW - margin * 2;

  // Header band
  doc.setFillColor(0, 91, 127); // #005B7F
  doc.rect(0, 0, pageW, 28, "F");
  doc.setTextColor(255, 255, 255);
  if (payload.logoBase64) {
    try {
      doc.addImage(payload.logoBase64, "PNG", margin, 4.5, 36, 12);
    } catch {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(15);
      doc.text("VIHANI TRANSOCEANIC PVT. LTD.", margin, 12);
    }
  } else {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    doc.text("VIHANI TRANSOCEANIC PVT. LTD.", margin, 12);
  }
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text("FIBC / Jumbo Bag Technical Specification Sheet", margin, 21.5);
  doc.text("dhrutika@vihanitransoceanic.com  |  07945958624", pageW - margin, 12, {
    align: "right",
  });
  doc.text("vihanitransoceanic.com", pageW - margin, 19, { align: "right" });

  // Reference & Date Bar
  let y = 37;
  doc.setTextColor(23, 43, 53);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.text(`Inquiry Reference: ${payload.inquiryRef}`, margin, y);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(100, 119, 130);
  doc.text(`Date: ${payload.submittedAt}`, pageW - margin, y, { align: "right" });

  y += 5;
  doc.setDrawColor(229, 236, 239);
  doc.line(margin, y, pageW - margin, y);
  y += 8;

  // Top two-column block: Customer Info (left) + 3D Render (right)
  const hasPreview =
    Boolean(payload.previewImageJpg) &&
    payload.previewImageJpg!.startsWith("data:image/jpeg");

  const leftColW = hasPreview ? contentW * 0.56 : contentW;

  doc.setTextColor(0, 91, 127);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("CUSTOMER INFORMATION", margin, y);

  let cy = y + 6;
  const custRows: [string, string][] = [
    ["Full Name", payload.customer.name],
    ["Company", payload.customer.company],
    ["Email", payload.customer.email],
    ["Phone", payload.customer.phone],
    ["Country / Dest.", payload.customer.country],
  ];

  doc.setFontSize(9);
  custRows.forEach(([label, val]) => {
    doc.setFont("helvetica", "bold");
    doc.setTextColor(100, 119, 130);
    doc.text(`${label}:`, margin, cy);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(23, 43, 53);
    const wrapped = doc.splitTextToSize(val || "—", leftColW - 32);
    doc.text(wrapped, margin + 32, cy);
    cy += Math.max(6, wrapped.length * 4.5);
  });

  if (hasPreview && payload.previewImageJpg) {
    const imgW = contentW * 0.4;
    const imgH = 44;
    const imgX = pageW - margin - imgW;
    doc.setDrawColor(229, 236, 239);
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(imgX, y - 2, imgW, imgH + 8, 2, 2, "FD");
    try {
      doc.addImage(payload.previewImageJpg, "JPEG", imgX + 2, y, imgW - 4, imgH - 2);
      doc.setFontSize(7.5);
      doc.setTextColor(100, 119, 130);
      doc.text("3/4 Perspective Bag Render", imgX + imgW / 2, y + imgH + 3.5, {
        align: "center",
      });
    } catch {
      // Ignore image decode errors gracefully
    }
  }

  y = Math.max(cy + 6, y + 54);

  const drawSectionTable = (title: string, rows: [string, string][]) => {
    doc.setTextColor(0, 91, 127);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(title, margin, y);
    y += 3;

    rows.forEach(([param, val], idx) => {
      if (y > 272) {
        doc.addPage();
        y = 20;
      }
      if (idx % 2 === 0) {
        doc.setFillColor(248, 250, 252);
        doc.rect(margin, y, contentW, 7.5, "F");
      }
      doc.setDrawColor(229, 236, 239);
      doc.line(margin, y + 7.5, pageW - margin, y + 7.5);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.8);
      doc.setTextColor(100, 119, 130);
      doc.text(param, margin + 2.5, y + 5);

      doc.setFont("helvetica", "normal");
      doc.setTextColor(23, 43, 53);
      doc.text(val || "Not selected", margin + 62, y + 5);
      y += 7.5;
    });
    y += 7;
  };

  const fc = payload.config;
  const isContainer = fc.specialFeature === "Container Bag";
  const isPlaten = fc.specialFeature === "Platen Bags";

  const constructionRows: [string, string][] = [
    [
      "Bag Type / Construction",
      isContainer
        ? "Container Bag (Wide Rectangular Cuboid)"
        : isPlaten
        ? "Platen Bags (Rectangular Cuboid)"
        : fc.construction ?? "Standard FIBC",
    ],
    [
      "Lifting Configuration",
      isPlaten
        ? "Integrated Front & Back Vertical Webbing Loops"
        : fc.lifting ?? "Not selected",
    ],
    [
      "Top / Filling Option",
      isContainer
        ? "Full Right-Side Flap Opening (Closed Top)"
        : isPlaten
        ? "Closed Top Panel"
        : fc.filling ?? "Open Top",
    ],
    [
      "Bottom / Discharge Option",
      isContainer || isPlaten
        ? "Closed Base"
        : fc.discharge ?? "Open Bottom",
    ],
    ["Special Features", fc.specialFeature ?? "None"],
  ];

  drawSectionTable("BAG CONSTRUCTION & CLOSURES", constructionRows);

  const sp = fc.specs;
  const colourVal =
    sp.fabricColour === "Custom" && sp.customColourHex
      ? `Custom (${sp.customColourHex})`
      : sp.fabricColour;

  drawSectionTable("TECHNICAL SPECIFICATIONS", [
    ["Safe Working Load (SWL)", sp.safeWorkingLoad],
    ["Safety Factor", sp.safetyFactor],
    ["Length", `${sp.lengthCm} cm`],
    ["Width", `${sp.widthCm} cm`],
    ["Height", `${sp.heightCm} cm`],
    ["Fabric GSM", `${sp.fabricGsm} GSM`],
    ["Fabric Colour", colourVal],
    ["Lamination", sp.lamination],
    ["Inner Liner", sp.innerLiner],
    ["Printing / Branding", sp.printing ?? "Unprinted"],
    ["UV Stabilisation", sp.uvStabilisation],
    ["Order Quantity", `${sp.quantity} bags`],
  ]);

  const notesList = [
    payload.customer.additionalRequirements?.trim(),
    sp.additionalInstructions?.trim(),
  ].filter(Boolean);
  const notes = notesList.join("\n\n");
  if (notes) {
    if (y > 255) {
      doc.addPage();
      y = 20;
    }
    doc.setTextColor(0, 91, 127);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text("ADDITIONAL REQUIREMENTS", margin, y);
    y += 5;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(23, 43, 53);
    const lines = doc.splitTextToSize(notes, contentW);
    doc.text(lines, margin, y);
  }

  // Footer
  doc.setFontSize(8);
  doc.setTextColor(100, 119, 130);
  doc.text(
    "Generated by Vihani Transoceanic Design Your Own Bag Studio — All specifications subject to final order confirmation.",
    margin,
    287
  );

  return doc;
}
