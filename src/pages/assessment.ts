// Printable single-company assessment (served at /company/:number).
// Everything is HTML-escaped; links are restricted to the Companies House public site.

import { escapeHtml as e } from "../lib/http";
import { CH_PUBLIC } from "../lib/companies-house";
import type { RiskVerdictPayload } from "../lib/risk-verdict";

export interface AssessmentChange {
  severity: string;
  observed_on: string | null;
  category: string;
  title: string;
  why_material: string;
}

export interface AssessmentInput {
  payload: RiskVerdictPayload;
  changes: AssessmentChange[];
  changesTotal: number;
  since: string;
  directors: string[];
  recentFilings: string[];
  incorporated: string | null;
  jurisdiction: string | null;
}

const ACTION: Record<string, string> = { standard_checks: "Standard checks", review: "Review", escalate: "Escalate" };
const human = (s: string) => s.replace(/_/g, " ");

function safeLink(url: string, label: string): string {
  return url.startsWith(CH_PUBLIC + "/")
    ? `<a href="${e(url)}" rel="noopener noreferrer" target="_blank">${e(label)}</a>`
    : e(label);
}

function evidenceRows(f: RiskVerdictPayload["flags"][number]): string {
  return f.evidence
    .map((ev) => {
      const bits = [ev.source.replace(/-/g, " ")];
      if (ev.field) bits.push(human(ev.field) + (ev.value != null && typeof ev.value !== "object" ? `: ${ev.value}` : ""));
      if (ev.description) bits.push(ev.description.replace(/-/g, " "));
      if (ev.date) bits.push(ev.date);
      return `<li>${e(bits.join(" · "))}</li>`;
    })
    .join("");
}

function flagHtml(f: RiskVerdictPayload["flags"][number]): string {
  const date = f.observed_on ?? f.evidence.find((x) => x.date)?.date ?? null;
  return `<article class="flag s-${e(f.severity)}">
<h3><span class="pill p-${e(f.severity)}">${e(f.severity)}</span> ${e(f.title)}</h3>
<dl>
<dt>What happened</dt><dd>${e(f.detail)}</dd>
<dt>Why it matters</dt><dd>${e(f.why_it_matters)}</dd>
${date ? `<dt>Date</dt><dd>${e(date)}</dd>` : ""}
${f.evidence.length ? `<dt>Evidence</dt><dd><ul>${evidenceRows(f)}</ul></dd>` : ""}
${f.sources.length ? `<dt>Source</dt><dd class="src">${f.sources.map((s) => safeLink(s.url, s.label)).join(" ")}</dd>` : ""}
</dl></article>`;
}

export const ASSESSMENT_CSS = `
:root{--ink:#0f1b2d;--muted:#55657a;--line:#dde4ee;--crit:#b91c1c;--high:#c2410c;--med:#a16207;--ok:#15803d}
*{box-sizing:border-box}body{font-family:system-ui,-apple-system,"Segoe UI",Arial,sans-serif;max-width:900px;margin:0 auto;padding:20px 16px 40px;background:#f5f7fa;color:var(--ink);line-height:1.5}
a{color:#1d4ed8}.card{background:#fff;padding:18px 22px;border-radius:12px;margin-bottom:14px;box-shadow:0 1px 4px rgba(0,0,0,.08)}
h1{margin:0 0 4px;font-size:26px}h2{font-size:18px;margin:0 0 10px}h3{font-size:16px;margin:0 0 6px}
.meta{color:var(--muted);font-size:14px}.bar{display:flex;gap:10px;flex-wrap:wrap;justify-content:space-between;align-items:center;margin-bottom:10px}
.btn{font:inherit;font-weight:600;border:0;border-radius:10px;background:#1d4ed8;color:#fff;padding:12px 18px;min-height:44px;cursor:pointer}
.badge{display:inline-block;padding:4px 12px;border-radius:999px;font-weight:700;text-transform:uppercase;font-size:13px;background:#f1f5f9}
.b-low{background:#f0fdf4;color:var(--ok)}.b-elevated{background:#fefce8;color:var(--med)}.b-high{background:#fff7ed;color:var(--high)}.b-severe{background:#fef2f2;color:var(--crit)}
.verdict{font-size:18px;font-weight:600;margin:10px 0}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:0}.grid div{min-width:0}
.grid dt{font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.04em;color:var(--muted)}.grid dd{margin:2px 0 0;font-weight:600;overflow-wrap:anywhere}
.cov{display:flex;gap:3px;height:10px;margin:6px 0}.cov span{flex:1;border-radius:3px;background:var(--ok)}.cov span.off{background:var(--line)}
.flag{border:1px solid var(--line);border-left:5px solid #94a3b8;border-radius:10px;padding:10px 14px;margin:10px 0;break-inside:avoid}
.s-critical{border-left-color:var(--crit)}.s-high{border-left-color:var(--high)}.s-medium{border-left-color:var(--med)}
.pill{font-size:11px;text-transform:uppercase;padding:2px 8px;border-radius:999px;background:#f1f5f9;margin-right:6px}
.flag dl{margin:0;display:grid;grid-template-columns:120px 1fr;gap:4px 10px;font-size:14px}.flag dt{font-size:12px;font-weight:600;text-transform:uppercase;color:var(--muted);padding-top:2px}.flag dd{margin:0}.flag ul{margin:0;padding-left:16px;color:var(--muted)}
.src a{margin-right:12px;display:inline-block}
.tl{list-style:none;margin:0;padding:0 0 0 16px;border-left:2px solid var(--line)}.tl li{margin:0 0 12px;break-inside:avoid}.tl .when{font-size:12px;color:var(--muted);text-transform:uppercase;font-weight:600}
.small{font-size:13px;color:var(--muted)}ul.plain{margin:6px 0;padding-left:18px}
@media(max-width:700px){.grid{grid-template-columns:1fr 1fr}.flag dl{grid-template-columns:1fr}.btn{width:100%}}
@media print{
body{background:#fff;max-width:none;padding:0;font-size:11pt}.card{box-shadow:none;border:1px solid #ccc;border-radius:0;break-inside:avoid-page}
.noprint{display:none!important}a{color:#000;text-decoration:none}.src a::after{content:" (" attr(href) ")";font-size:9pt;color:#333}
.flag{border:1px solid #999;border-left-width:5px}.cov span{print-color-adjust:exact;-webkit-print-color-adjust:exact}
.badge,.pill{border:1px solid #999}
}
`;

export function assessmentHtml(i: AssessmentInput): string {
  const p = i.payload;
  const s = p.summary;
  const cls = ["low", "elevated", "high", "severe"].includes(s.concern) ? `b-${s.concern}` : "";
  const segs = s.coverage.checks
    .map((c) => `<span class="${c.status === "ran" ? "" : "off"}" title="${e(c.label)}"></span>`)
    .join("");
  const notRun = s.coverage.checks.filter((c) => c.status === "not_run");
  return `
<div class="bar noprint"><a href="/">&larr; Check another company</a><button type="button" class="btn" id="print">Print or save as PDF</button></div>
<section class="card" aria-labelledby="h">
  <div class="bar"><div><h1 id="h">${e(s.company_name)}</h1><div class="meta">${e(s.company_number)}${i.incorporated ? ` &middot; incorporated ${e(i.incorporated)}` : ""}${i.jurisdiction ? ` &middot; ${e(i.jurisdiction)}` : ""}</div></div><span class="badge ${cls}">${e(human(s.concern))}</span></div>
  <p class="verdict">${e(s.plain_verdict)}</p>
  <dl class="grid">
    <div><dt>Company status</dt><dd>${e(s.company_status)}</dd></div>
    <div><dt>Concern level</dt><dd>${e(human(s.concern))}</dd></div>
    <div><dt>Recommended action</dt><dd>${e(ACTION[s.action] ?? human(s.action))}</dd></div>
    <div><dt>Data coverage</dt><dd>${e(s.coverage.checks_run)} of ${e(s.coverage.checks_total)} checks<div class="cov" role="img" aria-label="${e(s.coverage.checks_run)} of ${e(s.coverage.checks_total)} register and filing checks ran">${segs}</div></dd></div>
  </dl>
  <p class="small"><strong>Data freshness:</strong> assessed ${e(s.freshness.generated_at)}. ${e(s.freshness.statement)} Source: ${e(s.freshness.source)}.</p>
</section>
<section class="card"><h2>Findings</h2>${p.flags.length ? p.flags.map(flagHtml).join("") : "<p>No flags in the data examined.</p>"}</section>
<section class="card"><h2>Material changes since ${e(i.since)}</h2>${
    i.changes.length
      ? `<ol class="tl">${i.changes
          .map(
            (c) =>
              `<li><div class="when">${e(c.observed_on ?? "undated")} &middot; ${e(human(c.category))} &middot; ${e(c.severity)}</div><div><strong>${e(c.title)}</strong></div><div class="small">${e(c.why_material)}</div></li>`
          )
          .join("")}</ol>${i.changesTotal > i.changes.length ? `<p class="small">Showing ${i.changes.length} of ${i.changesTotal}.</p>` : ""}`
      : "<p>No material changes found in the filings examined (most recent 100). This is not proof that nothing changed.</p>"
  }</section>
<section class="card"><h2>Accounts information</h2>
  <ul class="plain acc">${p.accounts.display
    .map((r) => `<li><strong>${e(r.label)}:</strong> ${r.tone === "unavailable" ? `<em>Not available</em> (${e(r.value)})` : e(r.value)}</li>`)
    .join("")}</ul>
  <p class="small">${e(p.accounts.statement)} Not available means the information could not be determined from public register data. It is not a negative finding. ${e(p.accounts.filing_timing.basis)}</p>
</section>
<section class="card"><h2>What was and was not assessed</h2>
  <p><strong>Ran:</strong> ${e(s.coverage.checks.filter((c) => c.status === "ran").map((c) => c.label).join(", ") || "none")}.</p>
  ${notRun.length ? `<p><strong>Did not run:</strong> ${e(notRun.map((c) => `${c.label}${c.reason ? ` (${c.reason})` : ""}`).join("; "))}.</p>` : ""}
  <p><strong>Not assessed by this service:</strong> ${e(p.coverage.not_covered ? (p.coverage.not_covered as string[]).join("; ") : "")}.</p>
</section>
${
  i.directors.length || i.recentFilings.length
    ? `<section class="card"><h2>Register details</h2>
  ${i.directors.length ? `<h3>Current directors (public register)</h3><ul class="plain">${i.directors.map((d) => `<li>${e(d)}</li>`).join("")}</ul>` : ""}
  ${i.recentFilings.length ? `<h3>Recent filings</h3><ul class="plain">${i.recentFilings.map((d) => `<li>${e(d)}</li>`).join("")}</ul>` : ""}
</section>`
    : ""
}
<section class="card"><h2>Verify at source</h2>
  <p class="src">${safeLink(p.sources.register_page, "Company on the register")} ${safeLink(p.sources.filing_history, "Filing history")} ${safeLink(p.sources.insolvency, "Insolvency")} ${safeLink(p.sources.charges, "Charges")}</p>
  <p class="small">${e(p.coverage.filings_examined)} filings examined. ${e("Register and filing-compliance signals derived from Companies House public data (Open Government Licence v3.0). Not a credit score, not a solvency assessment and not financial advice. Not affiliated with Companies House.")}</p>
</section>`;
}
