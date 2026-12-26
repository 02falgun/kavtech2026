import fs from "node:fs/promises";
import path from "node:path";
import { DEFAULT_PORTFOLIO_CONTENT, type PortfolioContent } from "@/data/site";
import { validatePortfolioContent } from "@/lib/validation";

export type StorageMode = "supabase" | "upstash-redis" | "local-json";

const CONTENT_FILE_PATH = path.join(process.cwd(), "data", "portfolio-content.json");
const REDIS_CONTENT_KEY = "portfolio:content:v1";
const SUPABASE_TABLE = "portfolio_content";
const SUPABASE_ROW_ID = "default";
const MEMORY_CACHE_TTL_MS = 30_000;

let cachedContent: PortfolioContent | null = null;
let cachedAt = 0;

function getSupabaseConfig() {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").trim().replace(/\/$/, "");
  const publishableKey = (
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    ""
  ).trim();
  const secretKey = (
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    ""
  ).trim();

  if (!url || (!publishableKey && !secretKey)) return null;
  return { url, publishableKey, secretKey };
}

/**
 * Supabase `sb_publishable_*` and `sb_secret_*` keys must be sent in `apikey`
 * (and NOT as `Authorization: Bearer`, which only accepts JWTs).
 */
function buildSupabaseHeaders(apiKey: string, extra?: Record<string, string>): HeadersInit {
  const headers: Record<string, string> = {
    apikey: apiKey,
    ...extra,
  };
  if (apiKey.startsWith("eyJ")) {
    headers.Authorization = `Bearer ${apiKey}`;
  }
  return headers;
}

function getUpstashConfig() {
  const url = (process.env.UPSTASH_REDIS_REST_URL || "").trim().replace(/\/$/, "");
  const token = (process.env.UPSTASH_REDIS_REST_TOKEN || "").trim();
  if (!url || !token) return null;
  return { url, token };
}

export function getStorageMode(): StorageMode {
  if (getSupabaseConfig()) return "supabase";
  if (getUpstashConfig()) return "upstash-redis";
  return "local-json";
}

export function hasSupabaseWriteKey(): boolean {
  return Boolean(getSupabaseConfig()?.secretKey);
}

async function readFromSupabase(): Promise<PortfolioContent | null> {
  const cfg = getSupabaseConfig();
  if (!cfg) return null;

  const readKey = cfg.publishableKey || cfg.secretKey;
  const endpoint = `${cfg.url}/rest/v1/${SUPABASE_TABLE}?id=eq.${SUPABASE_ROW_ID}&select=projects,experience,updated_at&limit=1`;

  try {
    const res = await fetch(endpoint, {
      headers: buildSupabaseHeaders(readKey, { Accept: "application/json" }),
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;

    const rows = (await res.json()) as Array<{
      projects?: unknown;
      experience?: unknown;
      updated_at?: string;
    }>;
    const row = rows?.[0];
    if (!row) return null;

    const validated = validatePortfolioContent({
      projects: row.projects,
      experience: row.experience,
      updatedAt: row.updated_at,
    });
    return validated.ok ? validated.data : null;
  } catch {
    return null;
  }
}

async function writeToSupabase(content: PortfolioContent): Promise<void> {
  const cfg = getSupabaseConfig();
  if (!cfg) throw new Error("Supabase is not configured.");
  if (!cfg.secretKey) {
    throw new Error(
      "SUPABASE_SECRET_KEY (or SUPABASE_SERVICE_ROLE_KEY) is required on the server to save changes safely under Row-Level Security."
    );
  }

  const endpoint = `${cfg.url}/rest/v1/${SUPABASE_TABLE}?on_conflict=id`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: buildSupabaseHeaders(cfg.secretKey, {
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates,return=representation",
    }),
    body: JSON.stringify({
      id: SUPABASE_ROW_ID,
      projects: content.projects,
      experience: content.experience,
      updated_at: content.updatedAt,
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(
      `Supabase write failed (${res.status}). Confirm you ran supabase/schema.sql and set SUPABASE_SECRET_KEY. ${detail.slice(0, 160)}`
    );
  }
}

async function readFromUpstash(): Promise<PortfolioContent | null> {
  const cfg = getUpstashConfig();
  if (!cfg) return null;

  try {
    const res = await fetch(`${cfg.url}/get/${REDIS_CONTENT_KEY}`, {
      headers: { Authorization: `Bearer ${cfg.token}` },
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { result?: string | null };
    if (!json.result) return null;
    const parsed = JSON.parse(json.result) as unknown;
    const validated = validatePortfolioContent(parsed);
    return validated.ok ? validated.data : null;
  } catch {
    return null;
  }
}

async function writeToUpstash(content: PortfolioContent): Promise<void> {
  const cfg = getUpstashConfig();
  if (!cfg) throw new Error("Upstash Redis is not configured.");

  const res = await fetch(`${cfg.url}/set/${REDIS_CONTENT_KEY}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(JSON.stringify(content)),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to persist content to Upstash Redis.");
  }
}

async function readFromFile(): Promise<PortfolioContent | null> {
  try {
    const raw = await fs.readFile(CONTENT_FILE_PATH, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    const validated = validatePortfolioContent(parsed);
    return validated.ok ? validated.data : null;
  } catch {
    return null;
  }
}

async function writeToFileAtomic(content: PortfolioContent): Promise<void> {
  const dir = path.dirname(CONTENT_FILE_PATH);
  await fs.mkdir(dir, { recursive: true });
  const tmpPath = `${CONTENT_FILE_PATH}.tmp.${process.pid}.${Date.now()}`;
  await fs.writeFile(tmpPath, `${JSON.stringify(content, null, 2)}\n`, "utf8");
  await fs.rename(tmpPath, CONTENT_FILE_PATH);
}

/**
 * Reads portfolio Projects & Experience with a 30s in-memory cache so high traffic
 * bursts (1000+ concurrent visitors) stay off database & disk.
 * Priority: Supabase -> Upstash Redis -> Local JSON -> Built-in defaults.
 */
export async function readPortfolioContent(options?: { fresh?: boolean }): Promise<PortfolioContent> {
  const now = Date.now();
  if (!options?.fresh && cachedContent && now - cachedAt < MEMORY_CACHE_TTL_MS) {
    return cachedContent;
  }

  const fromSupabase = await readFromSupabase();
  if (fromSupabase) {
    cachedContent = fromSupabase;
    cachedAt = now;
    return fromSupabase;
  }

  const fromRedis = await readFromUpstash();
  if (fromRedis) {
    cachedContent = fromRedis;
    cachedAt = now;
    return fromRedis;
  }

  const fromFile = await readFromFile();
  if (fromFile) {
    cachedContent = fromFile;
    cachedAt = now;
    return fromFile;
  }

  return DEFAULT_PORTFOLIO_CONTENT;
}

export async function savePortfolioContent(
  input: unknown
): Promise<{ ok: true; data: PortfolioContent; storage: StorageMode } | { ok: false; error: string }> {
  const validated = validatePortfolioContent(input);
  if (!validated.ok) return validated;

  const storage = getStorageMode();
  if (storage === "supabase") {
    await writeToSupabase(validated.data);
  } else if (storage === "upstash-redis") {
    await writeToUpstash(validated.data);
  } else {
    await writeToFileAtomic(validated.data);
  }

  cachedContent = validated.data;
  cachedAt = Date.now();

  return { ok: true, data: validated.data, storage };
}
