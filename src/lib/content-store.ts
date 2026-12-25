import fs from "node:fs/promises";
import path from "node:path";
import { DEFAULT_PORTFOLIO_CONTENT, type PortfolioContent } from "@/data/site";
import { validatePortfolioContent } from "@/lib/validation";

const CONTENT_FILE_PATH = path.join(process.cwd(), "data", "portfolio-content.json");
const REDIS_CONTENT_KEY = "portfolio:content:v1";
const MEMORY_CACHE_TTL_MS = 30_000;

let cachedContent: PortfolioContent | null = null;
let cachedAt = 0;

function getUpstashConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/$/, ""), token };
}

export function getStorageMode(): "upstash-redis" | "local-json" {
  return getUpstashConfig() ? "upstash-redis" : "local-json";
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
 * bursts (1000+ concurrent visitors) stay off disk and remote storage.
 */
export async function readPortfolioContent(options?: { fresh?: boolean }): Promise<PortfolioContent> {
  const now = Date.now();
  if (!options?.fresh && cachedContent && now - cachedAt < MEMORY_CACHE_TTL_MS) {
    return cachedContent;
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
): Promise<{ ok: true; data: PortfolioContent; storage: "upstash-redis" | "local-json" } | { ok: false; error: string }> {
  const validated = validatePortfolioContent(input);
  if (!validated.ok) return validated;

  const storage = getStorageMode();
  if (storage === "upstash-redis") {
    await writeToUpstash(validated.data);
  } else {
    await writeToFileAtomic(validated.data);
  }

  cachedContent = validated.data;
  cachedAt = Date.now();

  return { ok: true, data: validated.data, storage };
}
