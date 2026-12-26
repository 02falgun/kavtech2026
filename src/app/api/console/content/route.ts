import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getRequestSession } from "@/lib/auth";
import { getStorageMode, readPortfolioContent, savePortfolioContent } from "@/lib/content-store";
import { rateLimit } from "@/lib/rate-limit";
import { isSameOriginRequest } from "@/lib/validation";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, private",
  Pragma: "no-cache",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
};

export async function GET(request: NextRequest) {
  const session = getRequestSession(request);
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  const content = await readPortfolioContent({ fresh: true });
  return NextResponse.json(
    { ok: true, content, storage: getStorageMode() },
    { headers: NO_STORE_HEADERS }
  );
}

export async function PUT(request: NextRequest) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { ok: false, error: "Forbidden origin." },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  const session = getRequestSession(request);
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  const rl = await rateLimit(`console-save:${session.email}`, 60, 60 * 1000);
  if (!rl.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many save requests. Please slow down." },
      { status: 429, headers: NO_STORE_HEADERS }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const result = await savePortfolioContent(body);
    if (!result.ok) {
      return NextResponse.json(
        { ok: false, error: result.error },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    // Regenerate statically cached public routes immediately after saving.
    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath("/experience");
    revalidatePath("/about");

    return NextResponse.json(
      { ok: true, content: result.data, storage: result.storage },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    const message =
      err instanceof Error && err.message
        ? err.message
        : "Could not persist changes on this host. Configure Supabase (SUPABASE_SECRET_KEY) or Upstash Redis, or use Export JSON.";
    return NextResponse.json(
      { ok: false, error: message },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
