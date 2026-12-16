// T075 — load/chaos under CH 429: never empty success; Retry-After preserved.
import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { call, getJson, installMockFetch, reset, upstream } from "./mock-ch";
import { resetUpstreamGuardForTests } from "../src/lib/upstream-guard";
import { resetMetricsForTests } from "../src/lib/metrics";

beforeAll(() => installMockFetch());
beforeEach(() => {
  reset();
  resetMetricsForTests();
  resetUpstreamGuardForTests();
});

describe("CH 429 chaos / load simulation", () => {
  it("repeated risk calls under global 429 stay 429 with Retry-After", async () => {
    reset("rate_limited");
    for (let i = 0; i < 8; i++) {
      const res = await call(`/v1/company/risk?number=00445790`);
      expect(res.status).toBe(429);
      expect(res.headers.get("Retry-After")).toBe("90");
      const body = await res.json();
      expect(body).toMatchObject({ code: expect.any(String) });
      expect(JSON.stringify(body)).not.toMatch(/"concern"\s*:\s*"low"/i);
    }
    expect(upstream.paths.length).toBeGreaterThan(0);
  });

  it("bulk and compare under 429 do not invent Low/Proceed rows", async () => {
    for (const path of ["/bulk?numbers=00445790,03977902", "/compare?numbers=00445790,03977902"]) {
      reset("rate_limited");
      const { res, body } = await getJson(path);
      expect(res.status).toBe(429);
      expect(body.companies).toBeUndefined();
      expect(JSON.stringify(body)).not.toMatch(/Proceed|"Low"/);
    }
  });

  it("filings 429 on risk never becomes empty flags success", async () => {
    reset("filings_rate_limited");
    const { res, body } = await getJson(`/v1/company/risk?number=00445790`);
    expect(res.status).toBe(429);
    expect(res.headers.get("Retry-After")).toBe("45");
    expect(body.verdict).toBeUndefined();
    expect(body.flags).toBeUndefined();
  });

  it("changes endpoint under filings 429 is an error, not an empty digest", async () => {
    reset("filings_rate_limited");
    const { res, body } = await getJson(`/v1/company/changes?number=00445790`);
    expect(res.status).toBe(429);
    expect(res.headers.get("Retry-After")).toBe("45");
    expect(body.changes).toBeUndefined();
    expect(body.summary).toBeUndefined();
  });
});
