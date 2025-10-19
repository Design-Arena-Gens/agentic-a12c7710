import nodemailer from "nodemailer";

export type SendEmailInput = {
  to: string;
  subject: string;
  html: string;
  text?: string;
};

export async function sendEmail({ to, subject, html, text }: SendEmailInput) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.EMAIL_FROM || "Agent <no-reply@example.com>";

  if (!host || !user || !pass) {
    console.warn("SMTP not configured; printing email to console");
    console.log({ to, subject, html });
    return { ok: true, preview: true } as const;
  }

  const transporter = nodemailer.createTransport({ host, port, auth: { user, pass } });
  const info = await transporter.sendMail({ from, to, subject, html, text });
  return { ok: true, messageId: info.messageId } as const;
}
