import { NextRequest, NextResponse } from "next/server";
import {
  createSessionToken,
  getAuthConfig,
  getSessionCookieName,
  getSessionCookieOptions,
  shouldUseSecureCookies,
  verifyPassword,
} from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";
import { verifyTotp } from "@/lib/totp";
import { getClientIp, isSameOriginRequest } from "@/lib/validation";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, private",
  Pragma: "no-cache",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
};

export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { ok: false, error: "Forbidden origin." },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  const ip = getClientIp(request);
  const rl = await rateLimit(`auth-login:${ip}`, 5, 15 * 60 * 1000);
  if (!rl.allowed) {
    const retryAfterSec = Math.max(1, Math.ceil((rl.resetAt - Date.now()) / 1000));
    return NextResponse.json(
      {
        ok: false,
        error: "Too many sign-in attempts. Please wait a few minutes and try again.",
      },
      {
        status: 429,
        headers: {
          ...NO_STORE_HEADERS,
          "Retry-After": String(retryAfterSec),
        },
      }
    );
  }

  const config = getAuthConfig();
  if (!config.configured) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Console authentication is not configured yet. Run `npm run auth:setup` and add the generated variables to .env.local.",
      },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  let body: { email?: unknown; password?: unknown; totp?: unknown };
  try {
    body = (await request.json()) as { email?: unknown; password?: unknown; totp?: unknown };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const totp = typeof body.totp === "string" ? body.totp.trim() : "";

  if (!email || !password || email.length > 200 || password.length > 256) {
    return NextResponse.json(
      { ok: false, error: "Invalid login ID or password." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const emailMatches = email === config.adminEmail;
  const passwordMatches = verifyPassword(password, config.passwordHash);

  if (!emailMatches || !passwordMatches) {
    return NextResponse.json(
      { ok: false, error: "Invalid credentials." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  if (config.mfaEnabled) {
    if (!totp) {
      return NextResponse.json(
        {
          ok: false,
          mfaRequired: true,
          error: "Enter the 6-digit code from your authenticator app.",
        },
        { status: 401, headers: NO_STORE_HEADERS }
      );
    }

    if (!verifyTotp(totp, config.totpSecret)) {
      return NextResponse.json(
        {
          ok: false,
          mfaRequired: true,
          error: "Invalid verification code.",
        },
        { status: 401, headers: NO_STORE_HEADERS }
      );
    }
  }

  const isSecure = shouldUseSecureCookies(request);
  const cookieName = getSessionCookieName(isSecure);
  const token = createSessionToken(config.adminEmail, config.sessionSecret);

  const response = NextResponse.json(
    { ok: true, email: config.adminEmail, mfaEnabled: config.mfaEnabled },
    { status: 200, headers: NO_STORE_HEADERS }
  );

  response.cookies.set(cookieName, token, getSessionCookieOptions(isSecure));
  return response;
}
