import nodemailer from "nodemailer";
import { ENQUIRY_RECIPIENT_EMAIL } from "@/lib/site";

export class EmailConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EmailConfigError";
  }
}

export class EmailDeliveryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EmailDeliveryError";
  }
}

export interface EmailAttachment {
  filename: string;
  content: string | Buffer;
  encoding?: string;
  cid?: string;
  contentType?: string;
}

export interface SendWebsiteEmailParams {
  kind: "quote" | "contact";
  replyTo: string;
  subject: string;
  html: string;
  text: string;
  attachments?: EmailAttachment[];
  inquiryRef: string;
}

export function getQuoteRecipient(): string {
  return process.env.QUOTE_RECIPIENT?.trim() || ENQUIRY_RECIPIENT_EMAIL;
}

export function getContactRecipient(): string {
  return process.env.CONTACT_RECIPIENT?.trim() || ENQUIRY_RECIPIENT_EMAIL;
}

/**
 * Centralized server-side SMTP email delivery using Nodemailer.
 * Reads credentials exclusively from environment variables and verifies
 * provider acceptance before returning.
 */
export async function sendWebsiteEmail(params: SendWebsiteEmailParams) {
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpPort = Number(process.env.SMTP_PORT) || 587;
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass =
    process.env.SMTP_PASS?.trim() || process.env.SMTP_PASSWORD?.trim();
  const smtpFrom =
    process.env.SMTP_FROM?.trim() ||
    (smtpUser ? `"Vihani Transoceanic Website" <${smtpUser}>` : "");

  const recipient =
    params.kind === "quote" ? getQuoteRecipient() : getContactRecipient();

  if (!smtpHost || !smtpUser || !smtpPass || !smtpFrom) {
    console.error("[mailer] Missing SMTP server configuration", {
      inquiryRef: params.inquiryRef,
      kind: params.kind,
      recipient,
      hasHost: Boolean(smtpHost),
      hasUser: Boolean(smtpUser),
      hasPass: Boolean(smtpPass),
      hasFrom: Boolean(smtpFrom),
    });
    throw new EmailConfigError(
      "Email delivery service is not configured on the server. Please configure SMTP credentials or email us directly."
    );
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const info = await transporter.sendMail({
    from: smtpFrom,
    to: recipient,
    replyTo: params.replyTo,
    subject: params.subject,
    html: params.html,
    text: params.text,
    attachments: params.attachments,
  });

  console.info("[mailer] Provider response", {
    inquiryRef: params.inquiryRef,
    kind: params.kind,
    recipient,
    messageId: info.messageId,
    accepted: info.accepted,
    rejected: info.rejected,
    response: info.response,
  });

  if (!info.accepted?.length || info.rejected?.length) {
    throw new EmailDeliveryError(
      "Email provider did not accept the message for delivery."
    );
  }

  return {
    recipient,
    messageId: info.messageId,
    accepted: info.accepted,
  };
}
