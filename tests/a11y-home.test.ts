// T085 — homepage accessibility smoke (static HTML invariants).
import { describe, expect, it } from "vitest";
import { HOME_HTML } from "../src/pages/home";

describe("homepage accessibility smoke", () => {
  it("has lang, viewport, skip link, main, labelled nav and form control", () => {
    expect(HOME_HTML).toMatch(/<html lang="en">/);
    expect(HOME_HTML).toMatch(/name="viewport"/);
    expect(HOME_HTML).toMatch(/class="skip"[^>]*href="#try"/);
    expect(HOME_HTML).toMatch(/<main id="main">/);
    expect(HOME_HTML).toMatch(/<nav aria-label="Primary">/);
    expect(HOME_HTML).toMatch(/<label[^>]*for="q"/);
    expect(HOME_HTML).toMatch(/id="message"[^>]*role="status"/);
    expect(HOME_HTML).toMatch(/aria-live="polite"/);
    expect(HOME_HTML).toMatch(/:focus-visible/);
  });

  it("keeps example buttons as type=button (not accidental submits)", () => {
    const samples = HOME_HTML.match(/class="samples"[\s\S]*?<\/div>/)?.[0] || "";
    expect(samples).toMatch(/role="group"/);
    expect(samples.match(/type="button"/g)?.length).toBeGreaterThanOrEqual(4);
  });

  it("curates workflows to nine cards and keeps free-API + agent-tools hero CTAs", () => {
    const section = HOME_HTML.match(/id="use-cases"[\s\S]*?<\/section>/)?.[0] || "";
    expect(section.match(/class="card"/g)?.length).toBe(9);
    expect(HOME_HTML).toContain('href="/guides/free-uk-company-api">Free API guide</a>');
    expect(HOME_HTML).toContain('href="/use-cases/agent-tools">Agent tools</a>');
    expect(HOME_HTML).toContain('href="/guides/uk-company-filing-changes-api"');
    expect(HOME_HTML).toContain('href="/sitemap.xml">All pages</a>');
    expect(HOME_HTML).toContain('href="/privacy">Privacy Policy</a>');
    expect(HOME_HTML).toContain('href="/terms">Terms of Service</a>');
  });

  it("exposes every major feature in one click from #features", () => {
    const section = HOME_HTML.match(/id="features"[\s\S]*?<\/section>/)?.[0] || "";
    expect(section).toContain('href="#try"');
    expect(section).toContain('href="/tools/bulk-screen"');
    expect(section).toContain('href="/tools/changes"');
    expect(section).toContain('href="/tools/watchlist"');
    expect(section).toContain('href="/tools/compare"');
    expect(section).toContain('href="/tools/report"');
    expect(section).toContain('href="/tools/agents"');
    expect(section).toContain('href="/openapi.json"');
    expect(HOME_HTML).toContain('id="explain"');
    expect(HOME_HTML).toContain("Explain this result");
  });
});

