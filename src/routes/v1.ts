// GET /v1/company/risk: one evidence-linked counterparty verdict.
// GET /v1/company/changes: material register/filing changes since a date.
// Both use 2-4 Companies House calls and the same load helpers.

import { assess, companyAgeYears } from "../lib/assess";
import { digestChanges, parseSince } from "../lib/changes";
import { CH_PUBLIC } from "../lib/companies-house";
import { errorJson, json } from "../lib/http";
import { loadCharges, loadFilings, loadInsolvency, requireProfile } from "../lib/load";
import type { Ctx } from "./context";

export const DISCLAIMER =
  "Register and filing-compliance signals derived from Companies House public data (Open Government Licence v3.0). Not a credit score, not a solvency assessment and not financial advice. Not affiliated with Companies House.";

export async function companyRisk(ctx: Ctx) {
  const n = ctx.number;
  const company = await requireProfile(ctx.ch, n);
  const [insolvency, f, charges] = await Promise.all([
    loadInsolvency(ctx.ch, company, n),
    loadFilings(ctx.ch, n),
    loadCharges(ctx.ch, company, n),
  ]);
  const a = assess({ company, insolvency, filings: f ? f.items : null, charges }, ctx.now);

  const actionable = a.flags.filter((x) => x.severity !== "info");
  const reasons = actionable.length
    ? actionable.slice(0, 5).map((x) => x.title)
    : a.register.category === "active"
    ? ["No adverse register or filing signals found in the data examined"]
    : [`Register status is ${a.register.status}`];

  const positives: string[] = a.register.category === "active" ? a.strengths : [];

  return json({
    api_version: "1",
    generated_at: ctx.now.toISOString(),
    company: {
      company_number: company.company_number,
      company_name: company.company_name,
      company_status: company.company_status,
      company_status_detail: company.company_status_detail ?? null,
      company_type: company.type ?? null,
      date_of_creation: company.date_of_creation ?? null,
      date_of_cessation: company.date_of_cessation ?? null,
      age_years: companyAgeYears(company.date_of_creation, ctx.now),
      jurisdiction: company.jurisdiction ?? null,
      sic_codes: company.sic_codes ?? [],
    },
    verdict: {
      concern: a.concern,
      action: a.action,
      headline: a.headline,
      reasons,
    },
    compliance: {
      score: a.score,
      risk: a.risk,
      recommendation: a.recommendation,
      confidence: a.confidence,
      checks: a.checks,
    },
    flags: a.flags,
    positives,
    coverage: {
      ...a.coverage,
      filings_examined: f ? f.items.length : 0,
      not_covered: [
        "Filed accounts figures (turnover, net assets) are not analysed",
        "Director and PSC networks across other companies are not analysed",
        "County Court Judgments, sanctions and adverse media are not covered",
      ],
      upstream_calls: ctx.ch.calls,
      cache_hits: ctx.ch.cacheHits,
    },
    sources: {
      register_page: `${CH_PUBLIC}/company/${n}`,
      filing_history: `${CH_PUBLIC}/company/${n}/filing-history`,
      insolvency: `${CH_PUBLIC}/company/${n}/insolvency`,
      charges: `${CH_PUBLIC}/company/${n}/charges`,
    },
    disclaimer: DISCLAIMER,
  });
}

export async function companyChanges(ctx: Ctx) {
  const parsed = parseSince(ctx.url.searchParams.get("since"), ctx.now);
  if ("error" in parsed) {
    return errorJson(400, "invalid_since", parsed.error, { docs: "/openapi.json" });
  }
  const n = ctx.number;
  const company = await requireProfile(ctx.ch, n);
  const [f, charges] = await Promise.all([loadFilings(ctx.ch, n), loadCharges(ctx.ch, company, n)]);
  const digest = digestChanges({
    company,
    filings: f ? f.items : null,
    charges: charges ? { items: charges.items } : null,
    since: parsed.since,
    now: ctx.now,
  });

  const by_severity = { critical: 0, high: 0, medium: 0, info: 0 };
  for (const c of digest.changes) by_severity[c.severity]++;

  return json({
    api_version: "1",
    generated_at: ctx.now.toISOString(),
    company: {
      company_number: company.company_number,
      company_name: company.company_name,
      company_status: company.company_status,
      company_status_detail: company.company_status_detail ?? null,
    },
    since: parsed.since,
    window: { from: parsed.since, to: ctx.now.toISOString().slice(0, 10) },
    changes: digest.changes,
    summary: { total: digest.changes.length, by_severity },
    coverage: {
      ...digest.coverage,
      not_covered: [
        "Filed accounts figures are not analysed",
        "Director and PSC networks across other companies are not walked",
        "County Court Judgments, sanctions and adverse media are not covered",
      ],
      upstream_calls: ctx.ch.calls,
      cache_hits: ctx.ch.cacheHits,
    },
    sources: {
      register_page: `${CH_PUBLIC}/company/${n}`,
      filing_history: `${CH_PUBLIC}/company/${n}/filing-history`,
      charges: `${CH_PUBLIC}/company/${n}/charges`,
    },
    disclaimer: DISCLAIMER,
  });
}
