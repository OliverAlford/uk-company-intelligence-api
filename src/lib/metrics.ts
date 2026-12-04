// Privacy-safe, per-isolate usage counters.
// Counts route pathnames only — never query strings or company numbers.
// Not shared across Cloudflare locations; best-effort observability until
// a domain + durable analytics path exists (Owner-gated).

const counts = new Map<string, number>();
let startedAt = Date.now();

export function recordRoute(pathname: string): void {
  const key = pathname || "/";
  counts.set(key, (counts.get(key) || 0) + 1);
}

export function metricsSnapshot(): {
  api_version: string;
  scope: string;
  isolate_started_at: string;
  total_requests: number;
  routes: Record<string, number>;
  disclaimer: string;
} {
  const routes: Record<string, number> = {};
  let total = 0;
  for (const [k, v] of [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    routes[k] = v;
    total += v;
  }
  return {
    api_version: "1",
    scope: "per_isolate_memory",
    isolate_started_at: new Date(startedAt).toISOString(),
    total_requests: total,
    routes,
    disclaimer:
      "Best-effort counters for this Worker isolate only. No query strings, company numbers, or client IPs are stored. Not a billing meter.",
  };
}

/** Test helper */
export function resetMetricsForTests(): void {
  counts.clear();
  startedAt = Date.now();
}
