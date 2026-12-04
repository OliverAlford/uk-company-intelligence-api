// Privacy-safe, per-isolate usage counters.
// Counts route pathnames only — never query strings or company numbers.
// Also aggregates Companies House upstream call / cache-hit budgets per pathname.
// Not shared across Cloudflare locations; best-effort observability until
// a domain + durable analytics path exists (Owner-gated).

const counts = new Map<string, number>();
const upstreamCalls = new Map<string, number>();
const upstreamCacheHits = new Map<string, number>();
let startedAt = Date.now();
let totalUpstreamCalls = 0;
let totalUpstreamCacheHits = 0;
let budgetExceededEvents = 0;

export function recordRoute(pathname: string): void {
  const key = pathname || "/";
  counts.set(key, (counts.get(key) || 0) + 1);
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

function mapToSortedRecord(m: Map<string, number>): Record<string, number> {
  const out: Record<string, number> = {};
  for (const [k, v] of [...m.entries()].sort((a, b) => a[0].localeCompare(b[0]))) out[k] = v;
  return out;
}

export function metricsSnapshot(): {
  api_version: string;
  scope: string;
  isolate_started_at: string;
  total_requests: number;
  routes: Record<string, number>;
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
  const routes = mapToSortedRecord(counts);
  let total = 0;
  for (const v of Object.values(routes)) total += v;
  return {
    api_version: "1",
    scope: "per_isolate_memory",
    isolate_started_at: new Date(startedAt).toISOString(),
    total_requests: total,
    routes,
    upstream: {
      total_calls: totalUpstreamCalls,
      total_cache_hits: totalUpstreamCacheHits,
      budget_exceeded_events: budgetExceededEvents,
      subrequest_budget_per_request: 45,
      calls_by_route: mapToSortedRecord(upstreamCalls),
      cache_hits_by_route: mapToSortedRecord(upstreamCacheHits),
    },
    disclaimer:
      "Best-effort counters for this Worker isolate only. No query strings, company numbers, or client IPs are stored. Not a billing meter.",
  };
}

/** Test helper */
export function resetMetricsForTests(): void {
  counts.clear();
  upstreamCalls.clear();
  upstreamCacheHits.clear();
  totalUpstreamCalls = 0;
  totalUpstreamCacheHits = 0;
  budgetExceededEvents = 0;
  startedAt = Date.now();
}
