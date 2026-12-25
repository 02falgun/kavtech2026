export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

interface BucketEntry {
  count: number;
  resetAt: number;
}

const MAX_IN_MEMORY_KEYS = 5000;
const memoryStore = new Map<string, BucketEntry>();

function pruneMemory(now: number) {
  if (memoryStore.size < MAX_IN_MEMORY_KEYS) return;
  for (const [key, entry] of memoryStore.entries()) {
    if (entry.resetAt <= now) {
      memoryStore.delete(key);
    }
  }
  if (memoryStore.size >= MAX_IN_MEMORY_KEYS) {
    // Drop oldest entries if still at capacity
    const excess = memoryStore.size - Math.floor(MAX_IN_MEMORY_KEYS * 0.75);
    let dropped = 0;
    for (const key of memoryStore.keys()) {
      memoryStore.delete(key);
      if (++dropped >= excess) break;
    }
  }
}

async function checkUpstashRateLimit(
  key: string,
  limit: number,
  windowMs: number
): Promise<RateLimitResult | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  const redisKey = `rl:${key}`;
  const windowSec = Math.max(1, Math.ceil(windowMs / 1000));

  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", redisKey],
        ["PTTL", redisKey],
      ]),
      cache: "no-store",
    });

    if (!res.ok) return null;
    const json = (await res.json()) as Array<{ result?: number }>;
    const count = Number(json?.[0]?.result ?? 1);
    let pttl = Number(json?.[1]?.result ?? -1);

    if (pttl < 0) {
      await fetch(`${url.replace(/\/$/, "")}/expire/${encodeURIComponent(redisKey)}/${windowSec}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
      pttl = windowMs;
    }

    return {
      allowed: count <= limit,
      remaining: Math.max(0, limit - count),
      resetAt: Date.now() + pttl,
    };
  } catch {
    return null;
  }
}

/**
 * Distributed-ready sliding-window rate limiter.
 * Uses Upstash Redis when UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN are set,
 * otherwise falls back to a bounded in-memory Map.
 */
export async function rateLimit(
  key: string,
  limit: number,
  windowMs: number
): Promise<RateLimitResult> {
  const remote = await checkUpstashRateLimit(key, limit, windowMs);
  if (remote) return remote;

  const now = Date.now();
  pruneMemory(now);

  const existing = memoryStore.get(key);
  if (!existing || existing.resetAt <= now) {
    const entry: BucketEntry = { count: 1, resetAt: now + windowMs };
    memoryStore.set(key, entry);
    return { allowed: true, remaining: Math.max(0, limit - 1), resetAt: entry.resetAt };
  }

  existing.count += 1;
  return {
    allowed: existing.count <= limit,
    remaining: Math.max(0, limit - existing.count),
    resetAt: existing.resetAt,
  };
}
