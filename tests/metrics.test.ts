import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { call, getJson, installMockFetch, reset } from "./mock-ch";
import {
  classifyReferrerHost,
  normaliseUtmSource,
  resetMetricsForTests,
} from "../src/lib/metrics";
import { webAnalyticsSnippet, withWebAnalytics } from "../src/lib/analytics";

beforeAll(() => {
  installMockFetch();
});

beforeEach(() => {
  reset();
  resetMetricsForTests();
});

describe("privacy-safe /metrics", () => {
  it("counts pathnames only and never stores query strings", async () => {
    await call(`/v1/company/risk?number=00445790`);
    await call(`/v1/company/risk?number=13508008`);
    await call(`/use-cases/agent-tools`);
    const { res, body } = await getJson(`/metrics`);
    expect(res.status).toBe(200);
    expect(body.scope).toBe("per_isolate_memory");
    expect(body.api_version).toBe("2");
    expect(body.routes["/v1/company/risk"]).toBe(2);
    expect(body.routes["/use-cases/agent-tools"]).toBe(1);
    expect(body.popular_pages["/use-cases/agent-tools"]).toBe(1);
    expect(body.conversions["/v1/company/risk:ok"]).toBe(2);
    expect(JSON.stringify(body)).not.toMatch(/00445790|13508008|number=/);
  });

  it("records allowlisted UTMs and classified referrers without full URLs", async () => {
    await call(`/?utm_source=devto&utm_campaign=wave1_beta`, {
      headers: { Referer: "https://www.google.com/search?q=uk+company+risk+api" },
    });
    await call(`/guides/companies-house-risk-api?utm_source=evil_drop_table`, {
      headers: { Referer: "https://news.ycombinator.com/item?id=1" },
    });
    const { body } = await getJson(`/metrics`);
    expect(body.utm_sources.devto).toBe(1);
    expect(body.utm_sources.other).toBe(1);
    expect(body.referrers["search:google.com"]).toBe(1);
    expect(body.referrers["social:news.ycombinator.com"]).toBe(1);
    expect(JSON.stringify(body)).not.toMatch(/search\?q=|item\?id=/);
  });

  it("is documented and HEAD-safe as a static route", async () => {
    const head = await call(`/metrics`, { method: "HEAD" });
    expect(head.status).toBe(200);
  });

  it("includes a privacy disclaimer and never stores client IPs", async () => {
    const { body } = await getJson(`/metrics`);
    expect(body.disclaimer).toMatch(/No query strings, company numbers, or client IPs/i);
    expect(body.disclaimer).toMatch(/Not a billing meter/i);
    expect(JSON.stringify(body)).not.toMatch(/client_ip|user.agent|cf-connecting/i);
  });

  it("aggregates pathname-only upstream call budget", async () => {
    await call(`/v1/company/risk?number=00445790`);
    const { body } = await getJson(`/metrics`);
    expect(body.upstream.subrequest_budget_per_request).toBe(45);
    expect(body.upstream.total_calls).toBeGreaterThan(0);
    expect(body.upstream.calls_by_route["/v1/company/risk"]).toBeGreaterThan(0);
    expect(JSON.stringify(body.upstream)).not.toMatch(/00445790|number=/);
  });
});

describe("GET /status", () => {
  it("returns liveness JSON with payments disabled", async () => {
    const { res, body } = await getJson(`/status`);
    expect(res.status).toBe(200);
    expect(body.ok).toBe(true);
    expect(body.payments_enabled).toBe(false);
    expect(body.service).toBe("uk-company-intelligence-api");
  });
});

describe("referrer / UTM helpers", () => {
  it("classifies search, social, direct, and referral hosts", () => {
    expect(classifyReferrerHost(null)).toBe("direct");
    expect(classifyReferrerHost("www.google.co.uk")).toBe("search:google.co.uk");
    expect(classifyReferrerHost("linkedin.com")).toBe("social:linkedin.com");
    expect(classifyReferrerHost("docs.example.com")).toBe("referral:docs.example.com");
  });

  it("allowlists UTM sources", () => {
    expect(normaliseUtmSource("HN")).toBe("hn");
    expect(normaliseUtmSource("not-a-source!")).toBe("other");
    expect(normaliseUtmSource(null)).toBeNull();
  });
});

describe("Cloudflare Web Analytics beacon", () => {
  it("injects beacon only for valid tokens", () => {
    expect(webAnalyticsSnippet(undefined)).toBe("");
    expect(webAnalyticsSnippet("short")).toBe("");
    const html = withWebAnalytics("<html><body>hi</body></html>", "tok_test_token_abcdef");
    expect(html).toContain("static.cloudflareinsights.com/beacon.min.js");
    expect(html).toContain("tok_test_token_abcdef");
  });

  it("does not inject beacon on HTML responses without a token", async () => {
    const res = await call(`/`);
    const html = await res.text();
    expect(html).not.toContain("cloudflareinsights.com");
  });
});
