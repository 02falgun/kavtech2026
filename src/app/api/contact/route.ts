import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { PROFILE } from "@/data/site";
import { verifyCaptchaChallenge } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";
import { getClientIp, isSameOriginRequest, sanitizeText } from "@/lib/validation";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  captchaToken?: unknown;
  captchaAnswer?: unknown;
  turnstileToken?: unknown;
  consent?: unknown;
  website?: unknown; // honeypot
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, private",
};

async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;

  try {
    const form = new URLSearchParams({ secret, response: token, remoteip: ip });
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: form,
      cache: "no-store",
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { ok: false, error: "Forbidden origin." },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  const ip = getClientIp(request);
  const rl = await rateLimit(`contact:${ip}`, 5, 10 * 60 * 1000);
  if (!rl.allowed) {
    const retryAfterSec = Math.max(1, Math.ceil((rl.resetAt - Date.now()) / 1000));
    return NextResponse.json(
      { ok: false, error: "Too many messages sent. Please wait a few minutes and try again." },
      {
        status: 429,
        headers: { ...NO_STORE_HEADERS, "Retry-After": String(retryAfterSec) },
      }
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  // Silently accept bots that fill the hidden honeypot field
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json(
      { ok: true, referenceId: "KKT-RECEIVED", deliveredVia: "honeypot" },
      { headers: NO_STORE_HEADERS }
    );
  }

  const name = sanitizeText(body.name, 100);
  const email = sanitizeText(body.email, 160);
  const subject = sanitizeText(body.subject, 140) || "Portfolio Inquiry";
  const message = sanitizeText(body.message, 3000);
  const captchaToken = typeof body.captchaToken === "string" ? body.captchaToken : "";
  const captchaAnswer = typeof body.captchaAnswer === "string" ? body.captchaAnswer : "";
  const turnstileToken = typeof body.turnstileToken === "string" ? body.turnstileToken : "";
  const consent = Boolean(body.consent);

  const fieldErrors: Record<string, string> = {};
  if (!name || name.length < 2) fieldErrors.name = "Please enter your name.";
  if (!email || !EMAIL_RE.test(email)) fieldErrors.email = "Please enter a valid email address.";
  if (!message || message.length < 10) {
    fieldErrors.message = "Please share at least a short sentence (10+ characters).";
  }
  if (!consent) {
    fieldErrors.consent = "Please confirm the privacy policy before submitting.";
  }

  if (!captchaToken || !verifyCaptchaChallenge(captchaToken, captchaAnswer)) {
    fieldErrors.captcha = "Incorrect or expired check answer. Please solve the new challenge.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "Please fix the highlighted fields.", fieldErrors },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const turnstileOk = await verifyTurnstile(turnstileToken, ip);
  if (!turnstileOk) {
    return NextResponse.json(
      { ok: false, error: "Bot verification failed. Please retry." },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  const referenceId = `KKT-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    const toEmail = process.env.CONTACT_TO_EMAIL || PROFILE.email;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || `${PROFILE.shortName} <onboarding@resend.dev>`;

    const textLines = [
      `Reference: ${referenceId}`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${subject}`,
      "",
      "Message:",
      message,
    ];

    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[${referenceId}] ${subject} — ${name}`,
          text: textLines.join("\n"),
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: `Could not deliver your message right now. Please email ${PROFILE.email} directly.`,
          },
          { status: 502, headers: NO_STORE_HEADERS }
        );
      }

      return NextResponse.json(
        { ok: true, referenceId, deliveredVia: "email" },
        { headers: NO_STORE_HEADERS }
      );
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error: `Network error while sending. Please email ${PROFILE.email} directly.`,
        },
        { status: 502, headers: NO_STORE_HEADERS }
      );
    }
  }

  return NextResponse.json(
    { ok: true, referenceId, deliveredVia: "client-fallback" },
    { headers: NO_STORE_HEADERS }
  );
}
