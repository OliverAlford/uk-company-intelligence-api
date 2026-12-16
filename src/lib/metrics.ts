// Privacy-safe, per-isolate usage counters.
// Counts route pathnames only — never query strings or company numbers.
// Also aggregates Companies House upstream call / cache-hit budgets per pathname,
// coarse latency, and last upstream error kind (no company numbers).
// Not shared across Cloudflare locations; best-effort observability until
// a domain + durable analytics path exists (Owner-gated).

import { noteUpstreamFailure } from "./upstream-guard";

const counts = new Map<string, number>();
const upstreamCalls = new Map<string, number>();
const upstreamCacheHits = new Map<string, number>();
const latencySumMs = new Map<string, number>();
const latencyCount = new Map<string, number>();
const latencyMaxMs = new Map<string, number>();
/** Lazy-init: module evaluation can see Date.now()===0 in some Worker cold paths. */
let startedAt = 0;
let totalUpstreamCalls = 0;
let totalUpstreamCacheHits = 0;
let budgetExceededEvents = 0;
let lastUpstreamError: { kind: string; at: string } | null = null;

function touchStarted(now = Date.now()): void {
  if (!startedAt) startedAt = now || Date.now() || 1;
}

export function recordRoute(pathname: string): void {
  touchStarted();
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

/** Coarse per-route latency (ms). Never includes query strings. */
export function recordLatency(pathname: string, ms: number): void {
  touchStarted();
  const key = pathname || "/";
  const safe = Math.max(0, Math.min(Math.round(ms), 120_000));
  latencySumMs.set(key, (latencySumMs.get(key) || 0) + safe);
  latencyCount.set(key, (latencyCount.get(key) || 0) + 1);
  latencyMaxMs.set(key, Math.max(latencyMaxMs.get(key) || 0, safe));
}

/** Last upstream CH failure kind only (no paths with company numbers). */
export function recordUpstreamError(kind: string): void {
  lastUpstreamError = { kind, at: new Date().toISOString() };
  noteUpstreamFailure(kind);
}

export function getLastUpstreamError(): { kind: string; at: string } | null {
  return lastUpstreamError;
}

function mapToSortedRecord(m: Map<string, number>): Record<string, number> {
  const out: Record<string, number> = {};
  for (const [k, v] of [...m.entries()].sort((a, b) => a[0].localeCompare(b[0]))) out[k] = v;
  return out;
}

function latencySnapshot(): Record<string, { count: number; avg_ms: number; max_ms: number }> {
  const out: Record<string, { count: number; avg_ms: number; max_ms: number }> = {};
  for (const key of [...latencyCount.keys()].sort()) {
    const count = latencyCount.get(key) || 0;
    const sum = latencySumMs.get(key) || 0;
    out[key] = {
      count,
      avg_ms: count ? Math.round(sum / count) : 0,
      max_ms: latencyMaxMs.get(key) || 0,
    };
  }
  return out;
}

export function metricsSnapshot(): {
  api_version: string;
  scope: string;
  isolate_started_at: string;
  total_requests: number;
  routes: Record<string, number>;
  latency_ms: Record<string, { count: number; avg_ms: number; max_ms: number }>;
  last_upstream_error: { kind: string; at: string } | null;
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
  touchStarted();
  const routes = mapToSortedRecord(counts);
  let total = 0;
  for (const v of Object.values(routes)) total += v;
  return {
    api_version: "1",
    scope: "per_isolate_memory",
    isolate_started_at: new Date(startedAt).toISOString(),
    total_requests: total,
    routes,
    latency_ms: latencySnapshot(),
    last_upstream_error: lastUpstreamError,
    upstream: {
      total_calls: totalUpstreamCalls,
      total_cache_hits: totalUpstreamCacheHits,
      budget_exceeded_events: budgetExceededEvents,
      subrequest_budget_per_request: 45,
      calls_by_route: mapToSortedRecord(upstreamCalls),
      cache_hits_by_route: mapToSortedRecord(upstreamCacheHits),
    },
    disclaimer:
      "Best-effort counters for this Worker isolate only. No query strings, company numbers, or client IPs are stored. Latency is coarse per-isolate. Not a billing meter.",
  };
}

/** Test helper */
export function resetMetricsForTests(): void {
  counts.clear();
  upstreamCalls.clear();
  upstreamCacheHits.clear();
  latencySumMs.clear();
  latencyCount.clear();
  latencyMaxMs.clear();
  totalUpstreamCalls = 0;
  totalUpstreamCacheHits = 0;
  budgetExceededEvents = 0;
  lastUpstreamError = null;
  startedAt = Date.now() || 1;
}
