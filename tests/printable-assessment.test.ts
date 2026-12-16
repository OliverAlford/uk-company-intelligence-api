import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { call, installMockFetch, reset } from "./mock-ch";
import { resetUpstreamGuardForTests } from "../src/lib/upstream-guard";
import { resetMetricsForTests } from "../src/lib/metrics";
import { ASSESSMENT_CSS } from "../src/pages/assessment";

const TESCO = "00445790";
const LIQ = "13508008";

beforeAll(() => installMockFetch());
beforeEach(() => {
  reset();
  resetMetricsForTests();
  resetUpstreamGuardForTests();
});

describe("printable company assessment (/company/:number)", () => {
  it("renders summary, findings with evidence, timeline, coverage and verification links", async () => {
    const res = await call(`/company/${LIQ}`);
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toContain("text/html");
    const html = await res.text();
    expect(html).toContain("GLOBAL AIRLINES LTD");
    for (const h of ["Findings", "Material changes since", "What was and was not assessed", "Verify at source"]) expect(html).toContain(h);
    for (const l of ["What happened", "Why it matters", "Evidence"]) expect(html).toContain(l);
    expect(html).toContain("Not assessed by this service");
    expect(html).toContain("find-and-update.company-information.service.gov.uk/company/13508008");
    expect(html).toContain('id="print"');
    expect(html).toContain('<script src="/company-print.js" defer></script>');
    expect(html).not.toMatch(/<script>/);
  });

  it("has a print stylesheet that hides controls and prints source URLs", () => {
    expect(ASSESSMENT_CSS).toContain("@media print");
    expect(ASSESSMENT_CSS).toContain(".noprint{display:none!important}");
    expect(ASSESSMENT_CSS).toContain('content:" (" attr(href) ")"');
    expect(ASSESSMENT_CSS).toContain("break-inside:avoid");
  });

  it("serves the print script as a static file (CSP-safe, no inline script)", async () => {
    const res = await call("/company-print.js");
    expect(res.status).toBe(200);
    expect(await res.text()).toContain("window.print()");
  });

  it("escapes company-supplied text and never renders a score", async () => {
    const html = await (await call(`/company/${TESCO}`)).text();
    expect(html).not.toMatch(/compliance score|score:\s*\d/i);
    expect(html).not.toContain("<script>alert");
  });

  it("unknown company keeps the friendly 404 page", async () => {
    const res = await call(`/company/99999999`);
    expect(res.status).toBe(404);
    expect(await res.text()).toContain("No company with that number");
  });
});
