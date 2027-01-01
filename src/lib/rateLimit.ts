/**
 * Sliding Window Rate Limiter (Workers-Safe)
 *
 * Provides best-effort in-memory IP-based rate limiting for API endpoints.
 * Designed for Cloudflare Workers & serverless isolates:
 * - Zero global timers (no top-level setInterval/setTimeout).
 * - Lazy expiration cleanup during requests with bounded store size.
 *
 * Note: For distributed cross-isolate rate limiting in production on Cloudflare,
 * pair with Cloudflare Rate Limiting Rules or a Durable Object / KV counter.
 */

interface RateLimitRecord {
  count: number;
  resetAt: number;
}

const MAX_STORE_ENTRIES = 2000;
const rateLimitStore = new Map<string, RateLimitRecord>();

function pruneExpired(now: number): void {
  for (const [key, record] of rateLimitStore.entries()) {
    if (record.resetAt <= now) {
      rateLimitStore.delete(key);
    }
  }

  // Hard cap to prevent unbounded memory growth under IP-rotation floods
  if (rateLimitStore.size > MAX_STORE_ENTRIES) {
    const excess = rateLimitStore.size - MAX_STORE_ENTRIES;
    let removed = 0;
    for (const key of rateLimitStore.keys()) {
      rateLimitStore.delete(key);
      removed += 1;
      if (removed >= excess) break;
    }
  }
}

export interface RateLimitOptions {
  limit?: number;        // Max requests allowed within window
  windowMs?: number;     // Time window in milliseconds
}

export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number;
}

export function checkRateLimit(
  identifier: string,
  options: RateLimitOptions = {}
): RateLimitResult {
  const limit = options.limit ?? 60;
  const windowMs = options.windowMs ?? 60 * 1000; // Default 1 minute
  const now = Date.now();

  if (rateLimitStore.size >= MAX_STORE_ENTRIES) {
    pruneExpired(now);
  }

  const record = rateLimitStore.get(identifier);

  if (!record || record.resetAt <= now) {
    // Refresh window
    rateLimitStore.set(identifier, {
      count: 1,
      resetAt: now + windowMs,
    });

    return {
      success: true,
      limit,
      remaining: Math.max(0, limit - 1),
      reset: now + windowMs,
    };
  }

  if (record.count >= limit) {
    return {
      success: false,
      limit,
      remaining: 0,
      reset: record.resetAt,
    };
  }

  record.count += 1;
  return {
    success: true,
    limit,
    remaining: Math.max(0, limit - record.count),
    reset: record.resetAt,
  };
}
