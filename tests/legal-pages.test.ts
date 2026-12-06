import { describe, expect, it } from "vitest";
import { OPENAPI_SPEC } from "../src/openapi";
import { LEGAL_PAGES, PRIVACY_HTML } from "../src/pages/legal";
import worker from "../src/index";

describe("legal pages", () => {
  it("exposes Privacy Policy HTML with required disclosures", () => {
    expect(LEGAL_PAGES["/privacy"]).toBe(PRIVACY_HTML);
    expect(PRIVACY_HTML).toContain("<h1>Privacy Policy</h1>");
    expect(PRIVACY_HTML).toContain("Cloudflare Web Analytics");
    expect(PRIVACY_HTML).toContain("Not affiliated with Companies House");
    expect(PRIVACY_HTML).toContain('rel="canonical" href="https://ukcompanyintelligence.com/privacy"');
  });

  it("documents /privacy in OpenAPI", () => {
    expect(OPENAPI_SPEC.paths["/privacy"]).toBeTruthy();
  });

  it("serves /privacy as HTML 200", async () => {
    const res = await worker.fetch(
      new Request("https://api.ukcompanyintelligence.com/privacy"),
      {},
      {} as ExecutionContext
    );
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type") || "").toContain("text/html");
    const body = await res.text();
    expect(body).toContain("Privacy Policy");
  });

  it("includes /privacy in sitemap", async () => {
    const res = await worker.fetch(
      new Request("https://api.ukcompanyintelligence.com/sitemap.xml"),
      {},
      {} as ExecutionContext
    );
    const xml = await res.text();
    expect(xml).toContain("https://api.ukcompanyintelligence.com/privacy");
  });
});
