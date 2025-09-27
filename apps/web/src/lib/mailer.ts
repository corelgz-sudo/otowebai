// src/lib/mailer.ts
import nodemailer from "nodemailer";
import { env } from "./env";
import { logger } from "./logger";

export async function sendLeadEmail(subject: string, html: string, to?: string) {
  const transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS }
  });

  const info = await transporter.sendMail({
    from: env.SMTP_FROM,
    to: to ?? env.SMTP_TO,
    subject,
    html
  });

  logger.info({ messageId: info.messageId }, "lead email sent");
  return info;
}
