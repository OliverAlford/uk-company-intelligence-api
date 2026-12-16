// Best-effort per-isolate client rate limiting (abuse protection).
// Keys are SHA-256 prefixes of CF-Connecting-IP (or X-Forwarded-For) — never stored raw.
// Not shared across Cloudflare locations; complements upstream CH 429 handling.
// Customer quotas / billing remain disabled (see /status.commercial.quotas_enforced).

import { errorJson } from "./http";

export const WINDOW_MS = 60_000;
export const WINDOW_SECONDS = 60;
/** Default API JSON routes (risk, search, compare, …). */
export const DEFAULT_LIMIT = 90;
/** Bulk / multi-company routes are more expensive (CH subrequests). */
export const BULK_LIMIT = 20;

/** Documented limits for OpenAPI / README / MCP /status (keep in sync). */
export const RATE_LIMIT_DOCS = {
  window_seconds: WINDOW_SECONDS,
  default_per_minute: DEFAULT_LIMIT,
  bulk_per_minute: BULK_LIMIT,
  scope: "per_cloudflare_isolate",
  header: "X-UKCI-Client-RateLimit",
  error_code: "client_rate_limited",
} as const;

type Bucket = { resetAt: number; count: number };
const buckets = new Map<string, Bucket>();
const BUCKET_MAX = 5_000;

export type RateLimitDecision =
  | {
      ok: true;
      limit: number;
      remaining: number;
      resetAt: number;
      headers: Record<string, string>;
    }
  | {
      ok: false;
      limit: number;
      remaining: 0;
      resetAt: number;
      retryAfter: number;
      headers: Record<string, string>;
      response: Response;
    };

/** Exported for tests — returns per-minute limit or null when not applied. */
export function classifyLimit(pathname: string): number | null {
  if (
    pathname === "/" ||
    pathname === "/openapi.json" ||
    pathname === "/openapi" ||
    pathname === "/llms.txt" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname === "/favicon.svg" ||
    pathname === "/favicon.ico" ||
    pathname === "/app.js" ||
    pathname === "/status" ||
    pathname === "/metrics" ||
    pathname === "/marketing-tags.js" ||
    pathname.startsWith("/tools") ||
    pathname.startsWith("/guides/") ||
    pathname.startsWith("/use-cases/") ||
    pathname.startsWith("/compare/") ||
    pathname === "/privacy" ||
    pathname === "/terms"
  ) {
    return null; // static / docs / ops — no client throttle
  }
  if (
    pathname.startsWith("/v1/company/risk/bulk") ||
    pathname === "/bulk" ||
    pathname === "/bulk-csv" ||
    pathname === "/compare" ||
    pathname === "/watchlist" ||
    pathname === "/watchlist-csv" ||
    pathname === "/watchlist-report"
  ) {
    return BULK_LIMIT;
  }
  return DEFAULT_LIMIT;
}

async function clientKey(request: Request): Promise<string> {
  const ip =
    request.headers.get("CF-Connecting-IP") ||
    request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() ||
    "anon";
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`ukci:${ip}`));
  const u8 = new Uint8Array(digest);
  let hex = "";
  for (let i = 0; i < 8; i++) hex += u8[i]!.toString(16).padStart(2, "0");
  return hex;
}

function prune(now: number) {
  if (buckets.size < BUCKET_MAX) return;
  for (const [k, b] of buckets) {
    if (b.resetAt <= now) buckets.delete(k);
    if (buckets.size < BUCKET_MAX * 0.8) break;
  }
  while (buckets.size >= BUCKET_MAX) {
    const first = buckets.keys().next().value;
    if (first === undefined) break;
    buckets.delete(first);
  }
}

export async function checkClientRateLimit(request: Request, pathname: string): Promise<RateLimitDecision | null> {
  const limit = classifyLimit(pathname);
  if (limit == null) return null;

  const now = Date.now();
  prune(now);
  const key = `${await clientKey(request)}:${limit}`;
  let bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    bucket = { resetAt: now + WINDOW_MS, count: 0 };
    buckets.set(key, bucket);
  }
  bucket.count += 1;
  const remaining = Math.max(0, limit - bucket.count);
  const retryAfter = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
  const headers = {
    "X-UKCI-Client-RateLimit": "enforced",
    "X-RateLimit-Limit": String(limit),
    "X-RateLimit-Remaining": String(remaining),
    "X-RateLimit-Reset": String(Math.ceil(bucket.resetAt / 1000)),
  };

  if (bucket.count > limit) {
    const blockedHeaders = { ...headers, "X-RateLimit-Remaining": "0", "Retry-After": String(retryAfter) };
    return {
      ok: false,
      limit,
      remaining: 0,
      resetAt: bucket.resetAt,
      retryAfter,
      headers: blockedHeaders,
      response: errorJson(
        429,
        "client_rate_limited",
        `Too many requests. Limit is ${limit} per minute for this route class. Retry after ${retryAfter}s.`,
        { limit, window_seconds: 60 },
        blockedHeaders
      ),
    };
  }

  return { ok: true, limit, remaining, resetAt: bucket.resetAt, headers };
}

/** Apply rate-limit headers onto a successful (or other) response. */
export function withRateLimitHeaders(res: Response, decision: RateLimitDecision | null): Response {
  if (!decision) {
    // Static/ops paths: honest that client throttle was not applied on this response.
    if (!res.headers.has("X-UKCI-Client-RateLimit")) {
      const headers = new Headers(res.headers);
      headers.set("X-UKCI-Client-RateLimit", "not_applied");
      return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
    }
    return res;
  }
  const headers = new Headers(res.headers);
  for (const [k, v] of Object.entries(decision.headers)) headers.set(k, v);
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}

/** Test helper */
export function resetRateLimitForTests(): void {
  buckets.clear();
}
