import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import {
  BULK_LIMIT,
  DEFAULT_LIMIT,
  classifyLimit,
  resetRateLimitForTests,
} from "../src/lib/rate-limit";
import { resetUpstreamGuardForTests } from "../src/lib/upstream-guard";
import { call, installMockFetch, reset } from "./mock-ch";

beforeAll(() => installMockFetch());
beforeEach(() => {
  reset();
  resetRateLimitForTests();
  resetUpstreamGuardForTests();
});

describe("client rate limiting", () => {
  it("classifies v1 bulk and watchlist as bulk-class", () => {
    expect(classifyLimit("/v1/company/risk/bulk")).toBe(BULK_LIMIT);
    expect(classifyLimit("/v1/company/risk/bulk.xlsx")).toBe(BULK_LIMIT);
    expect(classifyLimit("/watchlist")).toBe(BULK_LIMIT);
    expect(classifyLimit("/v1/company/risk")).toBe(DEFAULT_LIMIT);
    expect(classifyLimit("/status")).toBeNull();
  });

  it("enforces bulk-class limit and returns Retry-After", async () => {
    const headers = { "CF-Connecting-IP": "203.0.113.50" };
    let last: Response | null = null;
    for (let i = 0; i < BULK_LIMIT + 2; i++) {
      last = await call(`/bulk?numbers=00445790`, { headers });
    }
    expect(last!.status).toBe(429);
    expect(last!.headers.get("X-UKCI-Client-RateLimit")).toBe("enforced");
    expect(last!.headers.get("Retry-After")).toBeTruthy();
    const body = (await last!.json()) as { code?: string };
    expect(body.code).toBe("client_rate_limited");
  });

  it("enforces default-class limit on risk", async () => {
    const headers = { "CF-Connecting-IP": "203.0.113.77" };
    let last: Response | null = null;
    for (let i = 0; i < DEFAULT_LIMIT + 2; i++) {
      last = await call(`/v1/company/risk?number=00445790`, { headers });
    }
    expect(last!.status).toBe(429);
    expect(last!.headers.get("X-RateLimit-Limit")).toBe(String(DEFAULT_LIMIT));
    const body = (await last!.json()) as { code?: string };
    expect(body.code).toBe("client_rate_limited");
  });

  it("does not throttle /status", async () => {
    const headers = { "CF-Connecting-IP": "203.0.113.51" };
    for (let i = 0; i < 30; i++) {
      const res = await call(`/status`, { headers });
      expect(res.status).toBe(200);
      expect(res.headers.get("X-UKCI-Client-RateLimit")).toBe("not_applied");
    }
  });

  it("marks successful API responses as enforced with remaining", async () => {
    resetRateLimitForTests();
    const res = await call(`/v1/company/risk?number=00445790`, {
      headers: { "CF-Connecting-IP": "198.51.100.9" },
    });
    expect(res.status).toBe(200);
    expect(res.headers.get("X-UKCI-Client-RateLimit")).toBe("enforced");
    expect(Number(res.headers.get("X-RateLimit-Limit"))).toBeGreaterThan(0);
    expect(Number(res.headers.get("X-RateLimit-Remaining"))).toBeGreaterThanOrEqual(0);
    expect(res.headers.get("X-UKCI-Latency-Ms")).toMatch(/^\d+$/);
  });
});
