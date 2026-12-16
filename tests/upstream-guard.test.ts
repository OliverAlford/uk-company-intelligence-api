import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { recordUpstreamError, resetMetricsForTests } from "../src/lib/metrics";
import {
  circuitState,
  isDegraded,
  noteUpstreamFailure,
  resetUpstreamGuardForTests,
} from "../src/lib/upstream-guard";
import { getJson, installMockFetch, reset } from "./mock-ch";

beforeAll(() => installMockFetch());
beforeEach(() => {
  reset();
  resetMetricsForTests();
  resetUpstreamGuardForTests();
});

describe("upstream circuit breaker", () => {
  it("opens after repeated failures and surfaces degraded on /status", () => {
    const t0 = Date.now();
    for (let i = 0; i < 5; i++) noteUpstreamFailure("timeout", t0 + i);
    const circ = circuitState(t0 + 10);
    expect(circ.open).toBe(true);
    expect(circ.retry_after_seconds).toBeGreaterThan(0);
    expect(isDegraded({ kind: "timeout", at: new Date(t0).toISOString() }, t0 + 10)).toBe(true);
  });

  it("fail-fast when open returns 503 with Retry-After", async () => {
    for (let i = 0; i < 5; i++) recordUpstreamError("upstream_error");
    expect(circuitState().open).toBe(true);
    const { res, body } = await getJson(`/v1/company/risk?number=00445790`);
    expect(res.status).toBe(503);
    expect(body.code).toBe("upstream_unavailable");
    expect(body.circuit_open).toBe(true);
    expect(res.headers.get("Retry-After")).toBeTruthy();
  });

  it("rate_limited does not open the circuit", () => {
    for (let i = 0; i < 8; i++) recordUpstreamError("rate_limited");
    expect(circuitState().open).toBe(false);
  });

  it("status exposes circuit + degraded", async () => {
    recordUpstreamError("timeout");
    const { body } = await getJson(`/status`);
    expect(body.companies_house.degraded).toBe(true);
    expect(body.companies_house.circuit).toHaveProperty("open");
  });
});
