// UK Company Intelligence: Cloudflare Worker entry point.
// Routing, method handling, CORS and security headers live here; data
// routes are in src/routes, the single scoring function in src/lib/assess.ts.

import { CompaniesHouse } from "./lib/companies-house";
import { HTML_CSP_WITH_WEB_ANALYTICS, withWebAnalytics } from "./lib/analytics";
import { CORS_HEADERS, errorJson, json, withStandardHeaders } from "./lib/http";
import { HttpError } from "./lib/load";
import {
  metricsSnapshot,
  recordConversion,
  recordRoute,
  recordTraffic,
  recordUpstreamBudget,
} from "./lib/metrics";
import { normaliseCompanyNumber } from "./lib/numbers";
import { OPENAPI_SPEC } from "./openapi";
import { APP_JS } from "./pages/app-js";
import { HOME_HTML } from "./pages/home";
import { LANDERS, SITEMAP_XML } from "./pages/landers";
import { LLMS_TXT } from "./pages/llms";
import * as company from "./routes/company";
import * as batch from "./routes/batch";
import { search } from "./routes/search";
import { companyChanges, companyRisk } from "./routes/v1";
import type { Handler } from "./routes/context";

export interface Env {
  CH_API_KEY?: string;
  /** Cloudflare Web Analytics site token (Owner creates in CF dashboard). Optional. */
  CF_WEB_ANALYTICS_TOKEN?: string;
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

function htmlPage(body: string, env: Env, maxAge = 600): Response {
  const html = withWebAnalytics(body, env.CF_WEB_ANALYTICS_TOKEN);
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": `public, max-age=${maxAge}`,
      ETag: weakEtag(html),
    },
  });
}

const text = (body: string, type: string, maxAge = 3600) =>
  new Response(body, {
    headers: {
      "Content-Type": type,
      "Cache-Control": `public, max-age=${maxAge}`,
      ETag: weakEtag(body),
    },
  });

function buildStaticRoutes(env: Env): Record<string, () => Response> {
  return {
    "/": () => htmlPage(HOME_HTML, env, 300),
    "/app.js": () => text(APP_JS, "application/javascript; charset=utf-8", 300),
    "/openapi.json": () => text(JSON.stringify(OPENAPI_SPEC), "application/json; charset=utf-8"),
    "/openapi": () => text(JSON.stringify(OPENAPI_SPEC), "application/json; charset=utf-8"),
    "/llms.txt": () => text(LLMS_TXT, "text/plain; charset=utf-8"),
    "/robots.txt": () => text("User-agent: *\nAllow: /\nSitemap: /sitemap.xml\n", "text/plain; charset=utf-8"),
    "/sitemap.xml": () => text(SITEMAP_XML, "application/xml; charset=utf-8"),
    "/metrics": () => json(metricsSnapshot(), 200, { "Cache-Control": "no-store" }),
    // Longer cache for SEO HTML; API JSON routes keep short/no-store TTLs elsewhere.
    ...Object.fromEntries(
      Object.entries(LANDERS).map(([path, html]) => [path, () => htmlPage(html, env, 3600)])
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
}

/** Static routes for tests (no analytics token). */
export const STATIC_ROUTES: Record<string, () => Response> = buildStaticRoutes({});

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
  const staticRoutes = buildStaticRoutes(env);

  const companyPathMatch = pathname.match(COMPANY_PATH_RE);
  const known =
    pathname in staticRoutes || pathname in COMPANY_ROUTES || pathname in LIST_ROUTES || !!companyPathMatch;

  if (!known) return notFound(pathname);

  if (method === "OPTIONS") {
    return new Response(null, { status: 204, headers: { ...CORS_HEADERS, Allow: "GET, OPTIONS" } });
  }
  const isStatic = pathname in staticRoutes;
  if (method === "HEAD" && isStatic) {
    const r = maybeNotModified(request, staticRoutes[pathname]());
    return new Response(null, { status: r.status, headers: r.headers });
  }
  if (method !== "GET") {
    return errorJson(405, "method_not_allowed", "Only GET is supported.", {}, { Allow: isStatic ? "GET, HEAD, OPTIONS" : "GET, OPTIONS" });
  }

  // Pathname + privacy-safe traffic signals — never record company numbers.
  recordRoute(pathname);
  recordTraffic(request, url);

  if (isStatic) return maybeNotModified(request, staticRoutes[pathname]());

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
      recordConversion(pathname, res.status);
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
    const htmlCsp = env.CF_WEB_ANALYTICS_TOKEN ? HTML_CSP_WITH_WEB_ANALYTICS : undefined;
    return withStandardHeaders(res, { htmlCsp });
  },
};
