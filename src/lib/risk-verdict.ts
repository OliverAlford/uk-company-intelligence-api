// Shared risk-verdict builder for GET /v1/company/risk and bulk screening.
// Keeps one scoring path: assess() + full evidence loaders.

import { assess, companyAgeYears, type Assessment } from "./assess";
import { CH_PUBLIC, type CompaniesHouse } from "./companies-house";
import { buildAccountsMeta, type AccountsMeta } from "./accounts-meta";
import { explainFlag, type ExplainedFlag } from "./flag-explain";
import { loadCharges, loadFilings, loadInsolvency, requireProfile } from "./load";

export const RISK_DISCLAIMER =
  "Register and filing-compliance signals derived from Companies House public data (Open Government Licence v3.0). Not a credit score, not a solvency assessment and not financial advice. Not affiliated with Companies House.";

const NOT_COVERED = [
  "Filed accounts figures (turnover, net assets) are not analysed",
  "Director and PSC networks across other companies are not analysed",
  "County Court Judgments, sanctions and adverse media are not covered",
];

export interface RiskSummary {
  company_name: string;
  company_number: string;
  company_status: string;
  concern: Assessment["concern"];
  action: Assessment["action"];
  headline: string;
  plain_verdict: string;
  coverage: {
    scope: "register_and_filing_signals";
    level: "complete" | "partial";
    checks_run: number;
    checks_total: number;
    not_checked: string[];
    not_assessed: string[];
    checks: { id: string; label: string; status: "ran" | "not_run"; reason?: string }[];
    statement: string;
  };
  freshness: {
    generated_at: string;
    source: "Companies House public register";
    max_data_age_seconds: number;
    statement: string;
  };
}

const CHECK_LABELS: Record<string, string> = {
  register_status: "Register status",
  strike_off_proposal: "Strike-off proposal",
  overdue_accounts: "Overdue accounts",
  overdue_confirmation_statement: "Overdue confirmation statement",
  liquidation_history: "Liquidation history",
  insolvency_cases: "Insolvency cases",
  filing_history_last_100: "Filing history (last 100)",
  filing_history: "Filing history (last 100)",
  charges: "Charges",
  officers_first_page: "Officers (first page)",
  officers: "Officers (first page)",
};
const labelFor = (id: string) => CHECK_LABELS[id] ?? id.replace(/_/g, " ");

export function plainVerdict(args: {
  concern: Assessment["concern"];
  headline: string;
  reasons: string[];
  run: number;
  total: number;
}): string {
  const tail = "Financial position not assessed.";
  if (args.concern === "low") {
    return args.run === args.total
      ? `No register red flags found. ${tail}`
      : `No register red flags found in the ${args.run} of ${args.total} checks that ran. ${tail}`;
  }
  if (args.concern === "not_trading" || args.concern === "not_assessed") return `${args.headline}. ${tail}`;
  const found = args.reasons.slice(0, 2).join("; ");
  return `Register red flags found${found ? `: ${found}` : ""}. ${tail}`;
}

const NOT_ASSESSED = ["financial_statements", "director_psc_networks", "ccj_sanctions_adverse_media"];
const CH_CACHE_MAX_AGE_SECONDS = 3600;

export function buildRiskSummary(args: {
  company: { company_name: string; company_number: string; company_status: string; company_status_detail?: string | null };
  concern: Assessment["concern"];
  action: Assessment["action"];
  headline: string;
  reasons: string[];
  checked: string[];
  notChecked: { check: string; reason?: string }[];
  cacheHits: number;
  now: Date;
}): RiskSummary {
  const run = args.checked.length;
  const total = run + args.notChecked.length;
  const partial = args.notChecked.length > 0;
  const maxAge = args.cacheHits > 0 ? CH_CACHE_MAX_AGE_SECONDS : 0;
  return {
    company_name: args.company.company_name,
    company_number: args.company.company_number,
    company_status: args.company.company_status_detail
      ? `${args.company.company_status} (${args.company.company_status_detail})`
      : args.company.company_status,
    concern: args.concern,
    action: args.action,
    headline: args.headline,
    plain_verdict: plainVerdict({ concern: args.concern, headline: args.headline, reasons: args.reasons, run, total }),
    coverage: {
      scope: "register_and_filing_signals",
      level: partial ? "partial" : "complete",
      checks_run: run,
      checks_total: total,
      not_checked: args.notChecked.map((x) => x.check),
      not_assessed: NOT_ASSESSED,
      checks: [
        ...args.checked.map((id) => ({ id, label: labelFor(id), status: "ran" as const })),
        ...args.notChecked.map((x) => ({
          id: x.check,
          label: labelFor(x.check),
          status: "not_run" as const,
          ...(x.reason ? { reason: x.reason } : {}),
        })),
      ],
      statement: partial
        ? `${run} of ${total} register and filing checks ran. Filed accounts figures are not assessed.`
        : `All ${total} register and filing checks ran. Filed accounts figures are not assessed.`,
    },
    freshness: {
      generated_at: args.now.toISOString(),
      source: "Companies House public register",
      max_data_age_seconds: maxAge,
      statement:
        maxAge > 0
          ? "Register data may be up to 1 hour old (cached from Companies House)."
          : "Register data was read live from Companies House for this request.",
    },
  };
}

export interface RiskVerdictPayload {
  summary: RiskSummary;
  company: {
    company_number: string;
    company_name: string;
    company_status: string;
    company_status_detail: string | null;
    company_type: string | null;
    date_of_creation: string | null;
    date_of_cessation: string | null;
    age_years: number | null;
    jurisdiction: string | null;
    sic_codes: string[];
  };
  verdict: {
    concern: Assessment["concern"];
    action: Assessment["action"];
    headline: string;
    reasons: string[];
  };
  compliance: {
    score: number | null;
    risk: Assessment["risk"];
    recommendation: Assessment["recommendation"];
    confidence: Assessment["confidence"];
    checks: Assessment["checks"];
  };
  accounts: AccountsMeta;
  flags: ExplainedFlag[];
  positives: string[];
  coverage: Record<string, unknown>;
  sources: {
    register_page: string;
    filing_history: string;
    insolvency: string;
    charges: string;
  };
}

/** Raw CH slices already loaded for the verdict — reuse for digestChanges (no extra calls). */
export type RiskLoadBundle = {
  payload: RiskVerdictPayload;
  company: any;
  filings: { items: any[]; total: number | null } | null;
  charges: { items: any[] } | null;
};

export async function loadRiskVerdictBundle(
  ch: CompaniesHouse,
  n: string,
  now: Date
): Promise<RiskLoadBundle> {
  const company = await requireProfile(ch, n);
  const [insolvency, f, charges] = await Promise.all([
    loadInsolvency(ch, company, n),
    loadFilings(ch, n),
    loadCharges(ch, company, n),
  ]);
  const a = assess({ company, insolvency, filings: f ? f.items : null, charges }, now);

  const actionable = a.flags.filter((x) => x.severity !== "info");
  const reasons = actionable.length
    ? actionable.slice(0, 5).map((x) => x.title)
    : a.register.category === "active"
      ? ["No adverse register or filing signals found in the data examined"]
      : [`Register status is ${a.register.status}`];

  const positives: string[] = a.register.category === "active" ? a.strengths : [];

  const payload: RiskVerdictPayload = {
    summary: buildRiskSummary({
      company,
      concern: a.concern,
      action: a.action,
      headline: a.headline,
      reasons,
      checked: a.coverage.checked,
      notChecked: a.coverage.not_checked,
      cacheHits: ch.cacheHits,
      now,
    }),
    company: {
      company_number: company.company_number,
      company_name: company.company_name,
      company_status: company.company_status,
      company_status_detail: company.company_status_detail ?? null,
      company_type: company.type ?? null,
      date_of_creation: company.date_of_creation ?? null,
      date_of_cessation: company.date_of_cessation ?? null,
      age_years: companyAgeYears(company.date_of_creation, now),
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
    accounts: buildAccountsMeta(company, f ? f.items : null, now),
    flags: a.flags.map((fl) => explainFlag(fl, n)),
    positives,
    coverage: {
      ...a.coverage,
      filings_examined: f ? f.items.length : 0,
      not_covered: NOT_COVERED,
      upstream_calls: ch.calls,
      cache_hits: ch.cacheHits,
    },
    sources: {
      register_page: `${CH_PUBLIC}/company/${n}`,
      filing_history: `${CH_PUBLIC}/company/${n}/filing-history`,
      insolvency: `${CH_PUBLIC}/company/${n}/insolvency`,
      charges: `${CH_PUBLIC}/company/${n}/charges`,
    },
  };

  return {
    payload,
    company,
    filings: f,
    charges: charges ? { items: charges.items } : null,
  };
}

export async function loadRiskVerdict(
  ch: CompaniesHouse,
  n: string,
  now: Date
): Promise<RiskVerdictPayload> {
  const { payload } = await loadRiskVerdictBundle(ch, n, now);
  return payload;
}
