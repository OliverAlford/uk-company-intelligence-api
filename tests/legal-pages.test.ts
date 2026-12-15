import { describe, expect, it } from "vitest";
import { OPENAPI_SPEC } from "../src/openapi";
import { LEGAL_PAGES, PRIVACY_HTML, TERMS_HTML } from "../src/pages/legal";
import worker from "../src/index";

describe("legal pages", () => {
  it("exposes Privacy Policy HTML with required disclosures", () => {
    expect(LEGAL_PAGES["/privacy"]).toBe(PRIVACY_HTML);
    expect(PRIVACY_HTML).toContain("<h1>Privacy Policy</h1>");
    expect(PRIVACY_HTML).toContain("Cloudflare Web Analytics");
    expect(PRIVACY_HTML).toContain("Not affiliated with Companies House");
    expect(PRIVACY_HTML).toContain('rel="canonical" href="https://ukcompanyintelligence.com/privacy"');
    expect(PRIVACY_HTML).toContain("github.com/OliverAlford/uk-company-intelligence-api/issues");
  });

  it("exposes Terms of Service HTML with honest beta limits", () => {
    expect(LEGAL_PAGES["/terms"]).toBe(TERMS_HTML);
    expect(TERMS_HTML).toContain("<h1>Terms of Service</h1>");
    expect(TERMS_HTML).toContain("Not a credit score");
    expect(TERMS_HTML).toContain("Payments, wallets, and x402 are not implemented");
    expect(TERMS_HTML).toContain('rel="canonical" href="https://ukcompanyintelligence.com/terms"');
    expect(TERMS_HTML).toContain("Corrections and challenges");
    expect(TERMS_HTML).toContain("github.com/OliverAlford/uk-company-intelligence-api/issues");
  });

  it("documents /privacy and /terms in OpenAPI", () => {
    expect(OPENAPI_SPEC.paths["/privacy"]).toBeTruthy();
    expect(OPENAPI_SPEC.paths["/terms"]).toBeTruthy();
  });

  it("serves /privacy and /terms as HTML 200", async () => {
    for (const [path, needle] of [
      ["/privacy", "Privacy Policy"],
      ["/terms", "Terms of Service"],
    ] as const) {
      const res = await worker.fetch(
        new Request(`https://api.ukcompanyintelligence.com${path}`),
        {},
        {} as ExecutionContext
      );
      expect(res.status).toBe(200);
      expect(res.headers.get("Content-Type") || "").toContain("text/html");
      expect(await res.text()).toContain(needle);
    }
  });

  it("includes /privacy and /terms in sitemap", async () => {
    const res = await worker.fetch(
      new Request("https://api.ukcompanyintelligence.com/sitemap.xml"),
      {},
      {} as ExecutionContext
    );
    const xml = await res.text();
    expect(xml).toContain("https://api.ukcompanyintelligence.com/privacy");
    expect(xml).toContain("https://api.ukcompanyintelligence.com/terms");
  });
});
