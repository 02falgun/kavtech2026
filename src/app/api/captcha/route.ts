import { NextRequest, NextResponse } from "next/server";
import { createCaptchaChallenge } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";
import { getClientIp } from "@/lib/validation";

export async function GET(request: NextRequest) {
  const ip = getClientIp(request);
  const rl = await rateLimit(`captcha:${ip}`, 20, 60 * 1000);
  if (!rl.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many requests." },
      { status: 429, headers: { "Cache-Control": "no-store" } }
    );
  }

  const challenge = createCaptchaChallenge();
  return NextResponse.json(
    { ok: true, ...challenge },
    { headers: { "Cache-Control": "no-store, private" } }
  );
}
