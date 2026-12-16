// Loaders turn Companies House results into facts, with explicit failure
// semantics. Rule: a CH 429 anywhere fails the whole request with 429; a
// failed secondary resource becomes `null` ("not checked"), never empty data.

import { CompaniesHouse, ChResult } from "./companies-house";
import { errorJson } from "./http";
import type { Facts } from "./assess";

export class HttpError extends Error {
  constructor(public response: Response) {
    super("http error");
  }
}

export function failureResponse(r: Extract<ChResult, { ok: false }>, companyNumber?: string): Response {
  const extra = companyNumber ? { company_number: companyNumber } : {};
  switch (r.kind) {
    case "not_found":
      return errorJson(404, "not_found", "Company not found", extra);
    case "rate_limited":
      return errorJson(
        429,
        "upstream_rate_limited",
        "Companies House rate limit reached. Honour Retry-After; do not treat missing data as a healthy verdict.",
        { ...extra, upstream: "companies_house", retry_after_seconds: r.retryAfter ?? 60 },
        { "Retry-After": String(r.retryAfter ?? 60) }
      );
    case "timeout":
      return errorJson(504, "upstream_timeout", "Companies House did not respond in time. Retry later; verdict not invented.", {
        ...extra,
        upstream: "companies_house",
      });
    case "not_configured":
      return errorJson(503, "not_configured", "The service is not configured (Companies House key missing).", {
        ...extra,
        upstream: "companies_house",
      });
    case "budget_exceeded":
      return errorJson(503, "request_too_large", "This request needs too many upstream lookups. Send fewer companies.", extra);
    default: {
      // upstream_error / upstream_auth — circuit-open responses carry retryAfter + 503.
      if (r.retryAfter) {
        return errorJson(
          503,
          "upstream_unavailable",
          "Companies House is temporarily unavailable (circuit open). Honour Retry-After; incomplete register data is never treated as a Low/healthy pass.",
          { ...extra, upstream: "companies_house", retry_after_seconds: r.retryAfter, circuit_open: true },
          { "Retry-After": String(r.retryAfter) }
        );
      }
      return errorJson(
        502,
        "upstream_unavailable",
        "Companies House is temporarily unavailable. Incomplete register data is never treated as a Low/healthy pass.",
        { ...extra, upstream: "companies_house" }
      );
    }
  }
}

export async function requireProfile(ch: CompaniesHouse, n: string): Promise<any> {
  const r = await ch.profile(n);
  if (!r.ok) throw new HttpError(failureResponse(r, n));
  return r.data;
}

function throwIfRateLimited(r: ChResult, n: string) {
  if (!r.ok && r.kind === "rate_limited") throw new HttpError(failureResponse(r, n));
  if (!r.ok && r.kind === "not_configured") throw new HttpError(failureResponse(r, n));
}

export async function loadInsolvency(ch: CompaniesHouse, company: any, n: string): Promise<Facts["insolvency"]> {
  if (company?.has_insolvency_history === false) {
    return { checked: true, cases: [], source: "profile_flag" };
  }
  const r = await ch.insolvency(n);
  throwIfRateLimited(r, n);
  if (r.ok) return { checked: true, cases: Array.isArray(r.data?.cases) ? r.data.cases : [], source: "insolvency_endpoint" };
  if (r.kind === "not_found") return { checked: true, cases: [], source: "insolvency_endpoint" };
  return { checked: false, reason: "Companies House insolvency records could not be retrieved" };
}

async function items(r: Promise<ChResult>, n: string): Promise<{ items: any[]; total: number | null } | null> {
  const res = await r;
  throwIfRateLimited(res, n);
  if (res.ok) {
    const list = Array.isArray(res.data?.items) ? res.data.items : [];
    return { items: list, total: typeof res.data?.total_results === "number" ? res.data.total_results : null };
  }
  if (res.kind === "not_found") return { items: [], total: 0 };
  return null;
}

export const loadFilings = (ch: CompaniesHouse, n: string) => items(ch.filings(n), n);
export const loadOfficers = (ch: CompaniesHouse, n: string, start = 0, per = 100) => items(ch.officers(n, start, per), n);
export const loadPsc = (ch: CompaniesHouse, n: string) => items(ch.psc(n), n);

export async function loadCharges(ch: CompaniesHouse, company: any, n: string): Promise<Facts["charges"]> {
  if (company?.has_charges === false) return { items: [], source: "profile_flag" };
  const r = await items(ch.charges(n), n);
  return r ? { items: r.items, source: "charges_endpoint" } : null;
}

/** Run tasks with a concurrency cap. */
export async function mapLimit<T, R>(list: T[], limit: number, fn: (x: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(list.length);
  let i = 0;
  const workers = Array.from({ length: Math.min(limit, list.length) }, async () => {
    while (i < list.length) {
      const idx = i++;
      out[idx] = await fn(list[idx]);
    }
  });
  await Promise.all(workers);
  return out;
}
