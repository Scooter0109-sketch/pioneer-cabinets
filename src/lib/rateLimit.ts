import "server-only";

/**
 * Lightweight in-memory sliding-window limiter. On serverless platforms each
 * instance keeps its own window, so this is a first line of defense against
 * bursts; durable limits (daily caps) are enforced in the database.
 */
type Bucket = { hits: number[] };
const g = globalThis as unknown as { __pcRate?: Map<string, Bucket> };
const buckets = (g.__pcRate ??= new Map());

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const bucket = buckets.get(key) ?? { hits: [] };
  bucket.hits = bucket.hits.filter((t: number) => now - t < windowMs);
  if (bucket.hits.length >= limit) {
    buckets.set(key, bucket);
    const retryAfter = Math.ceil((windowMs - (now - bucket.hits[0])) / 1000);
    return { ok: false as const, retryAfter };
  }
  bucket.hits.push(now);
  buckets.set(key, bucket);
  if (buckets.size > 5000) {
    for (const [k, b] of buckets) if (!b.hits.some((t: number) => now - t < windowMs)) buckets.delete(k);
  }
  return { ok: true as const, retryAfter: 0 };
}
