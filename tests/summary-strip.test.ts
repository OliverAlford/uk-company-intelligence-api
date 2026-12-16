// Trust and UX phase 1: unified summary replaces score tiles; legacy fields stay for compatibility.
import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { call, getJson, installMockFetch, reset } from "./mock-ch";
import { resetUpstreamGuardForTests } from "../src/lib/upstream-guard";
import { resetMetricsForTests } from "../src/lib/metrics";
import { HOME_HTML } from "../src/pages/home";
import { APP_JS } from "../src/pages/app-js";
import { COMPARE_TOOL_HTML, WATCHLIST_TOOL_HTML } from "../src/pages/tools";

const TESCO = "00445790";
const LIQ = "13508008";

beforeAll(() => installMockFetch());
beforeEach(() => {
  reset();
  resetMetricsForTests();
  resetUpstreamGuardForTests();
});

describe("risk summary (additive)", () => {
  it("returns summary with company, status, concern, action, coverage and freshness", async () => {
    const { res, body } = await getJson(`/v1/company/risk?number=${TESCO}`);
    expect(res.status).toBe(200);
    const s = body.summary;
    expect(s.company_name).toBe(body.company.company_name);
    expect(s.company_number).toBe(TESCO);
    expect(s.company_status).toBe("active");
    expect(s.concern).toBe(body.verdict.concern);
    expect(s.action).toBe(body.verdict.action);
    expect(s.coverage.scope).toBe("register_and_filing_signals");
    expect(s.coverage.checks_run).toBe(body.coverage.checked.length);
    expect(s.coverage.checks_total).toBe(s.coverage.checks_run + body.coverage.not_checked.length);
    expect(s.coverage.not_assessed).toContain("financial_statements");
    expect(s.coverage.statement).toMatch(/not assessed/);
    expect(s.freshness.generated_at).toBe(body.generated_at);
    expect(s.freshness.source).toBe("Companies House public register");
    expect(typeof s.freshness.max_data_age_seconds).toBe("number");
  });

  it("plain_verdict is coverage-aware and lists every check", async () => {
    const t = (await getJson(`/v1/company/risk?number=${TESCO}`)).body.summary;
    expect(t.plain_verdict).toBe("No register red flags found. Financial position not assessed.");
    expect(t.coverage.checks.length).toBe(t.coverage.checks_total);
    expect(t.coverage.checks.every((c: any) => c.status === "ran" && c.label)).toBe(true);
    const l = (await getJson(`/v1/company/risk?number=${LIQ}`)).body.summary;
    expect(l.plain_verdict).toMatch(/Financial position not assessed\.$/);
    expect(l.plain_verdict).not.toMatch(/No register red flags/);
  });

  it("keeps the legacy compliance block for existing integrations", async () => {
    const { body } = await getJson(`/v1/company/risk?number=${TESCO}`);
    expect(body.compliance).toMatchObject({ score: expect.anything(), risk: expect.any(String), recommendation: expect.any(String) });
    expect(body.verdict.concern).toBeTruthy();
    expect(body.coverage.checked.length).toBeGreaterThan(0);
  });

  it("liquidation summary is severe/escalate and never low", async () => {
    const { body } = await getJson(`/v1/company/risk?number=${LIQ}`);
    expect(body.summary.concern).toBe("severe");
    expect(body.summary.action).toBe("escalate");
    expect(body.summary.company_status).toMatch(/liquidation/);
  });

  it("OpenAPI documents summary and marks compliance deprecated", async () => {
    const spec = (await (await call("/openapi.json")).json()) as any;
    const rv = spec.components.schemas.RiskVerdict.properties;
    expect(rv.summary.properties.coverage).toBeTruthy();
    expect(rv.compliance.deprecated).toBe(true);
  });

  it("light triage rows (compare / bulk / watchlist) expose action", async () => {
    const { body } = await getJson(`/compare?numbers=${LIQ},${TESCO}`);
    for (const c of body.companies) expect(["standard_checks", "review", "escalate"]).toContain(c.action);
    const liq = body.companies.find((c: any) => c.company_number === LIQ);
    expect(liq.action).toBe("escalate");
  });
});

describe("web UI no longer shows score tiles", () => {
  it("home has the unified summary and no compliance-score tile", () => {
    expect(HOME_HTML).not.toContain("Compliance score");
    expect(HOME_HTML).not.toContain('id="k-score"');
    for (const label of ["Company status", "Concern level", "Recommended action", "Data coverage", "Data freshness"])
      expect(HOME_HTML).toContain(label);
    expect(HOME_HTML).toContain('id="v-summary"');
    expect(HOME_HTML).toContain('aria-label="Summary"');
  });

  it("home script fills summary fields and has no score references", () => {
    expect(APP_JS).toContain('"s-coverage"');
    expect(APP_JS).toContain('"s-fresh"');
    expect(APP_JS).not.toContain("k-score");
    expect(APP_JS).not.toContain("k.score");
  });

  it("compare and watchlist tables show recommended action, not risk/recommendation columns", () => {
    for (const html of [COMPARE_TOOL_HTML, WATCHLIST_TOOL_HTML]) {
      expect(html).toContain("Recommended action");
      expect(html).not.toContain("<th>Recommendation</th>");
      expect(html).not.toContain("<th>Risk</th>");
    }
  });

  it("company page shows concern, action, coverage and freshness without a score", async () => {
    const res = await call(`/company/${TESCO}`);
    expect(res.status).toBe(200);
    const html = await res.text();
    expect(html).toContain("Concern:");
    expect(html).toContain("Recommended action:");
    expect(html).toMatch(/register and filing checks ran/);
    expect(html).not.toMatch(/Score:/);
  });
});

describe("plainVerdict wording", () => {
  it("states partial coverage and never claims a pass for flagged companies", async () => {
    const { plainVerdict } = await import("../src/lib/risk-verdict");
    expect(plainVerdict({ concern: "low", headline: "x", reasons: [], run: 7, total: 8 })).toBe(
      "No register red flags found in the 7 of 8 checks that ran. Financial position not assessed."
    );
    expect(plainVerdict({ concern: "high", headline: "x", reasons: ["Accounts overdue", "Late filing"], run: 8, total: 8 })).toBe(
      "Register red flags found: Accounts overdue; Late filing. Financial position not assessed."
    );
    expect(plainVerdict({ concern: "not_trading", headline: "Dissolved company", reasons: [], run: 8, total: 8 })).toBe(
      "Dissolved company. Financial position not assessed."
    );
  });
});

describe("flag evidence presentation (additive)", () => {
  it("risk flags carry why_it_matters and verifiable Companies House sources", async () => {
    const { body } = await getJson(`/v1/company/risk?number=${LIQ}`);
    expect(body.flags.length).toBeGreaterThan(0);
    for (const f of body.flags) {
      expect(f.why_it_matters).toMatch(/./);
      expect(Array.isArray(f.sources)).toBe(true);
      for (const s of f.sources) expect(s.url).toMatch(/^https:\/\/find-and-update\.company-information\.service\.gov\.uk\/company\/13508008/);
      expect(f.title).toBeTruthy();
      expect(f.evidence.length).toBeGreaterThan(0);
    }
    const crit = body.flags.find((f: any) => f.code === "in_insolvency_process");
    expect(crit.sources.some((s: any) => s.url.endsWith("/company/13508008"))).toBe(true);
  });

  it("filing evidence links to the filing document; every known code has an explanation", async () => {
    const { explainFlag, explainedCodes } = await import("../src/lib/flag-explain");
    const f = explainFlag(
      {
        code: "x_unknown",
        severity: "medium",
        title: "t",
        detail: "d",
        observed_on: null,
        evidence: [{ source: "filing-history", transaction_id: "MzI4NTc", date: "2026-12-16", description: "liquidation-compulsory-winding-up-order" }],
      },
      "13508008"
    );
    expect(f.sources[0]!.url).toBe(
      "https://find-and-update.company-information.service.gov.uk/company/13508008/filing-history/MzI4NTc/document?format=pdf&download=0"
    );
    expect(f.why_it_matters).toMatch(/review/);
    expect(explainedCodes).toEqual(
      expect.arrayContaining(["in_insolvency_process", "accounts_overdue", "proposal_to_strike_off", "outstanding_charges"])
    );
  });

  it("bulk risk rows stay lean (no explanation fields)", async () => {
    const { body } = await getJson(`/v1/company/risk/bulk?numbers=${LIQ}`);
    const flags = body.results[0].flags;
    expect(flags.length).toBeGreaterThan(0);
    expect(flags[0].why_it_matters).toBeUndefined();
  });

  it("homepage renderer shows what, why, date, evidence and source", () => {
    for (const label of ["What happened", "Why it matters", "Date", "Evidence", "Source"]) expect(APP_JS).toContain(`"${label}"`);
  });
});

describe("timeline of material changes", () => {
  it("homepage has an accessible timeline list and requests changes in the same risk call", () => {
    expect(HOME_HTML).toContain('id="v-timeline"');
    expect(HOME_HTML).toMatch(/<ol class="tl" id="v-timeline" aria-label="Timeline of material changes">/);
    expect(APP_JS).toContain("include_changes=1&since=");
    expect(APP_JS).toContain("not proof that nothing changed");
  });

  it("the risk call it uses returns dated, explained changes from the same load", async () => {
    const since = new Date(Date.now() - 365 * 86_400_000).toISOString().slice(0, 10);
    const { body } = await getJson(`/v1/company/risk?number=${LIQ}&include_changes=1&since=${since}`);
    expect(body.material_changes.length).toBeGreaterThan(0);
    for (const c of body.material_changes) {
      expect(c.title).toBeTruthy();
      expect(c.why_material).toBeTruthy();
      expect(["critical", "high", "medium", "info"]).toContain(c.severity);
    }
    expect(body.changes_summary.total).toBeGreaterThanOrEqual(body.material_changes.length);
  });
});
