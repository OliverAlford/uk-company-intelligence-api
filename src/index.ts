// UK Company Intelligence: Cloudflare Worker entry point.
// Routing, method handling, CORS and security headers live here; data
// routes are in src/routes, the single scoring function in src/lib/assess.ts.

import { CompaniesHouse } from "./lib/companies-house";
import { CORS_HEADERS, errorJson, json, withStandardHeaders } from "./lib/http";
import { HttpError } from "./lib/load";
import { metricsSnapshot, recordRoute, recordUpstreamBudget } from "./lib/metrics";
import { normaliseCompanyNumber } from "./lib/numbers";
import { robotsTxt } from "./lib/public-origin";
import { buildOpenApiSpec } from "./openapi";
import { APP_JS } from "./pages/app-js";
import { HOME_HTML } from "./pages/home";
import { LANDERS, sitemapXml } from "./pages/landers";
import { llmsTxt } from "./pages/llms";
import * as company from "./routes/company";
import * as batch from "./routes/batch";
import { search } from "./routes/search";
import { companyChanges, companyRisk } from "./routes/v1";
import type { Handler } from "./routes/context";

export interface Env {
  CH_API_KEY?: string;
  /** Canonical HTML / sitemap origin after domain cutover (e.g. https://ukcompanyintelligence.com). */
  PUBLIC_SITE_ORIGIN?: string;
  /** Canonical API / OpenAPI origin after domain cutover (e.g. https://api.ukcompanyintelligence.com). */
  PUBLIC_API_ORIGIN?: string;
}

/** Routes that take ?number= */
export const COMPANY_ROUTES: Record<string, Handler> = {
  "/v1/company/risk": companyRisk,
  "/v1/company/changes": companyChanges,
  "/summary": company.summary,
  "/filings": company.filings,
  "/health": company.health,
  "/analysis": company.analysis,
  "/alerts": company.alerts,
  "/officers": company.officers,
  "/directors": company.directors,
  "/psc": company.psc,
  "/timeline": company.timeline,
  "/redflags": company.redflags,
  "/strengths": company.strengths,
  "/decision": company.decision,
  "/report": company.report,
  "/company-page": company.companyPage,
};

type Simple = (url: URL, ch: CompaniesHouse, now: Date) => Promise<Response>;
/** Routes that take ?numbers= or ?q= */
export const LIST_ROUTES: Record<string, Simple> = {
  "/search": (u, ch) => search(u, ch),
  "/compare": (u, ch, n) => batch.compare(u, ch, n),
  "/bulk": (u, ch, n) => batch.bulk(u, ch, n),
  "/watchlist": (u, ch, n) => batch.bulk(u, ch, n, "Default Watchlist"),
  "/bulk-csv": (u, ch, n) => batch.bulkCsv(u, ch, n, "bulk-screening.csv"),
  "/watchlist-csv": (u, ch, n) => batch.bulkCsv(u, ch, n, "watchlist.csv"),
  "/watchlist-report": (u) => batch.watchlistReport(u),
};

/** Weak ETag from body bytes (T098). Sync FNV-1a — fine for static strings. */
function weakEtag(body: string): string {
  let h = 2166136261;
  for (let i = 0; i < body.length; i++) {
    h ^= body.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `W/"${(h >>> 0).toString(16)}-${body.length.toString(16)}"`;
}

const text = (body: string, type: string, maxAge = 3600) =>
  new Response(body, {
    headers: {
      "Content-Type": type,
      "Cache-Control": `public, max-age=${maxAge}`,
      ETag: weakEtag(body),
    },
  });

type StaticHandler = (env: Env) => Response;

/** Static routes: safe for HEAD, no upstream calls. Env drives public origins after cutover. */
export const STATIC_ROUTES: Record<string, StaticHandler> = {
  "/": () => text(HOME_HTML, "text/html; charset=utf-8", 300),
  "/app.js": () => text(APP_JS, "application/javascript; charset=utf-8", 300),
  "/openapi.json": (env) => text(JSON.stringify(buildOpenApiSpec(env)), "application/json; charset=utf-8"),
  "/openapi": (env) => text(JSON.stringify(buildOpenApiSpec(env)), "application/json; charset=utf-8"),
  "/llms.txt": (env) => text(llmsTxt(env), "text/plain; charset=utf-8"),
  "/robots.txt": (env) => text(robotsTxt(env), "text/plain; charset=utf-8"),
  "/sitemap.xml": (env) => text(sitemapXml(env), "application/xml; charset=utf-8"),
  "/metrics": () => json(metricsSnapshot(), 200, { "Cache-Control": "no-store" }),
  // Longer cache for SEO HTML; API JSON routes keep short/no-store TTLs elsewhere.
  ...Object.fromEntries(
    Object.entries(LANDERS).map(([path, html]) => [path, () => text(html, "text/html; charset=utf-8", 3600)])
  ),
  "/status": () =>
    json(
      {
        ok: true,
        service: "uk-company-intelligence-api",
        api_version: "1",
        payments_enabled: false,
        generated_at: new Date().toISOString(),
      },
      200,
      { "Cache-Control": "no-store" }
    ),
};

function maybeNotModified(request: Request, res: Response): Response {
  const etag = res.headers.get("ETag");
  if (!etag) return res;
  const inm = request.headers.get("If-None-Match");
  if (!inm) return res;
  const matched = inm.split(",").map((s) => s.trim()).includes(etag);
  if (!matched) return res;
  return new Response(null, { status: 304, headers: res.headers });
}

const COMPANY_PATH_RE = /^\/company\/([^/]+)$/;

function notFound(pathname: string): Response {
  if (pathname === "/.well-known/x402" || pathname === "/pricing") {
    return errorJson(
      404,
      "payments_not_available",
      "Payments are not available. This API does not implement x402, wallets, or any payment protocol yet. All documented endpoints are free during beta — do not send payment headers.",
      { docs: "/openapi.json", llms: "/llms.txt", status: "/status" }
    );
  }
  return errorJson(404, "not_found", "No such endpoint. See /openapi.json or /llms.txt for the list of endpoints.", {
    docs: "/openapi.json",
    llms: "/llms.txt",
  });
}

async function route(request: Request, env: Env, ctx?: ExecutionContext): Promise<Response> {
  const url = new URL(request.url);
  const pathname = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : url.pathname;
  const method = request.method.toUpperCase();

  const companyPathMatch = pathname.match(COMPANY_PATH_RE);
  const known =
    pathname in STATIC_ROUTES || pathname in COMPANY_ROUTES || pathname in LIST_ROUTES || !!companyPathMatch;

  if (!known) return notFound(pathname);

  if (method === "OPTIONS") {
    return new Response(null, { status: 204, headers: { ...CORS_HEADERS, Allow: "GET, OPTIONS" } });
  }
  const isStatic = pathname in STATIC_ROUTES;
  if (method === "HEAD" && isStatic) {
    const r = maybeNotModified(request, STATIC_ROUTES[pathname](env));
    return new Response(null, { status: r.status, headers: r.headers });
  }
  if (method !== "GET") {
    return errorJson(405, "method_not_allowed", "Only GET is supported.", {}, { Allow: isStatic ? "GET, HEAD, OPTIONS" : "GET, OPTIONS" });
  }

  // Pathname only — never record query strings (company numbers).
  recordRoute(pathname);

  if (isStatic) return maybeNotModified(request, STATIC_ROUTES[pathname](env));

  const ch = new CompaniesHouse(env, ctx);
  const now = new Date();

  let res: Response;
  try {
    if (pathname in LIST_ROUTES) {
      res = await LIST_ROUTES[pathname](url, ch, now);
    } else {
      const raw = companyPathMatch ? decodeURIComponent(companyPathMatch[1]) : url.searchParams.get("number");
      const number = normaliseCompanyNumber(raw);
      if (!number) {
        res = company.invalidNumber(raw);
      } else {
        const handler = companyPathMatch ? company.companyPage : COMPANY_ROUTES[pathname];
        res = await handler({ url, ch, now, number });
      }
    }
  } finally {
    // Pathname-only upstream budget (T030); never includes company numbers.
    recordUpstreamBudget(pathname, ch.calls, ch.cacheHits);
  }
  return res;
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    let res: Response;
    try {
      res = await route(request, env, ctx);
    } catch (e) {
      if (e instanceof HttpError) res = e.response;
      else {
        console.error("Unhandled error", e instanceof Error ? e.message : "unknown");
        res = errorJson(500, "internal_error", "Unexpected error. Please try again.");
      }
    }
    return withStandardHeaders(res);
  },
};
