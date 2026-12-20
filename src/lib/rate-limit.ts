import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export type RateLimitResult = {
  allowed: boolean;
  retryAfter: number;
  remaining: number;
  limit: number;
  source: "upstash" | "memory";
  unavailable?: boolean;
};

type RateEntry = { count: number; resetAt: number };
type RateLimitOptions = {
  key: string;
  limit: number;
  windowMs: number;
  prefix?: string;
};

const globalRateStore = globalThis as typeof globalThis & {
  __phanerooRateStore?: Map<string, RateEntry>;
  __phanerooUpstashLimiters?: Map<string, Ratelimit>;
  __phanerooUpstashStatus?: "unknown" | "healthy" | "error";
};
const memoryStore = globalRateStore.__phanerooRateStore ?? new Map<string, RateEntry>();
const upstashLimiters = globalRateStore.__phanerooUpstashLimiters ?? new Map<string, Ratelimit>();
globalRateStore.__phanerooRateStore = memoryStore;
globalRateStore.__phanerooUpstashLimiters = upstashLimiters;

export function isDistributedRateLimitConfigured() {
  return Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);
}

function failClosed() {
  return process.env.SECURITY_RATE_LIMIT_FAIL_CLOSED === "true";
}

function requireDistributed() {
  return process.env.SECURITY_RATE_LIMIT_DISTRIBUTED_REQUIRED === "true";
}

function memoryRateLimit(key: string, limit: number, windowMs: number): RateLimitResult {
  const now = Date.now();
  if (memoryStore.size > 10_000) {
    for (const [entryKey, entry] of memoryStore) {
      if (entry.resetAt <= now) memoryStore.delete(entryKey);
    }
    while (memoryStore.size > 10_000) {
      const oldest = memoryStore.keys().next().value;
      if (!oldest) break;
      memoryStore.delete(oldest);
    }
  }
  const current = memoryStore.get(key);
  if (!current || current.resetAt <= now) {
    memoryStore.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfter: 0, remaining: limit - 1, limit, source: "memory" };
  }
  if (current.count >= limit) {
    return { allowed: false, retryAfter: Math.max(1, Math.ceil((current.resetAt - now) / 1000)), remaining: 0, limit, source: "memory" };
  }
  current.count += 1;
  return { allowed: true, retryAfter: 0, remaining: Math.max(0, limit - current.count), limit, source: "memory" };
}

function getUpstashLimiter(prefix: string, limit: number, windowMs: number): Ratelimit | null {
  if (!isDistributedRateLimitConfigured()) return null;
  const windowSeconds = Math.max(1, Math.ceil(windowMs / 1000));
  const cacheKey = `${prefix}:${limit}:${windowSeconds}`;
  const cached = upstashLimiters.get(cacheKey);
  if (cached) return cached;

  const redis = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL!,
    token: process.env.UPSTASH_REDIS_REST_TOKEN!,
  });
  const limiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(limit, `${windowSeconds} s`),
    prefix: `phaneroo:${prefix}`,
    analytics: false,
    ephemeralCache: new Map(),
  });
  upstashLimiters.set(cacheKey, limiter);
  return limiter;
}

/**
 * Distributed sliding-window rate limiter. Uses Upstash Redis when configured;
 * otherwise an in-memory fallback for local development.
 *
 * Production hardening:
 * - SECURITY_RATE_LIMIT_DISTRIBUTED_REQUIRED=true rejects requests when Redis
 *   is not configured.
 * - SECURITY_RATE_LIMIT_FAIL_CLOSED=true rejects requests when Redis is
 *   unreachable instead of silently falling back to per-instance memory.
 */
export async function rateLimit({ key, limit, windowMs, prefix = "api" }: RateLimitOptions): Promise<RateLimitResult> {
  const configured = isDistributedRateLimitConfigured();
  if (!configured && requireDistributed()) {
    return { allowed: false, retryAfter: 60, remaining: 0, limit, source: "memory", unavailable: true };
  }

  try {
    const limiter = getUpstashLimiter(prefix, limit, windowMs);
    if (!limiter) return memoryRateLimit(`${prefix}:${key}`, limit, windowMs);

    const result = await limiter.limit(key);
    globalRateStore.__phanerooUpstashStatus = "healthy";
    return {
      allowed: result.success,
      retryAfter: result.success ? 0 : Math.max(1, Math.ceil((result.reset - Date.now()) / 1000)),
      remaining: Math.max(0, result.remaining),
      limit,
      source: "upstash",
    };
  } catch {
    globalRateStore.__phanerooUpstashStatus = "error";
    if (failClosed()) {
      return { allowed: false, retryAfter: 60, remaining: 0, limit, source: "upstash", unavailable: true };
    }
    return memoryRateLimit(`${prefix}:${key}`, limit, windowMs);
  }
}

export function getRateLimitStatus() {
  return {
    distributedConfigured: isDistributedRateLimitConfigured(),
    failClosed: failClosed(),
    distributedRequired: requireDistributed(),
    lastUpstashStatus: globalRateStore.__phanerooUpstashStatus ?? "unknown",
  };
}