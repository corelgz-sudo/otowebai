// src/lib/ratelimit.ts
import { env } from "./env";
import { logger } from "./logger";

type Hit = { count: number; resetAt: number };
const memoryBucket = new Map<string, Hit>();

export async function rateLimit(key: string) {
  const now = Date.now();
  const win = env.RATE_LIMIT_WINDOW_MS;
  const max = env.RATE_LIMIT_MAX;
  const current = memoryBucket.get(key);

  if (!current || now > current.resetAt) {
    memoryBucket.set(key, { count: 1, resetAt: now + win });
    return { allowed: true, remaining: max - 1, resetAt: now + win };
  }
  if (current.count >= max) {
    return { allowed: false, remaining: 0, resetAt: current.resetAt };
  }
  current.count += 1;
  return { allowed: true, remaining: max - current.count, resetAt: current.resetAt };
}

// (opsional) Redis implementation bisa ditambah nanti kalau dibutuhkan
logger.debug({ windowMs: env.RATE_LIMIT_WINDOW_MS, max: env.RATE_LIMIT_MAX }, "ratelimit configured");
