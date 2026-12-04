// Privacy-safe, per-isolate usage counters.
// Counts route pathnames, allowlisted UTMs, referrer hosts, conversion outcomes,
// and Companies House upstream call / cache-hit budgets per pathname.
// Never stores query strings, company numbers, client IPs, or full referrer URLs.
// Not shared across Cloudflare locations; best-effort until Owner enables
// Cloudflare Web Analytics (+ optional durable analytics later).

const MAX_KEYS = 80;

const counts = new Map<string, number>();
const referrers = new Map<string, number>();
const utmSources = new Map<string, number>();
const conversions = new Map<string, number>();
const upstreamCalls = new Map<string, number>();
const upstreamCacheHits = new Map<string, number>();
let startedAt = Date.now();
let totalUpstreamCalls = 0;
let totalUpstreamCacheHits = 0;
let budgetExceededEvents = 0;

/** Marketing UTM allowlist — unknown sources bucket to "other". */
export const UTM_SOURCE_ALLOWLIST = new Set([
  "rapidapi",
  "awesome_agents",
  "mcp_dir",
  "devto",
  "hashnode",
  "hn",
  "ph",
  "linkedin",
  "x",
  "manual",
  "google",
  "bing",
  "reddit",
  "producthunt",
  "companystack_compare",
]);

const SEARCH_HOST_RE =
  /(^|\.)(google|bing|duckduckgo|yahoo|yandex|baidu|ecosia|search\.brave)(\.|$)/i;
const SOCIAL_HOST_RE =
  /(^|\.)(t\.co|twitter|x\.com|linkedin|facebook|fb\.com|reddit|news\.ycombinator|producthunt|dev\.to|hashnode|medium)(\.|$)/i;

function bump(map: Map<string, number>, key: string): void {
  if (map.size >= MAX_KEYS && !map.has(key)) {
    key = "other_overflow";
  }
  map.set(key, (map.get(key) || 0) + 1);
}

function sortedRecord(map: Map<string, number>): Record<string, number> {
  const out: Record<string, number> = {};
  for (const [k, v] of [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    out[k] = v;
  }
  return out;
}

function topN(map: Map<string, number>, n: number): Record<string, number> {
  const out: Record<string, number> = {};
  for (const [k, v] of [...map.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, n)) {
    out[k] = v;
  }
  return out;
}

export function isHtmlPagePath(pathname: string): boolean {
  if (pathname === "/") return true;
  return (
    pathname.startsWith("/use-cases/") ||
    pathname.startsWith("/guides/") ||
    pathname.startsWith("/compare/") ||
    pathname.startsWith("/vs/") ||
    pathname === "/uk-company-risk-api" ||
    pathname === "/coverage-honesty" ||
    pathname === "/flags" ||
    pathname === "/samples" ||
    pathname === "/methodology"
  );
}

export function classifyReferrerHost(host: string | null | undefined): string {
  if (!host) return "direct";
  const h = host.toLowerCase().replace(/\.$/, "");
  if (!h || h === "localhost" || h.endsWith(".workers.dev")) return "direct";
  if (SEARCH_HOST_RE.test(h)) return `search:${h.replace(/^www\./, "")}`;
  if (SOCIAL_HOST_RE.test(h)) return `social:${h.replace(/^www\./, "")}`;
  // Host only — never path/query.
  const clean = h.replace(/^www\./, "").slice(0, 80);
  return `referral:${clean}`;
}

export function normaliseUtmSource(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const v = raw.trim().toLowerCase().slice(0, 40);
  if (!/^[a-z0-9_]{1,40}$/.test(v)) return "other";
  return UTM_SOURCE_ALLOWLIST.has(v) ? v : "other";
}

export function recordRoute(pathname: string): void {
  const key = pathname || "/";
  bump(counts, key);
}

/** Record allowlisted utm_source + classified Referer host (no URLs, no company numbers). */
export function recordTraffic(request: Request, url: URL): void {
  const utm = normaliseUtmSource(url.searchParams.get("utm_source"));
  if (utm) bump(utmSources, utm);

  let host: string | null = null;
  const ref = request.headers.get("referer") || request.headers.get("referrer");
  if (ref) {
    try {
      host = new URL(ref).hostname;
    } catch {
      host = null;
    }
  }
  bump(referrers, classifyReferrerHost(host));
}

/** Conversion outcomes for product endpoints (status class only). */
export function recordConversion(pathname: string, status: number): void {
  if (pathname !== "/v1/company/risk" && pathname !== "/v1/company/changes") return;
  const bucket = status >= 200 && status < 300 ? "ok" : status >= 400 && status < 500 ? "client_error" : "upstream_or_error";
  bump(conversions, `${pathname}:${bucket}`);
}

/** Pathname-only upstream budget counters (T030). Never store company numbers. */
export function recordUpstreamBudget(pathname: string, calls: number, cacheHits: number, budgetExceeded = false): void {
  const key = pathname || "/";
  if (calls > 0) {
    upstreamCalls.set(key, (upstreamCalls.get(key) || 0) + calls);
    totalUpstreamCalls += calls;
  }
  if (cacheHits > 0) {
    upstreamCacheHits.set(key, (upstreamCacheHits.get(key) || 0) + cacheHits);
    totalUpstreamCacheHits += cacheHits;
  }
  if (budgetExceeded) budgetExceededEvents += 1;
}

export function metricsSnapshot(): {
  api_version: string;
  scope: string;
  isolate_started_at: string;
  total_requests: number;
  routes: Record<string, number>;
  popular_pages: Record<string, number>;
  referrers: Record<string, number>;
  utm_sources: Record<string, number>;
  conversions: Record<string, number>;
  search_traffic_hint: string;
  upstream: {
    total_calls: number;
    total_cache_hits: number;
    budget_exceeded_events: number;
    subrequest_budget_per_request: number;
    calls_by_route: Record<string, number>;
    cache_hits_by_route: Record<string, number>;
  };
  disclaimer: string;
} {
  const routes = sortedRecord(counts);
  let total = 0;
  const pageMap = new Map<string, number>();
  for (const [k, v] of counts) {
    total += v;
    if (isHtmlPagePath(k)) pageMap.set(k, v);
  }

  return {
    api_version: "2",
    scope: "per_isolate_memory",
    isolate_started_at: new Date(startedAt).toISOString(),
    total_requests: total,
    routes,
    popular_pages: topN(pageMap, 20),
    referrers: sortedRecord(referrers),
    utm_sources: sortedRecord(utmSources),
    conversions: sortedRecord(conversions),
    search_traffic_hint:
      "Use referrers keys prefixed search:* here, plus Cloudflare Web Analytics (when token set) for unique visitors and search engines. Search Console needs Owner domain.",
    upstream: {
      total_calls: totalUpstreamCalls,
      total_cache_hits: totalUpstreamCacheHits,
      budget_exceeded_events: budgetExceededEvents,
      subrequest_budget_per_request: 45,
      calls_by_route: sortedRecord(upstreamCalls),
      cache_hits_by_route: sortedRecord(upstreamCacheHits),
    },
    disclaimer:
      "Best-effort counters for this Worker isolate only. No query strings, company numbers, or client IPs are stored. Referrers are host/class only; UTMs are allowlisted. Not a billing meter.",
  };
}

/** Test helper */
export function resetMetricsForTests(): void {
  counts.clear();
  referrers.clear();
  utmSources.clear();
  conversions.clear();
  upstreamCalls.clear();
  upstreamCacheHits.clear();
  totalUpstreamCalls = 0;
  totalUpstreamCacheHits = 0;
  budgetExceededEvents = 0;
  startedAt = Date.now();
}
