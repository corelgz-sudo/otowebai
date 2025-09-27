// src/lib/env.ts
import { z } from "zod";

const envSchema = z.object({
  APP_BASE_URL: z.string().url(),
  NODE_ENV: z.string().default("production"),

  NEXT_PUBLIC_APP_BASE_URL: z.string().url().optional(),

  SMTP_HOST: z.string(),
  SMTP_PORT: z.coerce.number().default(587),
  SMTP_USER: z.string(),
  SMTP_PASS: z.string(),
  SMTP_FROM: z.string(),
  SMTP_TO: z.string(),

  // Google SA (cara A)
  GOOGLE_SA_CLIENT_EMAIL: z.string().optional(),
  GOOGLE_SA_PRIVATE_KEY: z.string().optional(),
  // Google SA (cara B)
  GOOGLE_APPLICATION_CREDENTIALS: z.string().optional(),

  GOOGLE_SHEETS_SPREADSHEET_ID: z.string(),
  GOOGLE_SHEETS_RANGE: z.string().default("Leads!A:Z"),

  // WhatsApp
  WA_PROVIDER: z.enum(["cloudapi", "360dialog"]).optional(),
  WA_CLOUD_PHONE_NUMBER_ID: z.string().optional(),
  WA_CLOUD_ACCESS_TOKEN: z.string().optional(),
  WA_360DIALOG_API_URL: z.string().optional(),
  WA_360DIALOG_TOKEN: z.string().optional(),
  WA_DEFAULT_TO: z.string().optional(),

  // Rate limit
  REDIS_URL: z.string().optional(),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().default(60_000),
  RATE_LIMIT_MAX: z.coerce.number().default(10),

  // Captcha
  TURNSTILE_SECRET: z.string().optional(),
 HCAPTCHA_SECRET: z.string().optional(),
});

export const env = envSchema.parse(process.env);
