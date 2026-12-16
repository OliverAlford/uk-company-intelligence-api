import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { call, getJson, installMockFetch, reset } from "./mock-ch";
import { resetMetricsForTests } from "../src/lib/metrics";
import { resetUpstreamGuardForTests } from "../src/lib/upstream-guard";

beforeAll(() => {
  installMockFetch();
});

beforeEach(() => {
  reset();
  resetMetricsForTests();
  resetUpstreamGuardForTests();
});

describe("privacy-safe /metrics", () => {
  it("counts pathnames only and never stores query strings", async () => {
    await call(`/v1/company/risk?number=00445790`);
    await call(`/v1/company/risk?number=13508008`);
    await call(`/use-cases/agent-tools`);
    const { res, body } = await getJson(`/metrics`);
    expect(res.status).toBe(200);
    expect(body.scope).toBe("per_isolate_memory");
    expect(body.routes["/v1/company/risk"]).toBe(2);
    expect(body.routes["/use-cases/agent-tools"]).toBe(1);
    expect(JSON.stringify(body)).not.toMatch(/00445790|13508008|number=/);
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

  it("exposes coarse latency and last_upstream_error shape", async () => {
    await call(`/v1/company/risk?number=00445790`);
    const { body } = await getJson(`/metrics`);
    expect(body.latency_ms["/v1/company/risk"].count).toBeGreaterThan(0);
    expect(body.latency_ms["/v1/company/risk"].avg_ms).toBeGreaterThanOrEqual(0);
    expect(body).toHaveProperty("last_upstream_error");
    expect(body.isolate_started_at).not.toBe("1970-01-01T00:00:00.000Z");
  });
});

describe("GET /status", () => {
  it("returns liveness JSON with payments disabled", async () => {
    const { res, body } = await getJson(`/status`);
    expect(res.status).toBe(200);
    expect(body.ok).toBe(true);
    expect(body.payments_enabled).toBe(false);
    expect(typeof body.companies_house_key_configured).toBe("boolean");
    expect(body.service).toBe("uk-company-intelligence-api");
    expect(body.commercial).toEqual({
      payments_enabled: false,
      x402_enabled: false,
      accounts_enabled: false,
      subscriptions_enabled: false,
      quotas_enforced: false,
    });
    expect(body.reliability.client_rate_limit).toBe("per_isolate_sliding_window");
    expect(body.reliability.client_rate_limit_limits.default_per_minute).toBe(90);
    expect(body.reliability.client_rate_limit_limits.bulk_per_minute).toBe(20);
    expect(body.reliability.upstream_retry_after).toBe("passed_through");
    expect(body.reliability.hosted_mcp).toContain("stdio");
    expect(body.reliability.webhooks).toBe("not_offered_poll_changes");
    expect(body.reliability.latency_header).toBe("X-UKCI-Latency-Ms");
    expect(body.companies_house.key_configured).toBe(true);
    expect(body.companies_house).toHaveProperty("last_upstream_error");
    expect(typeof body.companies_house.degraded).toBe("boolean");
    expect(typeof body.companies_house.circuit.open).toBe("boolean");
    expect(body.measurement).toEqual({
      wa_beacon_configured: false,
      google_ads_configured: false,
      linkedin_insight_configured: false,
    });
  });
});

