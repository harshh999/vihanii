import nodemailer from "nodemailer";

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
  kind: "quote" | "contact" | "confirmation";
  toOverride?: string;
  replyTo: string;
  subject: string;
  html: string;
  text: string;
  attachments?: EmailAttachment[];
  inquiryRef: string;
}

const DEFAULT_SENDER = "Dhrutika <dhrutika@vihanitransoceanic.com>";
const DEFAULT_INTERNAL_RECIPIENT = "dhaval@vihanitransoceanic.com";

function stripHeaderNewlines(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function getInternalRecipient(): string {
  return process.env.QUOTE_EMAIL_TO?.trim() || DEFAULT_INTERNAL_RECIPIENT;
}

export function getSenderAddress(): string {
  return process.env.EMAIL_FROM?.trim() || DEFAULT_SENDER;
}

async function sendViaResend(
  params: SendWebsiteEmailParams,
  recipient: string,
  fromAddress: string,
  apiKey: string
) {
  const resendAttachments = (params.attachments ?? [])
    .filter((att) => !att.cid)
    .map((att) => ({
      filename: att.filename,
      content: Buffer.isBuffer(att.content)
        ? att.content.toString("base64")
        : att.content,
    }));

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromAddress,
      to: [recipient],
      reply_to: stripHeaderNewlines(params.replyTo),
      subject: stripHeaderNewlines(params.subject),
      html: params.html,
      text: params.text,
      attachments: resendAttachments.length > 0 ? resendAttachments : undefined,
    }),
  });

  const payload = (await response.json().catch(() => ({}))) as {
    id?: string;
    message?: string;
    name?: string;
  };

  console.info("[mailer] Resend response", {
    inquiryRef: params.inquiryRef,
    kind: params.kind,
    status: response.status,
    id: payload.id,
  });

  if (!response.ok || !payload.id) {
    throw new EmailDeliveryError(
      payload.message || "Resend could not deliver the email."
    );
  }

  return {
    recipient,
    messageId: payload.id,
    accepted: [recipient],
  };
}

/**
 * Centralized server-side email delivery.
 * Supports Resend (RESEND_API_KEY, EMAIL_FROM, QUOTE_EMAIL_TO) or Nodemailer SMTP.
 */
export async function sendWebsiteEmail(params: SendWebsiteEmailParams) {
  const recipient = stripHeaderNewlines(
    params.toOverride || getInternalRecipient()
  );
  const fromAddress = stripHeaderNewlines(getSenderAddress());

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    return sendViaResend(params, recipient, fromAddress, resendApiKey);
  }

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpPort = Number(process.env.SMTP_PORT) || 587;
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass =
    process.env.SMTP_PASS?.trim() || process.env.SMTP_PASSWORD?.trim();
  const smtpFrom =
    process.env.EMAIL_FROM?.trim() ||
    process.env.SMTP_FROM?.trim() ||
    (smtpUser ? `Dhrutika <${smtpUser}>` : "");

  if (!smtpHost || !smtpUser || !smtpPass || !smtpFrom) {
    console.error("[mailer] Missing email provider configuration", {
      inquiryRef: params.inquiryRef,
      kind: params.kind,
      hasResendKey: false,
      hasSmtpHost: Boolean(smtpHost),
      hasSmtpUser: Boolean(smtpUser),
      hasSmtpPass: Boolean(smtpPass),
    });
    throw new EmailConfigError(
      "Email delivery service is not configured on the server. Please configure RESEND_API_KEY or SMTP credentials."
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
    from: stripHeaderNewlines(smtpFrom),
    to: recipient,
    replyTo: stripHeaderNewlines(params.replyTo),
    subject: stripHeaderNewlines(params.subject),
    html: params.html,
    text: params.text,
    attachments: params.attachments,
  });

  console.info("[mailer] SMTP response", {
    inquiryRef: params.inquiryRef,
    kind: params.kind,
    messageId: info.messageId,
    acceptedCount: info.accepted?.length ?? 0,
    rejectedCount: info.rejected?.length ?? 0,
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
