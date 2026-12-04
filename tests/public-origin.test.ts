import { describe, expect, it } from "vitest";
import {
  LEGACY_WORKERS_ORIGIN,
  absoluteSitemapXml,
  apiOrigin,
  apiUrl,
  openApiServers,
  robotsTxt,
  siteOrigin,
  siteUrl,
} from "../src/lib/public-origin";

describe("public-origin helpers", () => {
  it("falls back to workers.dev for absolute helpers when env unset", () => {
    expect(siteOrigin({})).toBe(LEGACY_WORKERS_ORIGIN);
    expect(apiOrigin({})).toBe(LEGACY_WORKERS_ORIGIN);
    expect(openApiServers({})).toEqual([{ url: LEGACY_WORKERS_ORIGIN, description: "Production" }]);
  });

  it("keeps relative sitemap/robots when site origin unset", () => {
    const sm = absoluteSitemapXml(["/", "/llms.txt"], {});
    expect(sm).toContain("<loc>/</loc>");
    expect(sm).toContain("<loc>/llms.txt</loc>");
    expect(sm).not.toContain("https://");
    expect(robotsTxt({})).toBe("User-agent: *\nAllow: /\nSitemap: /sitemap.xml\n");
  });

  it("uses planned site/api origins when configured", () => {
    const env = {
      PUBLIC_SITE_ORIGIN: "https://ukcompanyintelligence.com/",
      PUBLIC_API_ORIGIN: "https://api.ukcompanyintelligence.com",
    };
    expect(siteOrigin(env)).toBe("https://ukcompanyintelligence.com");
    expect(apiOrigin(env)).toBe("https://api.ukcompanyintelligence.com");
    expect(siteUrl("/guides/x", env)).toBe("https://ukcompanyintelligence.com/guides/x");
    expect(apiUrl("/v1/company/risk", env)).toBe("https://api.ukcompanyintelligence.com/v1/company/risk");
    expect(openApiServers(env)).toEqual([
      { url: "https://api.ukcompanyintelligence.com", description: "Production API" },
      { url: LEGACY_WORKERS_ORIGIN, description: "Legacy workers.dev (fallback)" },
    ]);
  });

  it("builds absolute sitemap and robots when site origin set", () => {
    const env = { PUBLIC_SITE_ORIGIN: "https://ukcompanyintelligence.com" };
    const sm = absoluteSitemapXml(["/", "/llms.txt", "/use-cases/agent-tools"], env);
    expect(sm).toContain("<loc>https://ukcompanyintelligence.com/</loc>");
    expect(sm).toContain("<loc>https://ukcompanyintelligence.com/use-cases/agent-tools</loc>");
    expect(robotsTxt(env)).toContain("Sitemap: https://ukcompanyintelligence.com/sitemap.xml");
  });

  it("rejects non-https origins", () => {
    expect(siteOrigin({ PUBLIC_SITE_ORIGIN: "http://evil.example" })).toBe(LEGACY_WORKERS_ORIGIN);
    expect(siteOrigin({ PUBLIC_SITE_ORIGIN: "https://evil.example/path" })).toBe(LEGACY_WORKERS_ORIGIN);
    expect(robotsTxt({ PUBLIC_SITE_ORIGIN: "http://evil.example" })).toContain("Sitemap: /sitemap.xml");
  });
});
