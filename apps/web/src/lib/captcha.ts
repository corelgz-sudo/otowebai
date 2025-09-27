// src/lib/captcha.ts
import { env } from "./env";

export async function verifyCaptcha(token?: string, remoteip?: string) {
  // 1) Kalau captcha DIMATIKAN (tidak ada secret) -> selalu lolos
  if (!env.TURNSTILE_SECRET && !env.HCAPTCHA_SECRET) {
    return { ok: true as const, reason: "captcha-disabled" };
  }

  // 2) Kalau captcha AKTIF tapi token kosong -> gagal
  if (!token) return { ok: false as const, reason: "missing-token" };

  // 3) Verifikasi Turnstile
  if (env.TURNSTILE_SECRET) {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token, ...(remoteip ? { remoteip } : {}) })
    }).then(r => r.json());
    return { ok: !!res.success, reason: res["error-codes"]?.[0] };
  }

  // 4) Verifikasi hCaptcha
  if (env.HCAPTCHA_SECRET) {
    const res = await fetch("https://hcaptcha.com/siteverify", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret: env.HCAPTCHA_SECRET, response: token, ...(remoteip ? { remoteip } : {}) })
    }).then(r => r.json());
    return { ok: !!res.success, reason: res["error-codes"]?.[0] };
  }

  // fallback aman
  return { ok: true as const, reason: "captcha-disabled" };
}
