// UK Company Intelligence: Cloudflare Worker entry point.
// Routing, method handling, CORS and security headers live here; data
// routes are in src/routes, the single scoring function in src/lib/assess.ts.

import { CompaniesHouse } from "./lib/companies-house";
import { CORS_HEADERS, errorJson, json, withStandardHeaders } from "./lib/http";
import { HttpError } from "./lib/load";
import { getLastUpstreamError, metricsSnapshot, recordLatency, recordRoute, recordUpstreamBudget } from "./lib/metrics";
import { checkClientRateLimit, RATE_LIMIT_DOCS, withRateLimitHeaders } from "./lib/rate-limit";
import { circuitState, isDegraded } from "./lib/upstream-guard";
import { normaliseCompanyNumber } from "./lib/numbers";
import {
  absoluteSitemap,
  BRAND_APEX,
  BRAND_WWW,
  htmlCspWithOptionalWa,
  marketingTagsJs,
  normalisedGoogleAdsId,
  normalisedLinkedInPartnerId,
  publicOrigin,
  rewriteOriginPlaceholders,
  robotsTxt,
  withOptionalGoogleAdsTags,
  withOptionalWaBeacon,
} from "./lib/site";
import { OPENAPI_SPEC } from "./openapi";
import { APP_JS } from "./pages/app-js";
import { BULK_TOOL_HTML, BULK_TOOL_JS } from "./pages/bulk-tool";
import { FAVICON_SVG } from "./pages/favicon";
import { HOME_HTML } from "./pages/home";
import { LANDERS } from "./pages/landers";
import { LEGAL_PAGES } from "./pages/legal";
import { LLMS_TXT } from "./pages/llms";
import {
  AGENTS_TOOL_HTML,
  CHANGES_TOOL_HTML,
  CHANGES_TOOL_JS,
  COMPARE_TOOL_HTML,
  COMPARE_TOOL_JS,
  REPORT_TOOL_HTML,
  REPORT_TOOL_JS,
  SEARCH_TOOL_HTML,
  SEARCH_TOOL_JS,
  TOOLS_HUB_HTML,
  WATCHLIST_TOOL_HTML,
  WATCHLIST_TOOL_JS,
} from "./pages/tools";
import * as company from "./routes/company";
import * as batch from "./routes/batch";
import { search } from "./routes/search";
import { companyChanges, companyRisk } from "./routes/v1";
import { companyRiskBulk, type BulkFormat } from "./routes/v1-bulk";
import type { Handler } from "./routes/context";

export interface Env {
  CH_API_KEY?: string;
  /** Optional Cloudflare Web Analytics site token (Owner §3 to create/set). */
  CF_WEB_ANALYTICS_TOKEN?: string;
  /** Optional Google Ads conversion ID (`AW-…` or digits). Owner §3 secret. */
  GOOGLE_ADS_ID?: string;
  /** Optional Google Ads conversion label (fires page-load conversion when set). */
  GOOGLE_ADS_CONVERSION_LABEL?: string;
  /** Optional LinkedIn Insight Tag partner ID (digits). Owner §3 secret. */
  LINKEDIN_PARTNER_ID?: string;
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

/** v1 bulk risk — GET + POST; full evidence; max 10. */
export const BULK_RISK_ROUTES: Record<string, BulkFormat | undefined> = {
  "/v1/company/risk/bulk": undefined,
  "/v1/company/risk/bulk.csv": "csv",
  "/v1/company/risk/bulk.xlsx": "xlsx",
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

function openapiFor(origin: string): unknown {
  const spec = JSON.parse(JSON.stringify(OPENAPI_SPEC)) as {
    servers: { url: string; description: string }[];
    info: { contact?: { url?: string } };
  };
  const api = "https://api.ukcompanyintelligence.com";
  const apex = "https://ukcompanyintelligence.com";
  // Always advertise the API host first for agents; include this host + website when different.
  const servers: { url: string; description: string }[] = [
    { url: api, description: "Production API (preferred for agents/MCP)" },
  ];
  if (origin !== api) servers.push({ url: origin, description: "This host" });
  if (origin !== apex) servers.push({ url: apex, description: "Brand website" });
  spec.servers = servers;
  if (spec.info?.contact) spec.info.contact.url = `${apex}/`;
  return spec;
}


function htmlPage(body: string, env: Env, maxAge = 3600): Response {
  const withAds = withOptionalGoogleAdsTags(body, env);
  return text(withOptionalWaBeacon(withAds, env.CF_WEB_ANALYTICS_TOKEN), "text/html; charset=utf-8", maxAge);
}

/** Static routes that do not need request host (app.js / favicon / ops / tools). */
const STATIC_FIXED: Record<string, () => Response> = {
  "/app.js": () => text(APP_JS, "application/javascript; charset=utf-8", 300),
  "/company-print.js": () =>
    text('document.getElementById("print")?.addEventListener("click",function(){window.print()});\n', "application/javascript; charset=utf-8", 300),
  "/tools/bulk-screen.js": () => text(BULK_TOOL_JS, "application/javascript; charset=utf-8", 300),
  "/tools/changes.js": () => text(CHANGES_TOOL_JS, "application/javascript; charset=utf-8", 300),
  "/tools/compare.js": () => text(COMPARE_TOOL_JS, "application/javascript; charset=utf-8", 300),
  "/tools/watchlist.js": () => text(WATCHLIST_TOOL_JS, "application/javascript; charset=utf-8", 300),
  "/tools/report.js": () => text(REPORT_TOOL_JS, "application/javascript; charset=utf-8", 300),
  "/tools/search.js": () => text(SEARCH_TOOL_JS, "application/javascript; charset=utf-8", 300),
  "/favicon.svg": () => text(FAVICON_SVG, "image/svg+xml; charset=utf-8", 86400),
  // Browsers still request /favicon.ico by default — same SVG payload is fine.
  "/favicon.ico": () => text(FAVICON_SVG, "image/svg+xml; charset=utf-8", 86400),
  "/metrics": () => json(metricsSnapshot(), 200, { "Cache-Control": "no-store" }),
};

/** Product tools (noindex; not SEO landers; not in sitemap). */
const TOOL_HTML: Record<string, string> = {
  "/tools": TOOLS_HUB_HTML,
  "/tools/bulk-screen": BULK_TOOL_HTML,
  "/tools/changes": CHANGES_TOOL_HTML,
  "/tools/compare": COMPARE_TOOL_HTML,
  "/tools/watchlist": WATCHLIST_TOOL_HTML,
  "/tools/report": REPORT_TOOL_HTML,
  "/tools/search": SEARCH_TOOL_HTML,
  "/tools/agents": AGENTS_TOOL_HTML,
};

const LANDER_PATHS = new Set(Object.keys(LANDERS));
const LEGAL_PATHS = new Set(Object.keys(LEGAL_PAGES));

function isStaticPath(pathname: string): boolean {
  return (
    pathname in STATIC_FIXED ||
    pathname in TOOL_HTML ||
    pathname === "/" ||
    pathname === "/openapi.json" ||
    pathname === "/openapi" ||
    pathname === "/llms.txt" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname === "/status" ||
    pathname === "/marketing-tags.js" ||
    LANDER_PATHS.has(pathname) ||
    LEGAL_PATHS.has(pathname)
  );
}

function waTokenConfigured(token: string | undefined): boolean {
  const t = typeof token === "string" ? token.trim() : "";
  return Boolean(t && /^[a-zA-Z0-9_-]+$/.test(t));
}

/** Liveness + honest commercial prep flags (nothing activated). */
function statusPayload(env?: Env) {
  return {
    ok: true,
    service: "uk-company-intelligence-api",
    api_version: "1",
    payments_enabled: false,
    companies_house_key_configured: Boolean(env?.CH_API_KEY && env.CH_API_KEY.length > 0),
    commercial: {
      payments_enabled: false,
      x402_enabled: false,
      accounts_enabled: false,
      subscriptions_enabled: false,
      quotas_enforced: false,
    },
    reliability: {
      client_rate_limit: "per_isolate_sliding_window",
      client_rate_limit_limits: {
        window_seconds: RATE_LIMIT_DOCS.window_seconds,
        default_per_minute: RATE_LIMIT_DOCS.default_per_minute,
        bulk_per_minute: RATE_LIMIT_DOCS.bulk_per_minute,
        scope: RATE_LIMIT_DOCS.scope,
        error_code: RATE_LIMIT_DOCS.error_code,
      },
      client_rate_limit_note:
        "Abuse protection only (not billing quotas). Limits are per Cloudflare isolate — not global. Upstream CH 429 passes Retry-After through. Honour Retry-After / X-RateLimit-* headers.",
      upstream_retry_after: "passed_through",
      monitoring: "poll_/v1/company/changes_no_webhooks",
      monitoring_alerts: "github_actions_production_probes_workflow",
      hosted_mcp: "stdio_scaffold_plus_glama_listing_only",
      hosted_mcp_note:
        "stdio MCP + Glama listing only. Hosted SSE/streamable-HTTP deferred — see engineering/HOSTED_MCP_FEASIBILITY.md.",
      webhooks: "not_offered_poll_changes",
      webhooks_note: "Poll /v1/company/changes with If-None-Match. See engineering/WEBHOOK_FEASIBILITY.md.",
      latency_header: "X-UKCI-Latency-Ms",
    },
    companies_house: {
      key_configured: Boolean(env?.CH_API_KEY && env.CH_API_KEY.length > 0),
      last_upstream_error: getLastUpstreamError(),
      circuit: circuitState(),
      degraded: isDegraded(getLastUpstreamError()),
      note: "last_upstream_error and circuit are per-isolate memory only (no company numbers). Scheduled GitHub Actions probes alert on tip failures. degraded=true when breaker open or recent upstream error.",
    },
    measurement: {
      wa_beacon_configured: env ? waTokenConfigured(env.CF_WEB_ANALYTICS_TOKEN) : false,
      google_ads_configured: env ? Boolean(normalisedGoogleAdsId(env.GOOGLE_ADS_ID)) : false,
      linkedin_insight_configured: env ? Boolean(normalisedLinkedInPartnerId(env.LINKEDIN_PARTNER_ID)) : false,
    },
    generated_at: new Date().toISOString(),
  };
}

function staticResponse(pathname: string, request: Request, env: Env): Response {
  if (pathname in STATIC_FIXED) return STATIC_FIXED[pathname]();

  const origin = publicOrigin(request);

  if (pathname === "/status") {
    return json(statusPayload(env), 200, { "Cache-Control": "no-store" });
  }

  if (pathname === "/marketing-tags.js") {
    const js = marketingTagsJs(env);
    if (!js) return text("// marketing tags unset\n", "application/javascript; charset=utf-8", 60);
    return text(js, "application/javascript; charset=utf-8", 300);
  }

  if (pathname === "/openapi.json" || pathname === "/openapi") {
    return text(JSON.stringify(openapiFor(origin)), "application/json; charset=utf-8");
  }
  if (pathname === "/llms.txt") {
    // Keep API host stable for agents even when served from the brand apex.
    return text(LLMS_TXT, "text/plain; charset=utf-8");
  }
  if (pathname === "/robots.txt") {
    return text(robotsTxt(origin), "text/plain; charset=utf-8");
  }
  if (pathname === "/sitemap.xml") {
    return text(
      absoluteSitemap(origin, [...Object.keys(LANDERS), ...Object.keys(LEGAL_PAGES)].sort()),
      "application/xml; charset=utf-8"
    );
  }
  if (pathname === "/") {
    return htmlPage(rewriteOriginPlaceholders(HOME_HTML, origin), env, 300);
  }
  if (pathname in TOOL_HTML) {
    return htmlPage(rewriteOriginPlaceholders(TOOL_HTML[pathname], origin), env, 300);
  }
  if (LANDER_PATHS.has(pathname)) {
    return htmlPage(LANDERS[pathname], env, 3600);
  }
  if (LEGAL_PATHS.has(pathname)) {
    return htmlPage(LEGAL_PAGES[pathname], env, 3600);
  }
  return errorJson(404, "not_found", "No such endpoint.");
}

/** Exported for OpenAPI↔router drift tests (path inventory). */
export const STATIC_ROUTES: Record<string, () => Response> = {
  "/": () => text(HOME_HTML, "text/html; charset=utf-8", 300),
  "/app.js": STATIC_FIXED["/app.js"],
  // Favicons are served via STATIC_FIXED only (not OpenAPI inventory).
  "/openapi.json": () => text(JSON.stringify(OPENAPI_SPEC), "application/json; charset=utf-8"),
  "/openapi": () => text(JSON.stringify(OPENAPI_SPEC), "application/json; charset=utf-8"),
  "/llms.txt": () => text(LLMS_TXT, "text/plain; charset=utf-8"),
  "/robots.txt": () => text("User-agent: *\nAllow: /\nSitemap: /sitemap.xml\n", "text/plain; charset=utf-8"),
  // Inventory only — live handler uses host-aware absoluteSitemap() in staticResponse.
  "/sitemap.xml": () =>
    text(
      absoluteSitemap(
        publicOrigin(new Request("https://api.ukcompanyintelligence.com/")),
        [...Object.keys(LANDERS), ...Object.keys(LEGAL_PAGES)].sort()
      ),
      "application/xml; charset=utf-8"
    ),
  "/metrics": STATIC_FIXED["/metrics"],
  ...Object.fromEntries(
    Object.entries(LANDERS).map(([path, html]) => [path, () => text(html, "text/html; charset=utf-8", 3600)])
  ),
  ...Object.fromEntries(
    Object.entries(LEGAL_PAGES).map(([path, html]) => [path, () => text(html, "text/html; charset=utf-8", 3600)])
  ),
  "/status": () => json(statusPayload(), 200, { "Cache-Control": "no-store" }),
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

function maybeWwwRedirect(request: Request): Response | null {
  let url: URL;
  try {
    url = new URL(request.url);
  } catch {
    return null;
  }
  if (url.hostname.toLowerCase() !== BRAND_WWW) return null;
  url.hostname = BRAND_APEX;
  return Response.redirect(url.toString(), 301);
}

async function route(request: Request, env: Env, ctx?: ExecutionContext): Promise<Response> {
  const www = maybeWwwRedirect(request);
  if (www) return www;

  const url = new URL(request.url);
  const pathname = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : url.pathname;
  const method = request.method.toUpperCase();

  const companyPathMatch = pathname.match(COMPANY_PATH_RE);
  const isBulkRisk = pathname in BULK_RISK_ROUTES;
  const known =
    isStaticPath(pathname) ||
    pathname in COMPANY_ROUTES ||
    pathname in LIST_ROUTES ||
    isBulkRisk ||
    !!companyPathMatch;

  if (!known) return notFound(pathname);

  const allowBulkPost = isBulkRisk;
  if (method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: { ...CORS_HEADERS, Allow: allowBulkPost ? "GET, POST, OPTIONS" : "GET, OPTIONS" },
    });
  }
  const isStatic = isStaticPath(pathname);
  if (method === "HEAD" && isStatic) {
    const r = maybeNotModified(request, staticResponse(pathname, request, env));
    return new Response(null, { status: r.status, headers: r.headers });
  }
  if (method !== "GET" && !(method === "POST" && allowBulkPost)) {
    return errorJson(
      405,
      "method_not_allowed",
      allowBulkPost ? "Only GET and POST are supported." : "Only GET is supported.",
      {},
      { Allow: isStatic ? "GET, HEAD, OPTIONS" : allowBulkPost ? "GET, POST, OPTIONS" : "GET, OPTIONS" }
    );
  }

  // Pathname only — never record query strings (company numbers).
  recordRoute(pathname);

  if (isStatic) return maybeNotModified(request, staticResponse(pathname, request, env));

  const ch = new CompaniesHouse(env, ctx);
  const now = new Date();

  let res: Response;
  try {
    if (isBulkRisk) {
      res = await companyRiskBulk(request, url, ch, now, BULK_RISK_ROUTES[pathname]);
    } else if (pathname in LIST_ROUTES) {
      res = await LIST_ROUTES[pathname](url, ch, now);
    } else {
      const raw = companyPathMatch ? decodeURIComponent(companyPathMatch[1]) : url.searchParams.get("number");
      const number = normaliseCompanyNumber(raw);
      if (!number) {
        res = company.invalidNumber(raw);
      } else {
        const handler = companyPathMatch ? company.companyPage : COMPANY_ROUTES[pathname];
        res = await handler({ url, ch, now, number, request });
      }
    }
  } finally {
    // Pathname-only upstream budget (T030); never includes company numbers.
    recordUpstreamBudget(pathname, ch.calls, ch.cacheHits, ch.budgetExceeded);
  }
  return res;
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const started = Date.now();
    let pathname = "/";
    try {
      pathname = new URL(request.url).pathname;
      if (pathname.length > 1) pathname = pathname.replace(/\/+$/, "") || "/";
    } catch {
      pathname = "/";
    }

    const rate = await checkClientRateLimit(request, pathname);
    if (rate && !rate.ok) {
      const ct = rate.response.headers.get("Content-Type") || "";
      const htmlCsp = ct.includes("text/html") ? htmlCspWithOptionalWa(env) : undefined;
      const ms = Date.now() - started;
      recordLatency(pathname, ms);
      const blocked = withLatencyHeader(rate.response, ms);
      return withStandardHeaders(blocked, { htmlCsp });
    }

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
    res = withRateLimitHeaders(res, rate);
    const ms = Date.now() - started;
    recordLatency(pathname, ms);
    res = withLatencyHeader(res, ms);
    const ct = res.headers.get("Content-Type") || "";
    const htmlCsp = ct.includes("text/html") ? htmlCspWithOptionalWa(env) : undefined;
    return withStandardHeaders(res, { htmlCsp });
  },
};

function withLatencyHeader(res: Response, ms: number): Response {
  const headers = new Headers(res.headers);
  headers.set("X-UKCI-Latency-Ms", String(Math.max(0, Math.min(Math.round(ms), 120_000))));
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}
