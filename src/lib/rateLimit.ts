interface RateLimitEntry {
  count: number;
  resetAt: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

const MAX_BUCKETS = 5000;

/**
 * Simple in-memory fixed-window rate limiter keyed by client identifier (IP).
 * Stores only counts and timestamps—never request payloads or search terms.
 */
export class InMemoryRateLimiter {
  private readonly buckets = new Map<string, RateLimitEntry>();
  private readonly limit: number;
  private readonly windowMs: number;

  constructor(limit = 30, windowMs = 60_000) {
    this.limit = limit;
    this.windowMs = windowMs;
  }

  check(key: string, now = Date.now()): RateLimitResult {
    this.pruneExpired(now);

    const existing = this.buckets.get(key);
    if (!existing || now >= existing.resetAt) {
      this.buckets.set(key, { count: 1, resetAt: now + this.windowMs });
      return {
        allowed: true,
        remaining: Math.max(0, this.limit - 1),
        retryAfterSeconds: Math.ceil(this.windowMs / 1000),
      };
    }

    if (existing.count >= this.limit) {
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
      };
    }

    existing.count += 1;
    return {
      allowed: true,
      remaining: Math.max(0, this.limit - existing.count),
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  private pruneExpired(now: number) {
    if (this.buckets.size <= MAX_BUCKETS) {
      return;
    }
    for (const [k, entry] of this.buckets.entries()) {
      if (now >= entry.resetAt) {
        this.buckets.delete(k);
      }
    }
    if (this.buckets.size > MAX_BUCKETS) {
      this.buckets.clear();
    }
  }
}
