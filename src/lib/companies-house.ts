// Companies House REST client.
// - Only builds URLs from validated company numbers.
// - Per-request memo: the same resource is never fetched twice in one request.
// - Small in-isolate memory cache (works on workers.dev) + Cache API
//   (only effective on a custom domain/route; a no-op on *.workers.dev).
// - Never turns an upstream failure into "empty data": callers get a typed
//   failure they must handle.
// - Timeout on every request; per-request subrequest budget.

import { assertCompanyNumber } from "./numbers";
import { recordUpstreamError } from "./metrics";
import { circuitState, noteUpstreamSuccess } from "./upstream-guard";

export const CH_BASE = "https://api.company-information.service.gov.uk";
export const CH_PUBLIC = "https://find-and-update.company-information.service.gov.uk";
const TIMEOUT_MS = 10_000;
// Cloudflare Workers free plan allows 50 subrequests per invocation.
export const SUBREQUEST_BUDGET = 45;

export type ChFailureKind =
  | "not_found"
  | "rate_limited"
  | "upstream_auth"
  | "upstream_error"
  | "timeout"
  | "not_configured"
  | "budget_exceeded";

export type ChResult<T = any> =
  | { ok: true; status: 200; data: T; cached: boolean }
  | { ok: false; status: number; kind: ChFailureKind; retryAfter?: number };

interface MemEntry {
  expires: number;
  status: number;
  body: string;
}
const MEMORY_MAX = 500;
const memory = new Map<string, MemEntry>();

export function clearMemoryCache() {
  memory.clear();
}

function memGet(key: string): MemEntry | undefined {
  const e = memory.get(key);
  if (!e) return undefined;
  if (e.expires < Date.now()) {
    memory.delete(key);
    return undefined;
  }
  // refresh LRU position
  memory.delete(key);
  memory.set(key, e);
  return e;
}

function memSet(key: string, e: MemEntry) {
  memory.set(key, e);
  while (memory.size > MEMORY_MAX) {
    const first = memory.keys().next().value;
    if (first === undefined) break;
    memory.delete(first);
  }
}

export const TTL = {
  profile: 3600,
  insolvency: 3600,
  filings: 3600,
  officers: 3600,
  psc: 3600,
  charges: 3600,
  search: 600,
  notFound: 600,
};

export class CompaniesHouse {
  calls = 0;
  cacheHits = 0;
  /** True if this request hit the Worker subrequest budget (pathname-only metric). */
  budgetExceeded = false;
  private memo = new Map<string, Promise<ChResult>>();

  constructor(private env: { CH_API_KEY?: string }, private ctx?: { waitUntil(p: Promise<unknown>): void }) {}

  get configured(): boolean {
    return typeof this.env.CH_API_KEY === "string" && this.env.CH_API_KEY.length > 0;
  }

  get(path: string, ttl: number): Promise<ChResult> {
    let p = this.memo.get(path);
    if (!p) {
      p = this.load(path, ttl);
      this.memo.set(path, p);
    }
    return p;
  }

  private async load(path: string, ttl: number): Promise<ChResult> {
    if (!this.configured) return { ok: false, status: 503, kind: "not_configured" };

    const circ = circuitState();
    if (circ.open) {
      // Do not re-note failures while open — avoids extending cooldown under traffic.
      return { ok: false, status: 503, kind: "upstream_error", retryAfter: circ.retry_after_seconds };
    }

    const mem = memGet(path);
    if (mem) {
      this.cacheHits++;
      return mem.status === 200
        ? { ok: true, status: 200, data: JSON.parse(mem.body), cached: true }
        : { ok: false, status: 404, kind: "not_found" };
    }

    const cacheKey = new Request(`https://ch-cache.ukci.invalid${path}`);
    const edge = await edgeCacheMatch(cacheKey);
    if (edge) {
      this.cacheHits++;
      const body = await edge.text();
      memSet(path, { status: edge.status, body, expires: Date.now() + ttl * 1000 });
      return edge.status === 200
        ? { ok: true, status: 200, data: JSON.parse(body), cached: true }
        : { ok: false, status: 404, kind: "not_found" };
    }

    if (this.calls >= SUBREQUEST_BUDGET) {
      this.budgetExceeded = true;
      return { ok: false, status: 503, kind: "budget_exceeded" };
    }
    this.calls++;

    let res: Response;
    try {
      res = await fetch(CH_BASE + path, {
        headers: {
          Authorization: `Basic ${btoa(`${this.env.CH_API_KEY}:`)}`,
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
    } catch (err: any) {
      const timeout = err?.name === "TimeoutError" || err?.name === "AbortError";
      console.error("Companies House request failed", { path: redactPath(path), timeout });
      const kind = timeout ? "timeout" : "upstream_error";
      recordUpstreamError(kind);
      return { ok: false, status: timeout ? 504 : 502, kind };
    }

    if (res.status === 200) {
      const body = await res.text();
      let data: any;
      try {
        data = JSON.parse(body);
      } catch {
        recordUpstreamError("upstream_error");
        return { ok: false, status: 502, kind: "upstream_error" };
      }
      this.store(path, cacheKey, 200, body, ttl);
      noteUpstreamSuccess();
      return { ok: true, status: 200, data, cached: false };
    }
    if (res.status === 404) {
      this.store(path, cacheKey, 404, "{}", TTL.notFound);
      return { ok: false, status: 404, kind: "not_found" };
    }
    if (res.status === 429) {
      console.error("Companies House rate limit reached");
      const parsed = Number.parseInt(res.headers.get("Retry-After") || "", 10);
      const retryAfter = Number.isFinite(parsed) && parsed > 0 ? Math.min(parsed, 3600) : 60;
      recordUpstreamError("rate_limited");
      return { ok: false, status: 429, kind: "rate_limited", retryAfter };
    }
    if (res.status === 401 || res.status === 403) {
      // Logged for the operator only; never returned to callers.
      console.error("Companies House rejected the configured credentials", res.status);
      recordUpstreamError("upstream_auth");
      return { ok: false, status: 502, kind: "upstream_auth" };
    }
    console.error("Companies House upstream error", res.status, redactPath(path));
    recordUpstreamError("upstream_error");
    return { ok: false, status: 502, kind: "upstream_error" };
  }

  private store(path: string, key: Request, status: number, body: string, ttl: number) {
    memSet(path, { status, body, expires: Date.now() + ttl * 1000 });
    const put = edgeCachePut(
      key,
      new Response(body, {
        status,
        headers: { "Content-Type": "application/json", "Cache-Control": `public, s-maxage=${ttl}` },
      })
    );
    if (this.ctx) this.ctx.waitUntil(put);
  }

  // ---- typed resources (all numbers must already be validated) ----
  profile(n: string) {
    return this.get(`/company/${assertCompanyNumber(n)}`, TTL.profile);
  }
  insolvency(n: string) {
    return this.get(`/company/${assertCompanyNumber(n)}/insolvency`, TTL.insolvency);
  }
  filings(n: string) {
    return this.get(`/company/${assertCompanyNumber(n)}/filing-history?items_per_page=100`, TTL.filings);
  }
  officers(n: string, startIndex = 0, itemsPerPage = 100) {
    const s = Math.max(0, Math.floor(startIndex));
    const i = Math.min(100, Math.max(1, Math.floor(itemsPerPage)));
    return this.get(
      `/company/${assertCompanyNumber(n)}/officers?items_per_page=${i}&start_index=${s}`,
      TTL.officers
    );
  }
  psc(n: string) {
    return this.get(
      `/company/${assertCompanyNumber(n)}/persons-with-significant-control?items_per_page=100`,
      TTL.psc
    );
  }
  charges(n: string) {
    return this.get(`/company/${assertCompanyNumber(n)}/charges?items_per_page=100`, TTL.charges);
  }
  search(q: string) {
    const p = new URLSearchParams({ q, items_per_page: "20" });
    return this.get(`/search/companies?${p.toString()}`, TTL.search);
  }
}

function redactPath(path: string) {
  return path.split("?")[0];
}

async function edgeCacheMatch(key: Request): Promise<Response | undefined> {
  try {
    const c = (globalThis as any).caches?.default;
    if (!c) return undefined;
    return (await c.match(key)) || undefined;
  } catch {
    return undefined;
  }
}

async function edgeCachePut(key: Request, res: Response): Promise<void> {
  try {
    const c = (globalThis as any).caches?.default;
    if (c) await c.put(key, res);
  } catch {
    /* cache is best-effort */
  }
}
