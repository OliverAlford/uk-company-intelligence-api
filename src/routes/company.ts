// Single-company routes. Each route fetches only the Companies House
// resources it needs, and all scoring comes from assess().

import { assess, healthView, companyAgeYears, Facts } from "../lib/assess";
import { escapeHtml, json, errorJson } from "../lib/http";
import {
  requireProfile,
  loadInsolvency,
  loadFilings,
  loadOfficers,
  loadPsc,
  failureResponse,
  HttpError,
} from "../lib/load";
import type { Ctx } from "./context";

const SIC_MAP: Record<string, string> = {
  "47110": "Retail sale in non-specialised stores",
  "62020": "Information technology consultancy activities",
  "62012": "Business and domestic software development",
  "70100": "Activities of head offices",
  "82990": "Other business support services",
  "64209": "Activities of other holding companies",
};

const FILING_LABELS: Record<string, string> = {
  "accounts-with-accounts-type-full": "Annual accounts filed",
  "accounts-with-accounts-type-group": "Annual accounts filed",
  "accounts-with-accounts-type-micro-entity": "Annual accounts filed",
  "accounts-with-accounts-type-total-exemption-full": "Annual accounts filed",
  "accounts-with-accounts-type-small": "Annual accounts filed",
  "accounts-with-accounts-type-dormant": "Dormant accounts filed",
  "confirmation-statement-with-no-updates": "Confirmation statement filed",
  "confirmation-statement-with-updates": "Confirmation statement filed",
  "appoint-person-director-company-with-name-date": "Director appointed",
  "termination-director-company-with-name-termination-date": "Director resigned",
  "change-registered-office-address-company-with-date-old-address-new-address": "Registered office changed",
  "change-sail-address-company-with-old-address-new-address": "SAIL address changed",
  "appoint-corporate-secretary-company-with-name-date": "Company secretary appointed",
  "termination-secretary-company-with-name-termination-date": "Company secretary resigned",
  "capital-cancellation-shares": "Share cancellation",
  "capital-return-purchase-own-shares": "Share buyback",
  resolution: "Company resolution filed",
  "gazette-notice-compulsory": "First Gazette notice for compulsory strike-off",
  "gazette-notice-voluntary": "First Gazette notice for voluntary strike-off",
  "gazette-dissolved-compulsory": "Dissolved (compulsory strike-off)",
  "gazette-dissolved-voluntary": "Dissolved (voluntary strike-off)",
  "dissolution-application-strike-off-company": "Application to strike off",
  "liquidation-compulsory-winding-up-order": "Winding-up order",
  "liquidation-compulsory-appointment-liquidator": "Liquidator appointed (compulsory)",
};

export function filingLabel(description: string | undefined): string {
  return (description && FILING_LABELS[description]) || description || "Filing";
}

function mapOfficer(o: any) {
  return {
    name: o.name,
    role: o.officer_role,
    appointed_on: o.appointed_on ?? null,
    resigned_on: o.resigned_on || null,
  };
}

async function core(ctx: Ctx) {
  const company = await requireProfile(ctx.ch, ctx.number);
  const insolvency = await loadInsolvency(ctx.ch, company, ctx.number);
  return { company, insolvency };
}

// ---------------- routes ----------------

export async function summary(ctx: Ctx) {
  const company = await requireProfile(ctx.ch, ctx.number);
  return json({
    company_name: company.company_name,
    company_number: company.company_number,
    company_status: company.company_status,
    date_of_creation: company.date_of_creation,
    jurisdiction: company.jurisdiction,
    sic_codes: company.sic_codes ?? null,
    previous_company_names: company.previous_company_names ?? [],
  });
}

async function listOr404(ctx: Ctx, r: { items: any[]; total: number | null } | null, resource: string) {
  if (r === null) {
    return errorJson(502, "upstream_unavailable", `Companies House ${resource} could not be retrieved.`, {
      company_number: ctx.number,
    });
  }
  return null;
}

export async function filings(ctx: Ctx) {
  const r = await loadFilings(ctx.ch, ctx.number);
  const err = await listOr404(ctx, r, "filing history");
  if (err) return err;
  if (r!.items.length === 0) await requireProfile(ctx.ch, ctx.number); // 404 if the company does not exist
  return json(
    r!.items.slice(0, 20).map((item: any) => ({ date: item.date, category: item.category, description: item.description }))
  );
}

export async function health(ctx: Ctx) {
  const { company, insolvency } = await core(ctx);
  const a = assess({ company, insolvency }, ctx.now);
  return json({ company: company.company_name, company_status: company.company_status, ...healthView(a) });
}

function analysisSummaryText(company: any, a: ReturnType<typeof assess>, now: Date) {
  const age = companyAgeYears(company.date_of_creation, now);
  const passed = a.checks.filter((c) => c.passed === true).length;
  const prev = company.previous_company_names?.length
    ? `Previous company names include ${company.previous_company_names.map((p: any) => p.name).join(", ")}. `
    : "";
  return (
    `${company.company_name} has register status ${company.company_status}. ` +
    (a.score !== null
      ? `Filing compliance score is ${a.score} out of 100 (${passed} of ${a.checks_checked} checks passed${
          a.checks_not_checked ? `, ${a.checks_not_checked} not checked` : ""
        }). Risk: ${a.risk}. `
      : "No filing compliance score is produced, because the company is not active on the register. ") +
    a.checks.map((c) => `${c.detail}.`).join(" ") +
    " " +
    prev +
    (age === null ? "Company age is not available." : `Company was incorporated ${age} years ago.`)
  );
}

export async function analysis(ctx: Ctx) {
  const { company, insolvency } = await core(ctx);
  const a = assess({ company, insolvency }, ctx.now);
  return json({
    company: company.company_name,
    company_status: company.company_status,
    ...healthView(a),
    summary: analysisSummaryText(company, a, ctx.now),
  });
}

export async function alerts(ctx: Ctx) {
  const { company, insolvency } = await core(ctx);
  const f = await loadFilings(ctx.ch, ctx.number);
  const a = assess({ company, insolvency, filings: f ? f.items : null }, ctx.now);
  return json({
    company: company.company_name,
    company_status: company.company_status,
    alerts: a.alerts,
    ...(f === null ? { data_unavailable: ["filing_history"] } : {}),
  });
}

export async function officers(ctx: Ctx) {
  const page = Math.max(1, parseInt(ctx.url.searchParams.get("page") || "1", 10) || 1);
  const per = Math.min(100, Math.max(1, parseInt(ctx.url.searchParams.get("items_per_page") || "20", 10) || 20));
  const r = await loadOfficers(ctx.ch, ctx.number, (page - 1) * per, per);
  const err = await listOr404(ctx, r, "officers");
  if (err) return err;
  if (r!.items.length === 0 && page === 1) await requireProfile(ctx.ch, ctx.number);
  return json({
    total: r!.total,
    page,
    items_per_page: per,
    officers: r!.items.map((o: any) => ({
      name: o.name,
      role: o.officer_role,
      appointed_on: o.appointed_on,
      resigned_on: o.resigned_on || null,
    })),
  });
}

async function officerLists(ctx: Ctx) {
  const r = await loadOfficers(ctx.ch, ctx.number);
  if (r === null) return null;
  const all = r.items.map(mapOfficer);
  return {
    raw: r.items,
    total: r.total,
    current_directors: all.filter((o) => o.role === "director" && o.resigned_on === null),
    resigned_directors: all.filter((o) => o.role === "director" && o.resigned_on !== null),
  };
}

export async function directors(ctx: Ctx) {
  const lists = await officerLists(ctx);
  if (lists === null) {
    return errorJson(502, "upstream_unavailable", "Companies House officers could not be retrieved.", { company_number: ctx.number });
  }
  if (lists.raw.length === 0) await requireProfile(ctx.ch, ctx.number);
  return json({
    current_directors: lists.current_directors,
    resigned_directors: lists.resigned_directors,
    officers_examined: lists.raw.length,
    officers_total: lists.total,
  });
}

export async function psc(ctx: Ctx) {
  const r = await loadPsc(ctx.ch, ctx.number);
  const err = await listOr404(ctx, r, "persons with significant control");
  if (err) return err;
  if (r!.items.length === 0) await requireProfile(ctx.ch, ctx.number);
  const pscs = r!.items.map((p: any) => ({
    name: p.name,
    kind: p.kind,
    notified_on: p.notified_on ?? null,
    ceased_on: p.ceased_on ?? null,
  }));
  return json({ total: pscs.length, total_results: r!.total, pscs });
}

export async function timeline(ctx: Ctx) {
  const company = await requireProfile(ctx.ch, ctx.number);
  const [f, p, o] = await Promise.all([
    loadFilings(ctx.ch, ctx.number),
    loadPsc(ctx.ch, ctx.number),
    officerLists(ctx),
  ]);
  const events: { date: string; event: string }[] = [];
  if (company.date_of_creation) events.push({ date: company.date_of_creation, event: "Company incorporated" });
  for (const x of p?.items ?? []) if (x.notified_on) events.push({ date: x.notified_on, event: `${x.name} became a person with significant control` });
  for (const d of o?.current_directors ?? []) if (d.appointed_on) events.push({ date: d.appointed_on, event: `${d.name} appointed director` });
  for (const x of (f?.items ?? []).slice(0, 25)) if (x.date) events.push({ date: x.date, event: filingLabel(x.description) });
  events.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const unavailable = [f === null && "filing_history", p === null && "psc", o === null && "officers"].filter(Boolean);
  return json({
    company_name: company.company_name,
    company_number: company.company_number,
    timeline: events,
    ...(unavailable.length ? { data_unavailable: unavailable } : {}),
  });
}

async function scoredWithOfficers(ctx: Ctx) {
  const { company, insolvency } = await core(ctx);
  const [f, o] = await Promise.all([loadFilings(ctx.ch, ctx.number), loadOfficers(ctx.ch, ctx.number)]);
  const a = assess({ company, insolvency, filings: f ? f.items : null, officers: o ? o.items : null }, ctx.now);
  return { company, a };
}

export async function redflags(ctx: Ctx) {
  const { company, a } = await scoredWithOfficers(ctx);
  return json({
    company_name: company.company_name,
    company_number: company.company_number,
    redflags: a.redflags.length ? a.redflags : ["No red flags identified"],
  });
}

export async function strengths(ctx: Ctx) {
  const { company, insolvency } = await core(ctx);
  const a = assess({ company, insolvency }, ctx.now);
  return json({
    company_name: company.company_name,
    company_number: company.company_number,
    strengths: a.strengths.length ? a.strengths : ["No notable strengths identified"],
  });
}

export async function decision(ctx: Ctx) {
  const { company, a } = await scoredWithOfficers(ctx);
  return json({
    company_name: company.company_name,
    company_number: company.company_number,
    decision: a.recommendation,
    confidence: a.confidence,
    risk: a.risk,
    score: a.score,
    register_category: a.register.category,
    strengths: a.strengths,
    redflags: a.redflags,
  });
}

// ---------------- report (and its HTML view) ----------------

function daysUntil(date: string | undefined, now: Date) {
  return date ? Math.ceil((new Date(date).getTime() - now.getTime()) / 86_400_000) : null;
}
function urgency(d: number | null) {
  return d === null ? null : d < 30 ? "High" : d < 90 ? "Medium" : "Low";
}

export async function buildReport(ctx: Ctx) {
  const { company, insolvency } = await core(ctx);
  const [f, o, p] = await Promise.all([
    loadFilings(ctx.ch, ctx.number),
    officerLists(ctx),
    loadPsc(ctx.ch, ctx.number),
  ]);
  const facts: Facts = { company, insolvency, filings: f ? f.items : null, officers: o ? o.raw : null };
  const a = assess(facts, ctx.now);
  const now = ctx.now;
  const age = companyAgeYears(company.date_of_creation, now);
  const current = o?.current_directors ?? [];
  const resigned = o?.resigned_directors ?? [];
  const prevCount = company.previous_company_names?.length ?? 0;
  const accDays = daysUntil(company.accounts?.next_due, now);
  const csDays = daysUntil(company.confirmation_statement?.next_due, now);

  const summary = {
    company_name: company.company_name,
    company_number: company.company_number,
    company_status: company.company_status,
    company_status_detail: company.company_status_detail ?? null,
    company_type: company.type,
    can_file: company.can_file,
    next_accounts_due: company.accounts?.next_due,
    days_until_accounts_due: accDays,
    days_until_confirmation_statement_due: csDays,
    accounts_filing_urgency: urgency(accDays),
    confirmation_statement_urgency: urgency(csDays),
    next_confirmation_statement_due: company.confirmation_statement?.next_due,
    date_of_creation: company.date_of_creation,
    company_age_years: age,
    jurisdiction: company.jurisdiction,
    registered_office: company.registered_office_address
      ? [
          company.registered_office_address.address_line_1,
          company.registered_office_address.address_line_2,
          company.registered_office_address.locality,
          company.registered_office_address.postal_code,
        ]
          .filter(Boolean)
          .join(", ")
      : null,
    sic_codes: company.sic_codes,
    previous_company_names: company.previous_company_names ?? [],
    monitoring_signals: {
      company_status: company.company_status,
      accounts_overdue: company.accounts?.overdue === true,
      confirmation_statement_overdue: company.confirmation_statement?.overdue === true,
      insolvency_cases: insolvency.checked ? insolvency.cases.length : null,
      has_been_liquidated: company.has_been_liquidated === true,
      current_director_count: current.length,
      resigned_director_count: resigned.length,
    },
    primary_business: company.sic_codes?.length
      ? SIC_MAP[company.sic_codes[0]] ?? "Business classification unavailable"
      : "Business classification unavailable",
  };

  const seen = new Set<string>();
  const recent_filings = (f?.items ?? [])
    .map((x: any) => ({ date: x.date, event: filingLabel(x.description) }))
    .filter((x: any) => (seen.has(x.event) ? false : (seen.add(x.event), true)))
    .slice(0, 5);

  const ageLine = age === null ? "Company age is not available." : `Company was incorporated ${age} years ago.`;
  const snapshot =
    a.score !== null
      ? `${company.company_name} is a ${company.type} with ${a.concern} concern on register and filing checks. ` +
        (prevCount ? `The company has operated under ${prevCount} previous name${prevCount === 1 ? "" : "s"}. ` : "") +
        ageLine
      : `${company.company_name} is a ${company.type} whose register status is ${company.company_status}, so no filing compliance score is produced. ` +
        (prevCount ? `The company has operated under ${prevCount} previous name${prevCount === 1 ? "" : "s"}. ` : "") +
        ageLine;

  const insights: string[] = [];
  if (a.register.category === "active") insights.push("Company is active on the Companies House register.");
  else insights.push(`Company status is ${company.company_status}.`);
  if (a.risk === "Low") insights.push("Company shows strong filing compliance.");
  if (a.alerts.length === 1 && a.alerts[0] === "No current alerts") insights.push("No warning indicators detected.");
  if (prevCount > 0) insights.push(`Company has changed its name ${prevCount} time${prevCount === 1 ? "" : "s"}.`);
  for (const fl of a.flags) if (fl.severity === "critical" || fl.severity === "high") insights.push(fl.title + ".");
  if (age !== null && age >= 10) insights.push(`Incorporated ${age} years ago.`);
  if (current.length >= 8) insights.push("Large board of directors identified.");

  const director_turnover = {
    current: current.length,
    resigned: resigned.length,
    turnover_ratio: current.length > 0 ? Number((resigned.length / current.length).toFixed(2)) : null,
  };

  const unavailable = [f === null && "filing_history", o === null && "officers", p === null && "psc"].filter(Boolean);

  return {
    a,
    company,
    current,
    recent: (f?.items ?? []).slice(0, 5),
    report: {
      generated_at: now.toISOString(),
      snapshot,
      verdict: {
        traffic_light: a.traffic_light,
        headline: a.headline,
        reason:
          a.score === null
            ? `Register status is ${company.company_status}`
            : a.flags.find((x) => x.severity !== "info")?.title ?? "No adverse filing indicators were identified.",
        risk: a.risk,
        recommendation: a.recommendation,
        concern: a.concern,
        action: a.action,
      },
      company_story: [
        `${company.company_name} was incorporated on ${company.date_of_creation}.`,
        prevCount > 0 ? `The company has operated under ${prevCount} previous name${prevCount === 1 ? "" : "s"}.` : null,
        current.length > 0 ? `${current.length} current director${current.length === 1 ? " is" : "s are"} recorded.` : null,
        company.previous_company_names?.length ? `The most recent previous name was ${company.previous_company_names[0].name}.` : null,
      ].filter(Boolean),
      director_turnover,
      insights,
      summary,
      health: healthView(a),
      analysis: { summary: analysisSummaryText(company, a, now) },
      alerts: a.alerts,
      flags: a.flags,
      recent_filings,
      key_people: current.slice(0, 5),
      current_directors: current.slice(0, 20),
      resigned_directors: resigned.slice(0, 20),
      pscs: (p?.items ?? []).map((x: any) => ({
        name: x.name,
        kind: x.kind,
        notified_on: x.notified_on ?? null,
        ceased_on: x.ceased_on ?? null,
      })),
      ...(unavailable.length ? { data_unavailable: unavailable } : {}),
    },
  };
}

export async function report(ctx: Ctx) {
  const r = await buildReport(ctx);
  return json(r.report);
}

export async function companyPage(ctx: Ctx) {
  let r;
  try {
    r = await buildReport(ctx);
  } catch (e) {
    if (e instanceof HttpError) {
      const status = e.response.status;
      return new Response(
        page(
          "Company not available",
          `<p>${status === 404 ? "No company with that number was found on the Companies House register." : "Company data is temporarily unavailable. Please try again shortly."}</p><p><a href="/">Back to search</a></p>`
        ),
        { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } }
      );
    }
    throw e;
  }
  const { a, company, report: rep } = r;
  const e = escapeHtml;
  const li = (xs: string[]) => (xs.length ? xs.map((x) => `<li>${e(x)}</li>`).join("") : "<li>None</li>");
  const body = `
<p><a href="/">&larr; Search another company</a></p>
<section class="card">
  <h1>${e(company.company_name)}</h1>
  <div class="verdict v-${e(a.traffic_light.toLowerCase())}">
    <h2>${e(a.headline)}</h2>
    <p>Company status: <strong>${e(company.company_status)}</strong> &middot; Concern: <strong>${e(a.concern.replace(/_/g, " "))}</strong> &middot; Recommended action: <strong>${e(a.action.replace(/_/g, " "))}</strong></p>
    <p class="small">Coverage: ${e(a.coverage.checked.length)} of ${e(a.coverage.checked.length + a.coverage.not_checked.length)} register and filing checks ran; filed accounts figures are not assessed. Checked ${e(rep.generated_at)} from the Companies House register (data may be up to 1 hour old).</p>
    <p><a href="/report?number=${e(company.company_number)}">Full JSON report</a> &middot; <a href="/v1/company/risk?number=${e(company.company_number)}">Risk verdict (JSON)</a></p>
  </div>
  <ul>
    <li>Company number: ${e(company.company_number)}</li>
    <li>Status: ${e(company.company_status)}</li>
    <li>Incorporated: ${e(company.date_of_creation ?? "Unknown")}</li>
    <li>Jurisdiction: ${e(company.jurisdiction ?? "Unknown")}</li>
  </ul>
</section>
<section class="card"><h2>Flags</h2><ul>${
    a.flags.length ? a.flags.map((f) => `<li><strong>${e(f.severity)}</strong>: ${e(f.title)}</li>`).join("") : "<li>No flags</li>"
  }</ul></section>
<section class="card"><h2>Strengths</h2><ul>${li(a.strengths)}</ul></section>
<section class="card"><h2>Red flags</h2><ul>${li(a.redflags)}</ul></section>
<section class="card"><h2>Current directors</h2><ul>${li(
    r.current.map((d: any) => `${d.name} (appointed ${d.appointed_on ?? "unknown"})`)
  )}</ul></section>
<section class="card"><h2>Recent filings</h2><ul>${li(rep.recent_filings.map((x: any) => `${x.date ?? ""} - ${x.event}`))}</ul></section>
<p class="small">Source: Companies House public register, Open Government Licence v3.0. Register and filing-compliance signals only; not a credit assessment and not financial advice.</p>`;
  return new Response(page(`${company.company_name} | UK Company Intelligence`, body), {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=300" },
  });
}

function page(title: string, body: string) {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<style>body{font-family:system-ui,Arial,sans-serif;max-width:960px;margin:32px auto;padding:0 20px;background:#f5f7fa;color:#172338}
.card{background:#fff;padding:20px 24px;border-radius:12px;margin-bottom:16px;box-shadow:0 1px 4px rgba(0,0,0,.08)}
.verdict{padding:14px 16px;border-radius:8px;margin:12px 0}.v-green{background:#f0fdf4;border:1px solid #86efac}.v-amber{background:#fffbeb;border:1px solid #fcd34d}
.v-red{background:#fef2f2;border:1px solid #fca5a5}.v-grey{background:#f1f5f9;border:1px solid #cbd5e1}.small{font-size:13px;color:#526177}</style>
</head><body>${body}</body></html>`;
}

export function invalidNumber(raw: string | null) {
  return errorJson(400, raw ? "invalid_company_number" : "missing_company_number",
    raw
      ? "Company numbers are 8 characters: digits, or a 2-letter prefix and 6 digits (e.g. 00445790, SC123456)."
      : "This endpoint needs a company number, e.g. ?number=00445790. Use /search?q=name to find one.");
}

export { failureResponse };
