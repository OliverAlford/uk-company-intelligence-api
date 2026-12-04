// Q59 — lander accessibility smoke (static HTML invariants + dual CTAs).
import { describe, expect, it } from "vitest";
import { LANDERS } from "../src/pages/landers";

describe("lander accessibility smoke", () => {
  const sample = LANDERS["/use-cases/supplier-vetting"];
  const gazette = LANDERS["/guides/uk-gazette-notice-company-check"];

  it("has lang, viewport, labelled nav and CTA group", () => {
    expect(sample).toMatch(/<html lang="en">/);
    expect(sample).toMatch(/name="viewport"/);
    expect(sample).toMatch(/<nav aria-label="Primary">/);
    expect(sample).toMatch(/role="group"/);
    expect(sample).toMatch(/aria-label="Primary actions"/);
  });

  it("exposes dual conversion CTAs (risk + changes) plus OpenAPI", () => {
    expect(sample).toContain("Try a risk check");
    expect(sample).toContain('href="/#try"');
    expect(sample).toContain("Monitor with changes");
    expect(sample).toContain('href="/use-cases/uk-company-monitoring-api"');
    expect(sample).toContain('href="/openapi.json"');
  });

  it("ships gazette notice lander with honesty footer cues", () => {
    expect(gazette).toBeTruthy();
    expect(gazette).toContain("Gazette notice");
    expect(gazette).toContain("Not affiliated with Companies House");
    expect(gazette).toContain("not a credit score");
  });
});
