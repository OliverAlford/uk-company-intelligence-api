// Lander accessibility + conversion invariants (all SEO pages).
import { describe, expect, it } from "vitest";
import {
  BRAND_CANONICAL_ORIGIN,
  CHANGES_GUIDE_PATH,
  LANDERS,
  MONITORING_LANDER_PATH,
  secondaryMonitorHref,
} from "../src/pages/landers";
import { OPENAPI_SPEC } from "../src/openapi";

describe("lander accessibility smoke", () => {
  const paths = Object.keys(LANDERS);

  it("ships a non-empty lander set", () => {
    expect(paths.length).toBeGreaterThanOrEqual(50);
  });

  it("every lander has lang, viewport, nav, dual CTAs, related links, honesty", () => {
    for (const path of paths) {
      const html = LANDERS[path];
      expect(html, path).toMatch(/<html lang="en">/);
      expect(html, path).toMatch(/name="viewport"/);
      expect(html, path).toMatch(/<nav aria-label="Primary">/);
      expect(html, path).toMatch(/role="group"/);
      expect(html, path).toMatch(/aria-label="Primary actions"/);
      expect(html, path).toContain("Try a risk check");
      expect(html, path).toContain('href="/#try"');
      expect(html, path).toContain("Monitor with changes");
      expect(html, path).toContain(`href="${secondaryMonitorHref(path)}"`);
      expect(html, path).toContain(`rel="canonical" href="${BRAND_CANONICAL_ORIGIN}${path}"`);
      expect(html, path).toContain('href="/openapi.json"');
      expect(html, path).toMatch(/aria-label="Related pages"/);
      expect(html, path).toContain("Not affiliated with Companies House");
      expect(html, path).toContain("not a credit score");
    }
  });

  it("secondary monitor CTA never self-links or ping-pongs monitoring↔changes", () => {
    expect(secondaryMonitorHref(MONITORING_LANDER_PATH)).toBe(CHANGES_GUIDE_PATH);
    expect(secondaryMonitorHref(CHANGES_GUIDE_PATH)).toBe("/guides/uk-company-filing-changes-api");
    expect(secondaryMonitorHref("/use-cases/saas-vendor-risk")).toBe(MONITORING_LANDER_PATH);
    // No 2-hop cycle between monitoring and changes guide.
    const fromMonitoring = secondaryMonitorHref(MONITORING_LANDER_PATH);
    expect(secondaryMonitorHref(fromMonitoring)).not.toBe(MONITORING_LANDER_PATH);
  });

  it("CTA and related chrome never self-reference the current lander path", () => {
    for (const path of paths) {
      const html = LANDERS[path]!;
      const ctaBlock = html.match(
        /aria-label="Primary actions">([\s\S]*?)<\/p>/,
      )?.[1];
      expect(ctaBlock, path).toBeTruthy();
      const ctaHrefs = [...ctaBlock!.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
      for (const href of ctaHrefs) {
        // Ignore hash-only home anchors like /#try — path comparison is pathname.
        const pathname = href.split("#")[0] || "/";
        expect(pathname, `${path} CTA ${href}`).not.toBe(path);
      }
      const relatedBlock = html.match(
        /aria-label="Related pages"[^>]*>([\s\S]*?)<\/nav>/,
      )?.[1];
      expect(relatedBlock, path).toBeTruthy();
      expect(relatedBlock, path).not.toContain(`href="${path}"`);
    }
  });

  it("growth landers exist for filing changes, product overview, MCP, counterparty, KYB", () => {
    expect(LANDERS["/guides/uk-company-filing-changes-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-intelligence-api"]).toBeTruthy();
    expect(LANDERS["/compare/companies-house-mcp-vs-risk-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-counterparty-risk-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-kyb-register-checks-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-counterparty-monitoring-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-invoice-risk-check-api"]).toBeTruthy();
    expect(LANDERS["/guides/ai-agent-uk-company-check"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-dissolved-check"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-director-changes-api"]).toBeTruthy();
    expect(LANDERS["/compare/companies-house-webhook-alternative"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-charges-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-registered-office-change-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-name-change-api"]).toBeTruthy();
    expect(LANDERS["/use-cases/uk-due-diligence-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-administration-check"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-receivership-check"]).toBeTruthy();
    expect(LANDERS["/guides/uk-voluntary-strike-off-check"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-status-check-api"]).toBeTruthy();
    expect(LANDERS["/compare/creditsafe-alternative"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-insolvency-check"]).toBeTruthy();
    expect(LANDERS["/compare/dun-bradstreet-alternative"]).toBeTruthy();
    expect(LANDERS["/compare/experian-alternative"]).toBeTruthy();
    expect(LANDERS["/guides/free-uk-company-api"]).toBeTruthy();
    expect(LANDERS["/use-cases/uk-bulk-company-screening"]).toBeTruthy();
    expect(LANDERS["/compare/opencorporates-alternative"]).toBeTruthy();
    expect(LANDERS["/guides/uk-compulsory-strike-off-check"]).toBeTruthy();
    expect(LANDERS["/guides/companies-house-api-for-agents"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-search-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-psc-change-monitoring"]).toBeTruthy();
    expect(LANDERS["/guides/uk-officer-appointment-api"]).toBeTruthy();
    expect(LANDERS["/guides/liquidation-never-low-risk"]).toBeTruthy();
    expect(LANDERS["/compare/companies-house-raw-vs-verdict"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-incorporation-check"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-not-active-check"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-watchlist-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-compare-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-red-flags-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-dormant-check"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-decision-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-alerts-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-filing-history-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-health-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-report-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-officers-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-timeline-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-summary-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-analysis-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-strengths-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-active-check"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-bulk-csv-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-psc-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-directors-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-watchlist-csv-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-watchlist-report-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-page-api"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-changes-api"]).toBeTruthy();
    expect(LANDERS["/use-cases/fintech-kyb-onboarding"]).toBeTruthy();
    expect(LANDERS["/use-cases/marketplace-seller-vetting"]).toBeTruthy();
    expect(LANDERS["/use-cases/procurement-vendor-screening"]).toBeTruthy();
    expect(LANDERS["/use-cases/insurance-underwriting-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/property-landlord-company-check"]).toBeTruthy();
    expect(LANDERS["/use-cases/legal-entity-verification"]).toBeTruthy();
    expect(LANDERS["/use-cases/bank-account-opening-kyb"]).toBeTruthy();
    expect(LANDERS["/compare/kompany-alternative"]).toBeTruthy();
    expect(LANDERS["/use-cases/lending-counterparty-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/construction-subcontractor-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/logistics-carrier-vetting"]).toBeTruthy();
    expect(LANDERS["/use-cases/trade-credit-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/saas-vendor-risk"]).toBeTruthy();
    expect(LANDERS["/use-cases/recruitment-agency-vetting"]).toBeTruthy();
    expect(LANDERS["/use-cases/ecommerce-merchant-vetting"]).toBeTruthy();
    expect(LANDERS["/use-cases/franchisee-company-check"]).toBeTruthy();
    expect(LANDERS["/use-cases/hospitality-supplier-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/facilities-management-vendor"]).toBeTruthy();
    expect(LANDERS["/use-cases/healthcare-supplier-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/education-supplier-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/energy-supplier-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/cleaning-contractor-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/manufacturing-supplier-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/charity-grantee-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/waste-management-contractor"]).toBeTruthy();
    expect(LANDERS["/use-cases/it-msp-vendor"]).toBeTruthy();
    expect(LANDERS["/use-cases/accounting-practice-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/legal-practice-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/security-guarding-contractor"]).toBeTruthy();
    expect(LANDERS["/use-cases/catering-supplier-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/pest-control-contractor"]).toBeTruthy();
    expect(LANDERS["/use-cases/electrical-contractor-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/plumbing-contractor-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/scaffolding-contractor-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/roofing-contractor-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/fire-protection-contractor-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/painting-decorating-contractor-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/glazing-contractor-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/hvac-contractor-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/landscaping-contractor-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/groundworks-contractor-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/joinery-contractor-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/plastering-contractor-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/tiling-contractor-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/bricklaying-contractor-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/floor-fitting-contractor-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/drylining-contractor-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/carpentry-contractor-screen"]).toBeTruthy();
    expect(LANDERS["/use-cases/demolition-contractor-screen"]).toBeTruthy();
    expect(LANDERS["/guides/uk-company-filing-changes-api"]).toContain("filing changes");
    expect(LANDERS["/guides/uk-company-receivership-check"]).toContain("receivership");
    expect(LANDERS["/guides/uk-voluntary-strike-off-check"]).toContain("strike-off");
    expect(LANDERS["/guides/uk-company-status-check-api"]).toContain("status");
    expect(LANDERS["/compare/creditsafe-alternative"]).toContain("credit");
    expect(LANDERS["/guides/uk-company-insolvency-check"]).toContain("insolvency");
    expect(LANDERS["/compare/dun-bradstreet-alternative"]).toContain("Dun");
    expect(LANDERS["/compare/experian-alternative"]).toContain("Experian");
    expect(LANDERS["/guides/free-uk-company-api"]).toContain("free");
    expect(LANDERS["/use-cases/uk-bulk-company-screening"]).toContain("/bulk");
    expect(LANDERS["/compare/opencorporates-alternative"]).toContain("OpenCorporates");
    expect(LANDERS["/guides/uk-compulsory-strike-off-check"]).toContain("compulsory");
    expect(LANDERS["/guides/companies-house-api-for-agents"]).toContain("agents");
    expect(LANDERS["/guides/uk-company-search-api"]).toContain("/search");
    expect(LANDERS["/guides/uk-psc-change-monitoring"]).toContain("PSC");
    expect(LANDERS["/guides/uk-officer-appointment-api"]).toContain("officer");
    expect(LANDERS["/guides/liquidation-never-low-risk"]).toContain("never");
    expect(LANDERS["/compare/companies-house-raw-vs-verdict"]).toContain("verdict");
    expect(LANDERS["/guides/uk-company-incorporation-check"]).toContain("incorporation");
    expect(LANDERS["/guides/uk-company-not-active-check"]).toContain("not-active");
    expect(LANDERS["/guides/uk-company-watchlist-api"]).toContain("/watchlist");
    expect(LANDERS["/guides/uk-company-compare-api"]).toContain("/compare");
    expect(LANDERS["/guides/uk-company-red-flags-api"]).toContain("/redflags");
    expect(LANDERS["/guides/uk-company-dormant-check"]).toContain("dormant");
    expect(LANDERS["/guides/uk-company-decision-api"]).toContain("/decision");
    expect(LANDERS["/guides/uk-company-alerts-api"]).toContain("/alerts");
    expect(LANDERS["/guides/uk-company-filing-history-api"]).toContain("/filings");
    expect(LANDERS["/guides/uk-company-health-api"]).toContain("/health");
    expect(LANDERS["/guides/uk-company-report-api"]).toContain("/report");
    expect(LANDERS["/guides/uk-company-officers-api"]).toContain("/officers");
    expect(LANDERS["/guides/uk-company-timeline-api"]).toContain("/timeline");
    expect(LANDERS["/guides/uk-company-summary-api"]).toContain("/summary");
    expect(LANDERS["/guides/uk-company-analysis-api"]).toContain("/analysis");
    expect(LANDERS["/guides/uk-company-strengths-api"]).toContain("/strengths");
    expect(LANDERS["/guides/uk-company-active-check"]).toContain("active");
    expect(LANDERS["/guides/uk-company-bulk-csv-api"]).toContain("/bulk-csv");
    expect(LANDERS["/guides/uk-company-psc-api"]).toContain("/psc");
    expect(LANDERS["/guides/uk-company-directors-api"]).toContain("/directors");
    expect(LANDERS["/guides/uk-company-watchlist-csv-api"]).toContain("/watchlist-csv");
    expect(LANDERS["/guides/uk-company-watchlist-report-api"]).toContain("/watchlist-report");
    expect(LANDERS["/guides/uk-company-page-api"]).toContain("/company-page");
    expect(LANDERS["/guides/uk-company-changes-api"]).toContain("/v1/company/changes");
    expect(LANDERS["/use-cases/fintech-kyb-onboarding"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/marketplace-seller-vetting"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/procurement-vendor-screening"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/insurance-underwriting-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/property-landlord-company-check"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/legal-entity-verification"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/bank-account-opening-kyb"]).toContain("/v1/company/risk");
    expect(LANDERS["/compare/kompany-alternative"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/lending-counterparty-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/construction-subcontractor-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/logistics-carrier-vetting"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/trade-credit-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/saas-vendor-risk"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/recruitment-agency-vetting"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/ecommerce-merchant-vetting"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/franchisee-company-check"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/hospitality-supplier-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/facilities-management-vendor"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/healthcare-supplier-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/education-supplier-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/energy-supplier-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/cleaning-contractor-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/manufacturing-supplier-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/charity-grantee-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/waste-management-contractor"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/it-msp-vendor"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/accounting-practice-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/legal-practice-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/security-guarding-contractor"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/catering-supplier-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/pest-control-contractor"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/electrical-contractor-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/plumbing-contractor-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/scaffolding-contractor-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/roofing-contractor-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/fire-protection-contractor-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/painting-decorating-contractor-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/glazing-contractor-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/hvac-contractor-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/landscaping-contractor-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/groundworks-contractor-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/joinery-contractor-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/plastering-contractor-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/tiling-contractor-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/bricklaying-contractor-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/floor-fitting-contractor-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/drylining-contractor-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/carpentry-contractor-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/use-cases/demolition-contractor-screen"]).toContain("/v1/company/risk");
    expect(LANDERS["/guides/uk-company-intelligence-api"]).toContain("/v1/company/risk");
    expect(LANDERS["/guides/uk-counterparty-risk-api"]).toContain("counterparty");
    expect(LANDERS["/guides/uk-company-dissolved-check"]).toContain("dissolved");
    expect(LANDERS["/compare/companies-house-webhook-alternative"]).toContain("/v1/company/changes");
    expect(LANDERS["/guides/uk-company-charges-api"]).toContain("charges");
  });

  it("every lander path is documented in OpenAPI", () => {
    const openapiPaths = new Set(Object.keys(OPENAPI_SPEC.paths));
    for (const path of paths) {
      expect(openapiPaths.has(path), `missing OpenAPI path for ${path}`).toBe(true);
    }
  });

  it("every lander footer links Privacy and Terms", () => {
    for (const path of paths) {
      const html = LANDERS[path]!;
      expect(html, path).toContain('href="/privacy"');
      expect(html, path).toContain('href="/terms"');
    }
  });
});
