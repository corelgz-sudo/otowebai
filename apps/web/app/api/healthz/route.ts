// src/app/api/healthz/route.ts
import { NextResponse } from "next/server";
import { env } from "@/lib/env";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    time: new Date().toISOString(),
    appBaseUrl: env.APP_BASE_URL,
    node: process.version
  });
}
