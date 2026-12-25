import { NextRequest, NextResponse } from "next/server";

const BLOCKED_PROBE_PREFIXES = [
  "/.env",
  "/.git",
  "/.svn",
  "/wp-admin",
  "/wp-login",
  "/wp-content",
  "/xmlrpc.php",
  "/phpmyadmin",
  "/.well-known/security.php",
];

/**
 * Next.js 16 proxy entrypoint (replaces legacy middleware.ts convention).
 * Provides lightweight WAF-style request filtering, private-route noindex/no-store
 * hardening, and fast unauthenticated redirection for /console.
 */
export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const lower = pathname.toLowerCase();

  // Drop common automated vulnerability scanner probes early
  if (BLOCKED_PROBE_PREFIXES.some((prefix) => lower.startsWith(prefix))) {
    return new NextResponse("Not Found", {
      status: 404,
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }

  // Reject abnormally huge API request bodies before parsing JSON
  if (lower.startsWith("/api/")) {
    const contentLength = Number(request.headers.get("content-length") || 0);
    const maxBytes = lower.startsWith("/api/console/") ? 256 * 1024 : 32 * 1024;
    if (contentLength > maxBytes) {
      return NextResponse.json(
        { ok: false, error: "Payload too large." },
        { status: 413, headers: { "Cache-Control": "no-store" } }
      );
    }
  }

  // Fast presence check on /console; full HMAC signature verification also runs in the page & API routes.
  if (lower === "/console" || lower.startsWith("/console/")) {
    const hasSessionCookie =
      request.cookies.has("__Host-kkt_session") || request.cookies.has("kkt_session");
    if (!hasSessionCookie) {
      const signinUrl = new URL("/signin", request.url);
      signinUrl.searchParams.set("next", "/console");
      const redirect = NextResponse.redirect(signinUrl);
      redirect.headers.set("Cache-Control", "no-store, private");
      redirect.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
      return redirect;
    }
  }

  const response = NextResponse.next();

  if (
    lower.startsWith("/console") ||
    lower.startsWith("/signin") ||
    lower.startsWith("/api/")
  ) {
    response.headers.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
    response.headers.set("Pragma", "no-cache");
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
