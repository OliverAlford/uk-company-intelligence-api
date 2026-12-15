import { describe, expect, it } from "vitest";
import {
  absoluteSitemap,
  BRAND_WWW,
  FALLBACK_ORIGIN,
  htmlCspWithOptionalWa,
  marketingTagsJs,
  normalisedGoogleAdsId,
  normalisedLinkedInPartnerId,
  publicOrigin,
  rewriteOriginPlaceholders,
  withOptionalGoogleAdsTags,
  withOptionalWaBeacon,
} from "../src/lib/site";
import worker from "../src/index";

describe("site helpers", () => {
  it("rewrites fallback and preview origin placeholders", () => {
    const out = rewriteOriginPlaceholders(
      `curl "https://company-api.ukcompanyintel.workers.dev/v1/company/risk" and ${FALLBACK_ORIGIN}/x`,
      "https://ukcompanyintelligence.com"
    );
    expect(out).toContain("https://ukcompanyintelligence.com/v1/company/risk");
    expect(out).toContain("https://ukcompanyintelligence.com/x");
    expect(out).not.toContain("workers.dev");
  });

  it("builds absolute sitemap locs", () => {
    const xml = absoluteSitemap("https://ukcompanyintelligence.com", ["/guides/x"]);
    expect(xml).toContain("<loc>https://ukcompanyintelligence.com/</loc>");
    expect(xml).toContain("<loc>https://ukcompanyintelligence.com/guides/x</loc>");
  });

  it("injects WA beacon only for safe tokens", () => {
    const html = "<html><body>hi</body></html>";
    expect(withOptionalWaBeacon(html, undefined)).toBe(html);
    expect(withOptionalWaBeacon(html, "")).toBe(html);
    expect(withOptionalWaBeacon(html, "bad token!")).toBe(html);
    const withTok = withOptionalWaBeacon(html, "abc_TOKEN-1");
    expect(withTok).toContain("cloudflareinsights.com/beacon.min.js");
    expect(withTok).toContain("abc_TOKEN-1");
  });

  it("HTML CSP always allows Cloudflare Insights (zone or Worker beacon)", () => {
    for (const token of [undefined, "", "abc_TOKEN-1"]) {
      const csp = htmlCspWithOptionalWa(token);
      expect(csp).toContain("static.cloudflareinsights.com");
      expect(csp).toContain("cloudflareinsights.com");
      expect(csp).not.toContain("googletagmanager.com");
    }
  });

  it("normalises Google Ads IDs and builds marketing-tags.js", () => {
    expect(normalisedGoogleAdsId(undefined)).toBeNull();
    expect(normalisedGoogleAdsId("bad id")).toBeNull();
    expect(normalisedGoogleAdsId("1234567890")).toBe("AW-1234567890");
    expect(normalisedGoogleAdsId("AW-1234567890")).toBe("AW-1234567890");
    expect(marketingTagsJs({})).toBeNull();
    const js = marketingTagsJs({ GOOGLE_ADS_ID: "AW-1234567890", GOOGLE_ADS_CONVERSION_LABEL: "AbCd_1" });
    expect(js).toContain("gtag('config','AW-1234567890')");
    expect(js).toContain("AW-1234567890/AbCd_1");
  });

  it("injects Google Ads tags and expands CSP when configured", () => {
    const html = "<html><body>hi</body></html>";
    expect(withOptionalGoogleAdsTags(html, {})).toBe(html);
    const withAds = withOptionalGoogleAdsTags(html, { GOOGLE_ADS_ID: "AW-1234567890" });
    expect(withAds).toContain("googletagmanager.com/gtag/js?id=AW-1234567890");
    expect(withAds).toContain("/marketing-tags.js");
    const csp = htmlCspWithOptionalWa({ GOOGLE_ADS_ID: "AW-1234567890" });
    expect(csp).toContain("googletagmanager.com");
    expect(csp).toContain("googleadservices.com");
  });

  it("injects LinkedIn Insight Tag and expands CSP when configured", () => {
    expect(normalisedLinkedInPartnerId("12ab")).toBeNull();
    expect(normalisedLinkedInPartnerId("123456")).toBe("123456");
    const html = "<html><body>hi</body></html>";
    const withLi = withOptionalGoogleAdsTags(html, { LINKEDIN_PARTNER_ID: "123456" });
    expect(withLi).toContain("snap.licdn.com/li.lms-analytics/insight.min.js");
    expect(withLi).toContain("/marketing-tags.js");
    expect(marketingTagsJs({ LINKEDIN_PARTNER_ID: "123456" })).toContain("_linkedin_data_partner_ids");
    const csp = htmlCspWithOptionalWa({ LINKEDIN_PARTNER_ID: "123456" });
    expect(csp).toContain("snap.licdn.com");
    expect(csp).toContain("px.ads.linkedin.com");
  });
});

describe("host-aware static serving", () => {
  it("OpenAPI prefers API host; sitemap follows request host", async () => {
    const api = "https://api.ukcompanyintelligence.com";
    const apex = "https://ukcompanyintelligence.com";
    const oaApi = await worker.fetch(new Request(`${api}/openapi.json`), {}, {} as ExecutionContext);
    const bodyApi = (await oaApi.json()) as { servers: { url: string; description: string }[] };
    expect(bodyApi.servers[0].url).toBe(api);

    const oaApex = await worker.fetch(new Request(`${apex}/openapi.json`), {}, {} as ExecutionContext);
    const bodyApex = (await oaApex.json()) as { servers: { url: string }[] };
    expect(bodyApex.servers[0].url).toBe(api);
    expect(bodyApex.servers.some((s) => s.url === apex)).toBe(true);

    const sm = await worker.fetch(new Request(`${api}/sitemap.xml`), {}, {} as ExecutionContext);
    const xml = await sm.text();
    expect(xml).toContain(`${api}/guides/uk-gazette-notice-company-check`);
  });


  it("redirects www brand host to apex", async () => {
    const res = await worker.fetch(
      new Request(`https://${BRAND_WWW}/use-cases/agent-tools`),
      {},
      {} as ExecutionContext
    );
    expect(res.status).toBe(301);
    expect(res.headers.get("Location")).toBe("https://ukcompanyintelligence.com/use-cases/agent-tools");
  });

  it("publicOrigin reads the request", () => {
    expect(publicOrigin(new Request("https://api.ukcompanyintelligence.com/llms.txt"))).toBe(
      "https://api.ukcompanyintelligence.com"
    );
  });
});
