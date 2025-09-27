// src/lib/whatsapp.ts
import { env } from "./env";

export async function sendWhatsAppMessage(text: string, to?: string) {
  const recipient = to ?? env.WA_DEFAULT_TO;
  if (!env.WA_PROVIDER || !recipient) return { ok: true, skipped: "wa-disabled-or-no-recipient" };

  if (env.WA_PROVIDER === "cloudapi") {
    const url = `https://graph.facebook.com/v20.0/${env.WA_CLOUD_PHONE_NUMBER_ID}/messages`;
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.WA_CLOUD_ACCESS_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: recipient,
        type: "text",
        text: { body: text }
      })
    });
    if (!res.ok) throw new Error(`WA Cloud API error: ${res.status} ${await res.text()}`);
    return { ok: true };
  }

  if (env.WA_PROVIDER === "360dialog") {
    const url = env.WA_360DIALOG_API_URL!;
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "D360-Api-Key": env.WA_360DIALOG_TOKEN!,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        to: recipient,
        type: "text",
        text: { body: text }
      })
    });
    if (!res.ok) throw new Error(`360dialog error: ${res.status} ${await res.text()}`);
    return { ok: true };
  }

  return { ok: true, skipped: "unknown-provider" };
}
