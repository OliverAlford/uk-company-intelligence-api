import { describe, expect, it } from "vitest";
import { CHANGES_TOOL_HTML, CHANGES_TOOL_JS } from "../src/pages/tools";

describe("changes tool is understandable before a company is chosen", () => {
  it("explains purpose, three steps, and shows an illustrative empty-state example", () => {
    expect(CHANGES_TOOL_HTML).toContain("See what has changed on the Companies House register");
    expect(CHANGES_TOOL_HTML).toContain('aria-label="How it works"');
    for (const step of ["Choose a company", "Choose a period", "Read the changes"]) expect(CHANGES_TOOL_HTML).toContain(step);
    expect(CHANGES_TOOL_HTML).toContain("What you will see");
    expect(CHANGES_TOOL_HTML).toContain("Illustrative layout only, not a real company");
  });

  it("does not auto-load a prefilled company and offers examples, periods and recent companies", () => {
    expect(CHANGES_TOOL_HTML).not.toMatch(/id="number"[^>]*value=/);
    expect(CHANGES_TOOL_HTML).toContain('data-number="00445790"');
    expect(CHANGES_TOOL_HTML).toContain('data-number="13508008"');
    for (const d of ["30", "90", "365", "730"]) expect(CHANGES_TOOL_HTML).toContain(`data-days="${d}"`);
    expect(CHANGES_TOOL_HTML).toContain('id="recent"');
    expect(CHANGES_TOOL_JS).toContain("ukci_history_v1");
    expect(CHANGES_TOOL_JS).toContain('new URLSearchParams(location.search).get("number")');
  });

  it("gives plain-language results and an honest zero-change message", () => {
    expect(CHANGES_TOOL_JS).toContain("material change");
    expect(CHANGES_TOOL_JS).toContain("This is not proof that nothing changed.");
    expect(CHANGES_TOOL_JS).toContain('emptyEl.style.display = "none"');
  });

  it("respects the hidden attribute on flex rows", () => {
    expect(CHANGES_TOOL_HTML).toContain("[hidden]{display:none!important}");
  });
});
