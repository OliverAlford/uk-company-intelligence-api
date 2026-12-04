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
});
