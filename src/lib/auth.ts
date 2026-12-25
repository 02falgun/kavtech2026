import crypto from "node:crypto";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";

const SESSION_DURATION_SEC = 60 * 60 * 8; // 8 hours
export const PROD_COOKIE_NAME = "__Host-kkt_session";
export const DEV_COOKIE_NAME = "kkt_session";

export interface SessionPayload {
  email: string;
  iat: number;
  exp: number;
  jti: string;
}

export interface AuthConfig {
  configured: boolean;
  adminEmail: string;
  passwordHash: string;
  sessionSecret: string;
  totpSecret: string;
  mfaEnabled: boolean;
}

export function getAuthConfig(): AuthConfig {
  const adminEmail = (process.env.CONSOLE_ADMIN_EMAIL || "").trim().toLowerCase();
  const passwordHash = (process.env.CONSOLE_ADMIN_PASSWORD_HASH || "").trim();
  const sessionSecret = (process.env.CONSOLE_SESSION_SECRET || "").trim();
  const totpSecret = (process.env.CONSOLE_TOTP_SECRET || "").trim();

  const configured =
    adminEmail.length > 3 &&
    passwordHash.startsWith("scrypt:") &&
    sessionSecret.length >= 32;

  return {
    configured,
    adminEmail,
    passwordHash,
    sessionSecret,
    totpSecret,
    mfaEnabled: totpSecret.length >= 16,
  };
}

export function shouldUseSecureCookies(request?: NextRequest): boolean {
  if (request) {
    const proto = request.headers.get("x-forwarded-proto");
    if (proto) return proto.split(",")[0]?.trim() === "https";
    return request.nextUrl.protocol === "https:";
  }
  return process.env.NODE_ENV === "production";
}

export function getSessionCookieName(isSecure: boolean): string {
  return isSecure ? PROD_COOKIE_NAME : DEV_COOKIE_NAME;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16);
  const derived = crypto.scryptSync(password, salt, 64, {
    N: 16384,
    r: 8,
    p: 1,
  });
  return `scrypt:${salt.toString("hex")}:${derived.toString("hex")}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const [, saltHex, hashHex] = parts;
  if (!saltHex || !hashHex) return false;

  try {
    const salt = Buffer.from(saltHex, "hex");
    const expected = Buffer.from(hashHex, "hex");
    if (salt.length < 16 || expected.length !== 64) return false;

    const derived = crypto.scryptSync(password, salt, 64, {
      N: 16384,
      r: 8,
      p: 1,
    });
    return crypto.timingSafeEqual(expected, derived);
  } catch {
    return false;
  }
}

function signData(data: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(data).digest("base64url");
}

function safeEqualStrings(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function createSessionToken(email: string, secret: string): string {
  const now = Math.floor(Date.now() / 1000);
  const payload: SessionPayload = {
    email,
    iat: now,
    exp: now + SESSION_DURATION_SEC,
    jti: crypto.randomBytes(12).toString("hex"),
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = signData(encoded, secret);
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined, secret: string): SessionPayload | null {
  if (!token || !secret || secret.length < 32) return null;
  const dot = token.indexOf(".");
  if (dot <= 0) return null;

  const encoded = token.slice(0, dot);
  const signature = token.slice(dot + 1);
  if (!encoded || !signature) return null;

  const expectedSig = signData(encoded, secret);
  if (!safeEqualStrings(signature, expectedSig)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as SessionPayload;
    const now = Math.floor(Date.now() / 1000);
    if (!parsed.email || typeof parsed.exp !== "number" || parsed.exp <= now) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function getServerSession(): Promise<SessionPayload | null> {
  const config = getAuthConfig();
  if (!config.configured) return null;

  const cookieStore = await cookies();
  const token =
    cookieStore.get(PROD_COOKIE_NAME)?.value ??
    cookieStore.get(DEV_COOKIE_NAME)?.value;

  return verifySessionToken(token, config.sessionSecret);
}

export function getRequestSession(request: NextRequest): SessionPayload | null {
  const config = getAuthConfig();
  if (!config.configured) return null;

  const token =
    request.cookies.get(PROD_COOKIE_NAME)?.value ??
    request.cookies.get(DEV_COOKIE_NAME)?.value;

  return verifySessionToken(token, config.sessionSecret);
}

export function getSessionCookieOptions(isSecure: boolean) {
  return {
    httpOnly: true,
    secure: isSecure,
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_DURATION_SEC,
  };
}

/**
 * Ephemeral fallback secret used only for stateless contact-form math challenge
 * verification if CONSOLE_SESSION_SECRET isn't set yet (process-scoped).
 */
const EPHEMERAL_CHALLENGE_KEY = crypto.randomBytes(32).toString("hex");

function getChallengeSecret(): string {
  return process.env.CAPTCHA_SECRET || process.env.CONSOLE_SESSION_SECRET || EPHEMERAL_CHALLENGE_KEY;
}

export function createCaptchaChallenge(): { question: string; token: string } {
  const a = crypto.randomInt(2, 10);
  const b = crypto.randomInt(2, 10);
  const exp = Math.floor(Date.now() / 1000) + 600; // 10 min
  const payload = Buffer.from(JSON.stringify({ ans: a + b, exp }), "utf8").toString("base64url");
  const sig = signData(payload, getChallengeSecret());
  return {
    question: `${a} + ${b}`,
    token: `${payload}.${sig}`,
  };
}

export function verifyCaptchaChallenge(token: string, answer: string): boolean {
  const dot = token.indexOf(".");
  if (dot <= 0) return false;
  const payload = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  if (!safeEqualStrings(sig, signData(payload, getChallengeSecret()))) return false;

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      ans: number;
      exp: number;
    };
    const now = Math.floor(Date.now() / 1000);
    if (typeof parsed.exp !== "number" || parsed.exp < now) return false;
    const numeric = Number(answer.trim());
    return Number.isInteger(numeric) && numeric === parsed.ans;
  } catch {
    return false;
  }
}
