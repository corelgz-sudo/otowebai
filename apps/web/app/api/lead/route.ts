// src/app/api/lead/route.ts
import { NextResponse } from "next/server";
import { z } from "zod";
import { logger } from "@/lib/logger";
import { rateLimit } from "@/lib/ratelimit";
import { verifyCaptcha } from "@/lib/captcha";
import { sendLeadEmail } from "@/lib/mailer";
import { appendLeadRow } from "@/lib/sheets";
import { sendWhatsAppMessage } from "@/lib/whatsapp";
import { env } from "@/lib/env";

const LeadSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email().max(200),
  phone: z.string().min(6).max(20).optional(),
  message: z.string().min(1).max(2000),
  captchaToken: z.string().optional(),
  utm: z.record(z.string()).optional()
});

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const ua = req.headers.get("user-agent") || "unknown";

  const rl = await rateLimit(`lead:${ip}`);
  if (!rl.allowed) {
    return NextResponse.json(
      { ok: false, error: "rate_limited", resetAt: rl.resetAt },
      { status: 429 }
    );
  }

  let payload: z.infer<typeof LeadSchema>;
  try {
    payload = LeadSchema.parse(await req.json());
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: "bad_request", details: e.errors }, { status: 400 });
  }

  const captcha = await verifyCaptcha(payload.captchaToken, ip);
  if (!captcha.ok) {
    return NextResponse.json({ ok: false, error: "captcha_failed", reason: captcha.reason }, { status: 400 });
  }

  const ts = new Date().toISOString();
  const subject = `New Lead — ${payload.name}`;
  const html = `
    <h3>New Lead</h3>
    <p><b>Name:</b> ${payload.name}</p>
    <p><b>Email:</b> ${payload.email}</p>
    <p><b>Phone:</b> ${payload.phone ?? "-"}</p>
    <p><b>Message:</b><br/>${payload.message.replace(/\n/g, "<br/>")}</p>
    <hr/>
    <p><b>Meta</b>: ${ts} — IP: ${ip} — UA: ${ua}</p>
    <p><b>UTM</b>: ${payload.utm ? JSON.stringify(payload.utm) : "-"}</p>
  `;

  try {
    // 1) Email
    await sendLeadEmail(subject, html);

    // 2) Google Sheets
    await appendLeadRow([
      ts,
      payload.name,
      payload.email,
      payload.phone ?? "",
      payload.message,
      ip,
      ua,
      payload.utm ? JSON.stringify(payload.utm) : ""
    ]);

    // 3) WhatsApp (best-effort)
    try {
      await sendWhatsAppMessage(`Lead baru:\nNama: ${payload.name}\nEmail: ${payload.email}\nPesan: ${payload.message.slice(0, 400)}`);
    } catch (waErr) {
      // jangan gagalkan request hanya karena WA gagal
      logger.warn({ waErr }, "whatsapp notify failed");
    }

    logger.info({ ip, email: payload.email }, "lead processed");
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    logger.error({ err }, "lead processing error");
    return NextResponse.json({ ok: false, error: "internal_error" }, { status: 500 });
  }
}
