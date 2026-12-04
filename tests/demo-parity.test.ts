// T097 — demo server imports the same Worker module as production; product routes must exist.
import { describe, expect, it } from "vitest";
import { COMPANY_ROUTES, LIST_ROUTES, STATIC_ROUTES } from "../src/index";
import { OPENAPI_SPEC } from "../src/openapi";

const PRODUCT = [
  "/v1/company/risk",
  "/v1/company/changes",
  "/status",
  "/metrics",
  "/openapi.json",
  "/llms.txt",
  "/search",
  "/bulk",
  "/watchlist",
  "/compare",
];

describe("demo server route parity", () => {
  it("product routes are present on the Worker the demo imports", () => {
    for (const p of PRODUCT) {
      const ok = p in COMPANY_ROUTES || p in LIST_ROUTES || p in STATIC_ROUTES;
      expect(ok, `missing route ${p}`).toBe(true);
    }
  });

  it("demo-critical paths are in OpenAPI (except raw static aliases)", () => {
    const documented = new Set(Object.keys(OPENAPI_SPEC.paths));
    for (const p of ["/v1/company/risk", "/v1/company/changes", "/status", "/metrics", "/search"]) {
      expect(documented.has(p)).toBe(true);
    }
  });
});
