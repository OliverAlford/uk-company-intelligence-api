import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { call, getJson, installMockFetch, reset, upstream } from "./mock-ch";
import { OPENAPI_SPEC } from "../src/openapi";
import { BULK_RISK_ROUTES, COMPANY_ROUTES, LIST_ROUTES, STATIC_ROUTES } from "../src/index";
import { APP_JS } from "../src/pages/app-js";
import { resetUpstreamGuardForTests } from "../src/lib/upstream-guard";
import { resetMetricsForTests } from "../src/lib/metrics";

beforeAll(() => {
  installMockFetch();
});

beforeEach(() => {
  reset();
  resetMetricsForTests();
  resetUpstreamGuardForTests();
});

describe("input validation and path injection", () => {
  it("invalid number is 400 and makes no upstream call", async () => {
    for (const n of ["abc", "123456789", "00445790/officers", "../search/companies?q=a", "%20", "SC12345!"]) {
      reset();
      const res = await call(`/summary?number=${encodeURIComponent(n)}`);
      expect(res.status).toBe(400);
      expect(upstream.paths).toEqual([]);
    }
  });
  it("raw (unencoded) injection attempt does not reach a different CH path", async () => {
    const res = await call(`/summary?number=00445790/officers`);
    expect(res.status).toBe(400);
    expect(upstream.paths).toEqual([]);
  });
  it("missing number is 400, not a 200 index", async () => {
    const { res, body } = await getJson(`/health`);
    expect(res.status).toBe(400);
    expect(body.code).toBe("missing_company_number");
  });
  it("short numeric numbers are zero-padded", async () => {
    const { res, body } = await getJson(`/summary?number=445790`);
    expect(res.status).toBe(200);
    expect(body.company_number).toBe("00445790");
  });
  it("batch routes report invalid numbers instead of dropping them", async () => {
    const { body } = await getJson(`/bulk?numbers=00445790,zzz,99999999`);
    expect(body.invalid).toEqual(["zzz"]);
    expect(body.not_found).toEqual(["99999999"]);
    expect(upstream.paths.every((p) => /^\/company\/[A-Z0-9]{8}(\/insolvency)?$/.test(p))).toBe(true);
  });
  it("batch size is capped at 20 unique numbers", async () => {
    const nums = Array.from({ length: 21 }, (_, i) => String(10000000 + i)).join(",");
    const { res, body } = await getJson(`/bulk?numbers=${nums}`);
    expect(res.status).toBe(400);
    expect(body.code).toBe("too_many_numbers");
    expect(upstream.paths).toEqual([]);
  });
  it("unknown company is 404", async () => {
    const { res, body } = await getJson(`/health?number=99999999`);
    expect(res.status).toBe(404);
    expect(body.code).toBe("not_found");
  });
});

describe("upstream failures are errors, not empty data", () => {
  it("CH 429 on the profile returns 429 with Retry-After", async () => {
    reset("rate_limited");
    const res = await call(`/health?number=00445790`);
    expect(res.status).toBe(429);
    expect(res.headers.get("Retry-After")).toBe("90");
  });
  it("CH 429 on filing history is not reported as an empty filing list", async () => {
    reset("filings_rate_limited");
    const f = await call(`/filings?number=00445790`);
    expect(f.status).toBe(429);
    reset("filings_rate_limited");
    const r = await call(`/report?number=00445790`);
    expect(r.status).toBe(429);
    reset("filings_rate_limited");
    const v = await call(`/v1/company/risk?number=00445790`);
    expect(v.status).toBe(429);
  });
  it("CH 5xx on filings: /filings is 502, risk verdict marks filings not checked", async () => {
    reset("filings_error");
    const f = await call(`/filings?number=00445790`);
    expect(f.status).toBe(502);
    reset("filings_error");
    const { res, body } = await getJson(`/v1/company/risk?number=00445790`);
    expect(res.status).toBe(200);
    expect(body.coverage.not_checked.map((x: any) => x.check)).toContain("filing_history");
    expect(body.verdict.action).not.toBe("standard_checks");
  });
  it("CH 5xx on the profile is 502", async () => {
    reset("server_error");
    expect((await call(`/summary?number=00445790`)).status).toBe(502);
  });
  it("CH 401 does not leak 'API key' wording", async () => {
    reset("auth_error");
    const res = await call(`/summary?number=00445790`);
    const text = await res.text();
    expect(res.status).toBe(502);
    expect(text.toLowerCase()).not.toContain("api key");
    expect(text).not.toContain("test-key-not-real");
  });
  it("CH timeout is 504 and every CH fetch carries a timeout signal", async () => {
    reset("timeout");
    const { res, body } = await getJson(`/v1/company/risk?number=00445790`);
    expect(res.status).toBe(504);
    expect(body.code).toBe("upstream_timeout");
    expect(upstream.signals).toBeGreaterThan(0);
    expect(upstream.signals).toBe(upstream.paths.length);
  });
  it("CH 429 on search returns 429", async () => {
    reset("rate_limited");
    expect((await call(`/search?q=tesco`)).status).toBe(429);
  });
});

describe("HTTP hygiene", () => {
  it("unknown paths are 404 JSON", async () => {
    for (const p of ["/foo", "/v1/summary", "/docs", "/v1"]) {
      const { res, body } = await getJson(p);
      expect(res.status).toBe(404);
      expect(body.code).toBe("not_found");
    }
  });
  it("/.well-known/x402 and /pricing are honest payments_not_available 404s", async () => {
    for (const p of ["/.well-known/x402", "/pricing"]) {
      const { res, body } = await getJson(p);
      expect(res.status).toBe(404);
      expect(body.code).toBe("payments_not_available");
      expect(body.error).toMatch(/not implement x402|payment protocol/i);
      expect(body.error).toMatch(/free during beta/i);
      expect(body.endpoints).toBeUndefined();
      expect(body.docs).toBe("/openapi.json");
    }
  });
  it("OPTIONS is a CORS preflight and does not call upstream", async () => {
    const res = await call(`/health?number=00445790`, { method: "OPTIONS" });
    expect(res.status).toBe(204);
    expect(res.headers.get("Access-Control-Allow-Origin")).toBe("*");
    expect(upstream.paths).toEqual([]);
  });
  it("POST, PUT, DELETE and HEAD on data routes do not call upstream", async () => {
    for (const method of ["POST", "PUT", "DELETE", "HEAD", "PATCH"]) {
      reset();
      const res = await call(`/health?number=00445790`, { method });
      expect(res.status).toBe(405);
      expect(upstream.paths).toEqual([]);
    }
  });
  it("HEAD works on static pages", async () => {
    const res = await call(`/`, { method: "HEAD" });
    expect(res.status).toBe(200);
  });
  it("data routes send CORS and security headers", async () => {
    const res = await call(`/summary?number=00445790`);
    expect(res.headers.get("Access-Control-Allow-Origin")).toBe("*");
    expect(res.headers.get("X-Content-Type-Options")).toBe("nosniff");
    expect(res.headers.get("Content-Security-Policy")).toContain("default-src 'none'");
    expect(res.headers.get("X-UKCI-Client-RateLimit")).toBe("enforced");
    const html = await call(`/`);
    expect(html.headers.get("Content-Security-Policy")).toContain("script-src 'self'");
    expect(html.headers.get("X-Frame-Options")).toBe("DENY");
    expect(html.headers.get("X-UKCI-Client-RateLimit")).toBe("not_applied");
  });
  it("/llms.txt is a real text document", async () => {
    const res = await call(`/llms.txt`);
    expect(res.headers.get("Content-Type")).toContain("text/plain");
    const t = await res.text();
    expect(t).toContain("/v1/company/risk");
    expect(t).toMatch(/No payment protocol/);
  });
  it("static pages support ETag / If-None-Match 304", async () => {
    const first = await call(`/llms.txt`);
    const etag = first.headers.get("ETag");
    expect(etag).toMatch(/^W\/"/);
    const again = await call(`/llms.txt`, { headers: { "If-None-Match": etag! } });
    expect(again.status).toBe(304);
    expect(await again.text()).toBe("");
  });
});

describe("OpenAPI matches the router", () => {
  it("/openapi.json parses and is 3.1", async () => {
    const { res, body } = await getJson(`/openapi.json`);
    expect(res.status).toBe(200);
    expect(body.openapi).toBe("3.1.0");
  });
  it("every public route is documented and every documented path exists", async () => {
    const documented = new Set(Object.keys(OPENAPI_SPEC.paths));
    const routed = new Set([
      ...Object.keys(COMPANY_ROUTES),
      ...Object.keys(LIST_ROUTES),
      ...Object.keys(BULK_RISK_ROUTES),
      ...Object.keys(STATIC_ROUTES).filter((p) => !["/app.js", "/openapi", "/robots.txt"].includes(p)),
      "/company/{number}",
    ]);
    expect([...routed].filter((p) => !documented.has(p))).toEqual([]);
    expect([...documented].filter((p) => !routed.has(p))).toEqual([]);
    for (const p of [
      "/psc",
      "/timeline",
      "/redflags",
      "/strengths",
      "/decision",
      "/bulk-csv",
      "/watchlist-csv",
      "/watchlist-report",
      "/company-page",
      "/v1/company/risk/bulk",
      "/v1/company/risk/bulk.csv",
      "/v1/company/risk/bulk.xlsx",
      "/v1/company/risk",
      "/v1/company/changes",
      "/sitemap.xml",
      "/metrics",
      "/use-cases/aml-kyb-checks",
      "/compare/companies-house-vs-ukci",
    ]) {
      expect(documented.has(p)).toBe(true);
    }
    expect(OPENAPI_SPEC.info.version).toBe("1.2.0");
  });
});

describe("HTML never executes company data", () => {
  it("company page escapes a hostile company name", async () => {
    const html = await (await call(`/company/11111111`)).text();
    expect(html).not.toContain('<img src=x onerror="alert(1)">');
    expect(html).toContain("&lt;img src=x onerror=&quot;alert(1)&quot;&gt;EVIL &amp; CO");
  });
  it("home page script renders API data with textContent only", async () => {
    expect(APP_JS).not.toMatch(/innerHTML|outerHTML|insertAdjacentHTML|document\.write|eval\(/);
    const html = await (await call(`/`)).text();
    expect(html).toContain('<script src="/app.js" defer></script>');
    expect(html).not.toMatch(/<script>(?!<\/script>)/); // no inline script
  });
  it("demo verdict links convert to changes, OpenAPI, monitor, agent guide", () => {
    expect(APP_JS).toContain("/v1/company/changes");
    expect(APP_JS).toContain("/openapi.json");
    expect(APP_JS).toContain("/use-cases/uk-company-monitoring-api");
    expect(APP_JS).toContain("/guides/ai-agent-uk-company-check");
    expect(APP_JS).toContain("/guides/free-uk-company-api");
    expect(APP_JS).toContain("Agent guide");
    expect(APP_JS).toContain("Monitor next");
    expect(APP_JS).toContain('getElementById("demo-result")');
    expect(APP_JS).toContain("/tools/agents");
    expect(APP_JS).toContain("/tools/changes");
    expect(APP_JS).toContain("data-explain");
    expect(APP_JS).toContain("explainWhy");
    expect(APP_JS).toContain("explainEvidence");
    expect(APP_JS).toContain(".examples .ex");
  });


  it("homepage has one #verdict target and absolute canonical", async () => {
    const html = await (await call(`/`)).text();
    expect(html).toContain('rel="canonical" href="https://ukcompanyintelligence.com/"');
    expect(html).toContain('id="verdict"');
    expect(html).toContain('id="demo-result"');
    expect(html.match(/id="verdict"/g)?.length).toBe(1);
  });

  it("serves favicon without 404", async () => {
    const svg = await call(`/favicon.svg`);
    expect(svg.status).toBe(200);
    expect(svg.headers.get("Content-Type")).toContain("image/svg+xml");
    const ico = await call(`/favicon.ico`);
    expect(ico.status).toBe(200);
  });
  it("CSV neutralises formula injection", async () => {
    const res = await call(`/bulk-csv?numbers=11111111`);
    const csv = await res.text();
    expect(csv.split("\n")[1].startsWith('"<img')).toBe(true);
  });
});
