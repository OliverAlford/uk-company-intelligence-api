// Multi-company routes: /compare, /bulk, /watchlist and CSV/report variants.
// Numbers are validated and de-duplicated, invalid ones are reported (not
// silently dropped), size and concurrency are capped, and every company is
// scored by the same assess() function as /health.

import { assess } from "../lib/assess";
import { CompaniesHouse } from "../lib/companies-house";
import { csvCell, errorJson, json } from "../lib/http";
import { failureResponse, HttpError, loadInsolvency, mapLimit } from "../lib/load";
import { parseNumberList, ParsedNumberList } from "../lib/numbers";

export const BATCH_LIMIT = 20;
const CONCURRENCY = 4;

interface Screened {
  company_name: string;
  company_number: string;
  company_status: string;
  score: number | null;
  risk: string;
  recommendation: string;
  concern: string;
  action: string;
  flags: string[];
  _company: any;
}

interface ScreenResult {
  results: Screened[];
  not_found: string[];
  errors: { company_number: string; code: string }[];
}

function parseOrError(raw: string | null, min: number): { list: ParsedNumberList } | { error: Response } {
  const list = parseNumberList(raw);
  if (list.total_supplied === 0 || list.valid.length + list.invalid.length < min) {
    return {
      error: errorJson(400, "missing_numbers", min > 1 ? "Provide at least two company numbers." : "Provide at least one company number.", {
        example: "?numbers=00445790,03977902",
      }),
    };
  }
  if (list.valid.length > BATCH_LIMIT) {
    return {
      error: errorJson(400, "too_many_numbers", `At most ${BATCH_LIMIT} unique company numbers per request.`, {
        limit: BATCH_LIMIT,
        supplied_unique: list.valid.length,
      }),
    };
  }
  if (list.valid.length === 0) {
    return { error: errorJson(400, "invalid_company_number", "No valid company numbers supplied.", { invalid: list.invalid }) };
  }
  return { list };
}

async function screen(ch: CompaniesHouse, numbers: string[], now: Date): Promise<ScreenResult> {
  const not_found: string[] = [];
  const errors: { company_number: string; code: string }[] = [];
  const out = await mapLimit(numbers, CONCURRENCY, async (n) => {
    const r = await ch.profile(n);
    if (!r.ok) {
      if (r.kind === "rate_limited" || r.kind === "not_configured") throw new HttpError(failureResponse(r));
      if (r.kind === "not_found") not_found.push(n);
      else errors.push({ company_number: n, code: r.kind });
      return null;
    }
    const company = r.data;
    const insolvency = await loadInsolvency(ch, company, n);
    const a = assess({ company, insolvency }, now);
    const s: Screened = {
      company_name: company.company_name,
      company_number: company.company_number,
      company_status: company.company_status,
      score: a.score,
      risk: a.risk,
      recommendation: a.recommendation,
      concern: a.concern,
      action: a.action,
      flags: a.flags.filter((x) => x.severity !== "info").map((x) => x.code),
      _company: company,
    };
    return s;
  });
  return { results: out.filter(Boolean) as Screened[], not_found, errors };
}

const RANK: Record<string, number> = { "Not assessed": 4, High: 3, Medium: 2, Low: 1 };

function portfolio(results: Screened[]) {
  const low = results.filter((c) => c.risk === "Low").length;
  const medium = results.filter((c) => c.risk === "Medium").length;
  const high = results.filter((c) => c.risk === "High").length;
  const notAssessed = results.filter((c) => c.risk === "Not assessed").length;
  const insights: string[] = [];
  if (notAssessed > 0)
    insights.push(
      `${notAssessed} compan${notAssessed === 1 ? "y is" : "ies are"} not active on the register (e.g. liquidation or dissolved) and ${notAssessed === 1 ? "was" : "were"} not scored`
    );
  if (high > 0) insights.push(`${high} high-risk compan${high === 1 ? "y requires" : "ies require"} investigation`);
  if (medium > 0) insights.push(`${medium} medium-risk compan${medium === 1 ? "y requires" : "ies require"} review`);
  if (results.length > 0 && low === results.length) insights.push("All screened companies are low risk");
  const sorted = [...results].sort((a, b) => (RANK[b.risk] ?? 0) - (RANK[a.risk] ?? 0));
  return { low, medium, high, notAssessed, insights, sorted };
}

function publicRow(s: Screened) {
  const { _company, ...rest } = s;
  return rest;
}

function meta(list: ParsedNumberList, r: ScreenResult) {
  return {
    invalid: list.invalid,
    not_found: r.not_found,
    errors: r.errors,
    duplicates_removed: list.duplicates,
    limit: BATCH_LIMIT,
  };
}


export async function bulk(url: URL, ch: CompaniesHouse, now: Date, name?: string) {
  const p = parseOrError(url.searchParams.get("numbers"), 1);
  if ("error" in p) return p.error;
  const r = await screen(ch, p.list.valid, now);
  const pf = portfolio(r.results);
  return json({
    ...(name ? { watchlist_name: name } : {}),
    assessment_depth: "light",
    assessment_note:
      "Light triage (profile + insolvency). For full-evidence flags/filings/charges use POST|GET /v1/company/risk/bulk (max 10) or /tools/bulk-screen. Poll /v1/company/changes per company for monitoring.",
    total_companies: r.results.length,
    low_risk: pf.low,
    medium_risk: pf.medium,
    high_risk: pf.high,
    not_assessed: pf.notAssessed,
    portfolio_insights: pf.insights,
    companies: pf.sorted.map(publicRow),
    ...meta(p.list, r),
  });
}

export async function bulkCsv(url: URL, ch: CompaniesHouse, now: Date, filename: string) {
  const p = parseOrError(url.searchParams.get("numbers"), 1);
  if ("error" in p) return p.error;
  const r = await screen(ch, p.list.valid, now);
  const rows: unknown[][] = [
    ["Company", "Number", "Status", "Concern", "Score", "Risk", "Recommendation", "Flags", "Suggested_action"],
  ];
  for (const s of r.results) {
    const flags = (s.flags || []).slice(0, 8).join("; ");
    const action =
      s.risk === "High" || s.concern === "severe"
        ? "escalate"
        : s.risk === "Medium" || s.concern === "elevated" || s.concern === "high"
          ? "review"
          : s.risk === "Not assessed"
            ? "escalate"
            : "monitor";
    rows.push([
      s.company_name,
      s.company_number,
      s.company_status,
      s.concern ?? "",
      s.score ?? "",
      s.risk,
      s.recommendation,
      flags,
      action,
    ]);
  }
  for (const n of r.not_found) rows.push(["", n, "not_found", "", "", "", "", "", "review"]);
  for (const e of r.errors) rows.push(["", e.company_number, "error", "", "", "", "", "", "review"]);
  for (const n of p.list.invalid) rows.push(["", n, "invalid_number", "", "", "", "", "", "note"]);
  const csv = rows.map((row) => row.map(csvCell).join(",")).join("\n");
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}

export async function compare(url: URL, ch: CompaniesHouse, now: Date) {
  const p = parseOrError(url.searchParams.get("numbers"), 2);
  if ("error" in p) return p.error;
  const r = await screen(ch, p.list.valid, now);
  return json({
    companies: r.results.map((s) => {
      const c = s._company;
      return {
        company_name: c.company_name,
        company_number: c.company_number,
        company_status: c.company_status,
        company_type: c.type,
        date_of_creation: c.date_of_creation,
        company_age_years: c.date_of_creation
          ? Math.floor((now.getTime() - new Date(c.date_of_creation).getTime()) / (365.25 * 86_400_000))
          : null,
        jurisdiction: c.jurisdiction,
        can_file: c.can_file,
        accounts_overdue: c.accounts?.overdue === true,
        confirmation_statement_overdue: c.confirmation_statement?.overdue === true,
        score: s.score,
        risk: s.risk,
        recommendation: s.recommendation,
        concern: s.concern,
        action: s.action,
        flags: s.flags,
      };
    }),
    ...meta(p.list, r),
  });
}

export async function watchlistReport(url: URL) {
  const p = parseOrError(url.searchParams.get("numbers"), 1);
  if ("error" in p) return p.error;
  const nums = p.list.valid.join(",");
  return json({
    watchlist_name: "Default Watchlist",
    company_count: p.list.valid.length,
    watchlist_url: "/watchlist?numbers=" + nums,
    csv_url: "/watchlist-csv?numbers=" + nums,
    invalid: p.list.invalid,
    generated_at: new Date().toISOString(),
  });
}
