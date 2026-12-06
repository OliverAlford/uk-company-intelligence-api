// Host-agnostic SEO landing pages. Paths only — no final domain assumed.
// Target: first 10 Marketing-ready landers; CTAs to /v1/company/risk (+ changes).

/** Shared secondary CTA target for non-monitoring landers. */
export const MONITORING_LANDER_PATH = "/use-cases/uk-company-monitoring-api";
/** When already on the monitoring lander, send "Monitor with changes" to the changes API guide. */
export const CHANGES_GUIDE_PATH = "/guides/uk-company-changes-api";
/** Escape hatch when already on the changes guide (avoids monitoring ↔ changes ping-pong). */
export const FILING_CHANGES_GUIDE_PATH = "/guides/uk-company-filing-changes-api";
export const BRAND_CANONICAL_ORIGIN = "https://ukcompanyintelligence.com";

/** Secondary "Monitor with changes" href — never self, never a 2-hop loop. */
export function secondaryMonitorHref(path: string): string {
  if (path === MONITORING_LANDER_PATH) return CHANGES_GUIDE_PATH;
  if (path === CHANGES_GUIDE_PATH) return FILING_CHANGES_GUIDE_PATH;
  return MONITORING_LANDER_PATH;
}

const RELATED_LINKS: ReadonlyArray<{ href: string; label: string }> = [
  { href: "/guides/companies-house-risk-api", label: "Risk API guide" },
  { href: "/guides/uk-company-filing-changes-api", label: "Filing changes" },
  { href: "/guides/free-uk-company-api", label: "Free API" },
  { href: "/guides/liquidation-never-low-risk", label: "Never Low" },
  { href: "/compare/companies-house-raw-vs-verdict", label: "Raw vs verdict" },
  { href: "/guides/ai-agent-uk-company-check", label: "AI agents" },
];

function page(opts: { path: string; title: string; description: string; h1: string; body: string }): string {
  const { path, title, description, h1, body } = opts;
  const monitorHref = secondaryMonitorHref(path);
  const related = RELATED_LINKS.filter((r) => r.href !== path)
    .map(
      (r) =>
        `<a href="${r.href}" style="margin-left:10px;color:var(--brand);text-decoration:none">${r.label}</a>`,
    )
    .join("");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${BRAND_CANONICAL_ORIGIN}${path}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta name="robots" content="index,follow">
<style>
:root{--ink:#0f1b2d;--muted:#55657a;--line:#dde4ee;--bg:#f6f8fb;--brand:#1d4ed8}
*{box-sizing:border-box}body{margin:0;font-family:Georgia,"Times New Roman",serif;color:var(--ink);background:var(--bg);line-height:1.6}
.wrap{max-width:720px;margin:0 auto;padding:48px 22px 64px}
nav{font-family:system-ui,sans-serif;font-size:14px;margin-bottom:28px}
nav a{color:var(--brand);text-decoration:none;margin-right:14px}
h1{font-size:34px;line-height:1.15;letter-spacing:-.02em;margin:0 0 14px}
p.lead{font-size:18px;color:var(--muted);margin:0 0 22px}
.cta{display:inline-block;font-family:system-ui,sans-serif;background:var(--brand);color:#fff;text-decoration:none;padding:12px 16px;border-radius:8px;font-weight:600;margin:0 10px 10px 0}
.cta.secondary{background:#0b2a6b}
.cta.tertiary{background:transparent;color:var(--brand);border:1px solid var(--line);padding:11px 16px}
ul{padding-left:1.2em}li{margin:6px 0}code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:0.92em}
footer{margin-top:40px;padding-top:18px;border-top:1px solid var(--line);font-family:system-ui,sans-serif;font-size:13px;color:var(--muted)}
</style>
</head>
<body>
<div class="wrap">
<nav aria-label="Primary"><a href="/">Home</a><a href="/openapi.json">OpenAPI</a><a href="/llms.txt">llms.txt</a><a href="/sitemap.xml">Sitemap</a></nav>
<h1>${h1}</h1>
<p class="lead">${description}</p>
${body}
<p class="cta-row" style="margin-top:28px" role="group" aria-label="Primary actions">
<a class="cta" href="/#try">Try a risk check</a>
<a class="cta secondary" href="${monitorHref}">Monitor with changes</a>
<a class="cta tertiary" href="/openapi.json">OpenAPI</a>
</p>
<nav class="related" aria-label="Related pages" style="margin-top:22px;font-family:system-ui,sans-serif;font-size:14px;color:var(--muted)">
<strong style="color:var(--ink)">Related</strong>
${related}
</nav>
<footer>Contains public sector information from Companies House licensed under the <a href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/">Open Government Licence v3.0</a>. Not affiliated with Companies House. Register and filing-compliance signals only; not a credit score and not financial advice. Free during beta — no payment protocol is implemented yet. · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></footer>
</div>
</body>
</html>`;
}

export const LANDERS: Record<string, string> = {
  "/use-cases/supplier-vetting": page({
    path: "/use-cases/supplier-vetting",
    title: "Supplier vetting API for UK companies | UK Company Intelligence",
    description:
      "Screen UK suppliers with one API call: register status, insolvency signals, strike-off notices and overdue filings with evidence links.",
    h1: "Supplier vetting for UK counterparties",
    body: `<ul>
<li>Call <code>GET /v1/company/risk?number=…</code> before onboarding a supplier.</li>
<li>Poll <code>GET /v1/company/changes?number=…&amp;since=…</code> for material register changes after onboarding.</li>
<li>Every flag cites the Companies House field or filing it came from.</li>
</ul>`,
  }),
  "/use-cases/invoice-risk": page({
    path: "/use-cases/invoice-risk",
    title: "Invoice risk checks on UK companies | UK Company Intelligence",
    description:
      "Check whether a UK payer or payee is in liquidation, strike-off, or showing late filings before you release an invoice or payment.",
    h1: "Invoice and payment counterparty checks",
    body: `<ul>
<li>Severe concern when the register shows insolvency processes.</li>
<li>High concern for Gazette strike-off notices and overdue accounts.</li>
<li>Honest coverage block lists what was not checked (accounts figures, CCJs, media).</li>
</ul>`,
  }),
  "/use-cases/agent-tools": page({
    path: "/use-cases/agent-tools",
    title: "UK company risk tool for AI agents | UK Company Intelligence",
    description:
      "Agent-ready OpenAPI and llms.txt for UK Companies House counterparty risk. No API key during beta.",
    h1: "Built for AI agents and automated workflows",
    body: `<ul>
<li>Discover endpoints via <code>/llms.txt</code> and <code>/openapi.json</code>.</li>
<li>Primary tool: <code>/v1/company/risk</code> — one verdict, evidence-linked flags.</li>
<li>Monitoring tool: <code>/v1/company/changes</code> — ranked material changes since a date.</li>
</ul>`,
  }),
  "/use-cases/aml-kyb-checks": page({
    path: "/use-cases/aml-kyb-checks",
    title: "UK KYB register checks for agents | UK Company Intelligence",
    description:
      "Know-your-business style register checks: active status, insolvency, strike-off and filing overdue signals with evidence — not a full AML stack.",
    h1: "KYB register checks (honest scope)",
    body: `<ul>
<li>Use risk for onboarding gates; use changes for ongoing monitoring polls.</li>
<li>We do not claim sanctions, PEP, or adverse-media coverage.</li>
<li>Corporate ownership networks are a future endpoint — not available yet.</li>
</ul>`,
  }),
  "/use-cases/portfolio-monitoring": page({
    path: "/use-cases/portfolio-monitoring",
    title: "Monitor UK company portfolios via API | UK Company Intelligence",
    description:
      "Poll material Companies House changes across counterparties without webhooks: insolvency steps, Gazette notices, director and address churn.",
    h1: "Portfolio monitoring by polling changes",
    body: `<ul>
<li><code>GET /v1/company/changes?number=…&amp;since=…</code> is the repeat-use engine.</li>
<li>No webhooks — keep OpEx near zero and avoid missed deliveries.</li>
<li>Batch screening of up to 20 numbers remains available on legacy <code>/bulk</code> for one-shot lists.</li>
</ul>`,
  }),
  "/guides/companies-house-risk-api": page({
    path: "/guides/companies-house-risk-api",
    title: "Companies House risk API guide | UK Company Intelligence",
    description:
      "How to turn Companies House public data into a counterparty risk verdict: concern, action, flags and coverage.",
    h1: "Companies House risk API: quick guide",
    body: `<ul>
<li>Start with an 8-character company number (short numeric numbers are zero-padded).</li>
<li>Use the same assessment everywhere: liquidation is never Low or Proceed.</li>
<li>Upstream Companies House 429/5xx are returned as errors, never empty “all clear” data.</li>
</ul>`,
  }),
  "/guides/uk-company-strike-off-check": page({
    path: "/guides/uk-company-strike-off-check",
    title: "Check UK company strike-off risk via API | UK Company Intelligence",
    description:
      "Detect proposal-to-strike-off status and Gazette compulsory/voluntary strike-off notices from Companies House filings.",
    h1: "Strike-off and Gazette notice checks",
    body: `<ul>
<li>Profile <code>company_status_detail</code> surfaces active proposals to strike off.</li>
<li>Filing slugs such as <code>gazette-notice-compulsory</code> raise critical flags when recent.</li>
<li>Live strike-off companies should be re-verified with <code>npm run probes</code> after each deploy.</li>
</ul>`,
  }),
  "/guides/companies-house-liquidation-api": page({
    path: "/guides/companies-house-liquidation-api",
    title: "Companies House liquidation signals API | UK Company Intelligence",
    description:
      "How agents should treat UK companies in liquidation or administration: severe concern, escalate, score not assessed.",
    h1: "Liquidation and insolvency process signals",
    body: `<ul>
<li>Example: Global Airlines Ltd <code>13508008</code> → concern <code>severe</code>, action <code>escalate</code>.</li>
<li>Compliance score is <code>null</code> — never a misleading Low/Proceed.</li>
<li>Flags cite register status and insolvency cases with evidence links.</li>
</ul>`,
  }),
  "/compare/companies-house-vs-ukci": page({
    path: "/compare/companies-house-vs-ukci",
    title: "Companies House API vs UK Company Intelligence",
    description:
      "Companies House gives raw register data. UK Company Intelligence returns a counterparty verdict, evidence-linked flags and explicit coverage gaps.",
    h1: "Companies House raw API vs a verdict API",
    body: `<ul>
<li>Use Companies House when you want documents and fields.</li>
<li>Use <code>/v1/company/risk</code> when an agent needs concern + action + evidence in one call.</li>
<li>We are not affiliated with Companies House and do not replace the official register.</li>
</ul>`,
  }),
  "/compare/endole-alternative": page({
    path: "/compare/endole-alternative",
    title: "API alternative to manual UK company lookup | UK Company Intelligence",
    description:
      "Agent-native UK counterparty checks with OpenAPI and llms.txt — free during beta, honest about what is not covered.",
    h1: "Built for automation, not dashboards",
    body: `<ul>
<li>Primary surfaces are JSON endpoints and a thin demo — not a human BI suite.</li>
<li>Monitoring is poll-based via <code>/v1/company/changes</code>.</li>
<li>Payments are not implemented yet; do not send payment headers.</li>
</ul>`,
  }),
  "/compare/companystack-alternative": page({
    path: "/compare/companystack-alternative",
    title: "CompanyStack alternative for UK agent risk checks | UK Company Intelligence",
    description:
      "Need a UK counterparty verdict for agents — concern, action, evidence and coverage honesty — with OpenAPI and llms.txt. Free during beta.",
    h1: "Decision semantics for UK agent workflows",
    body: `<ul>
<li>We optimise for <code>concern</code> + <code>action</code> + evidence-linked flags, not plugin sprawl.</li>
<li>Repeat monitoring via pollable <code>/v1/company/changes</code> (no webhook firehose).</li>
<li>Honest gaps: no credit scores, CCJs, or filed-accounts figures in v1.</li>
<li>Not affiliated with Companies House. Payments are not implemented yet.</li>
</ul>`,
  }),
  "/guides/uk-company-overdue-accounts-api": page({
    path: "/guides/uk-company-overdue-accounts-api",
    title: "UK company overdue accounts API signals | UK Company Intelligence",
    description:
      "How overdue accounts and confirmation statements appear in UK Company Intelligence flags and the changes digest.",
    h1: "Overdue filing signals for agents",
    body: `<ul>
<li><code>/v1/company/risk</code> surfaces overdue accounts / confirmation statement flags from the profile when present.</li>
<li><code>/v1/company/changes</code> can include overdue signals in the monitoring window.</li>
<li>This is filing-compliance signal — not a full accounts analysis or credit score.</li>
</ul>`,
  }),
  "/guides/agent-uk-company-changes": page({
    path: "/guides/agent-uk-company-changes",
    title: "Poll UK company changes in an agent | UK Company Intelligence",
    description:
      "How AI agents should poll GET /v1/company/changes for material Companies House filing and register updates — no webhooks.",
    h1: "Agent guide: poll /v1/company/changes",
    body: `<ul>
<li>Onboard with <code>/v1/company/risk</code>, then poll <code>/v1/company/changes?since=</code> on a schedule.</li>
<li><code>since</code> is ISO <code>YYYY-MM-DD</code> (default ~90 days, max 730).</li>
<li>Treat insolvency and strike-off severities first; empty lists are not perpetual safety.</li>
<li>See also OpenAPI and <code>/llms.txt</code>. Free during beta; no payment protocol.</li>
</ul>`,
  }),
  "/guides/uk-confirmation-statement-overdue": page({
    path: "/guides/uk-confirmation-statement-overdue",
    title: "UK confirmation statement overdue API signals | UK Company Intelligence",
    description:
      "How overdue confirmation statements appear in risk flags and the changes digest for UK companies.",
    h1: "Confirmation statement overdue signals",
    body: `<ul>
<li>Profile-driven overdue confirmation statements surface as medium-severity compliance signals.</li>
<li>Monitoring agents can pick them up via <code>/v1/company/changes</code> in the poll window.</li>
<li>Filing-compliance only — not a credit score or solvency opinion.</li>
</ul>`,
  }),
  "/use-cases/uk-company-monitoring-api": page({
    path: "/use-cases/uk-company-monitoring-api",
    title: "UK company monitoring API for agents | UK Company Intelligence",
    description:
      "Poll material Companies House changes for UK counterparties — insolvency steps, strike-off, charges, director moves — without webhooks.",
    h1: "Counterparty monitoring without webhooks",
    body: `<ul>
<li>Primary loop: <code>/v1/company/changes?number=…&amp;since=…</code></li>
<li>Escalate with <code>/v1/company/risk</code> when severity is high or critical.</li>
<li>OpenAPI + <code>/llms.txt</code> for tool wiring. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-gazette-notice-company-check": page({
    path: "/guides/uk-gazette-notice-company-check",
    title: "UK Gazette notice company check via API | UK Company Intelligence",
    description:
      "How agents detect Companies House Gazette compulsory and voluntary strike-off notices as evidence-linked risk flags — not a full Gazette search product.",
    h1: "Gazette notice signals for UK companies",
    body: `<ul>
<li>Filing slugs such as <code>gazette-notice-compulsory</code> and voluntary strike-off notices raise critical flags when recent.</li>
<li>Pair with profile <code>company_status_detail</code> for active proposals to strike off.</li>
<li>Use <code>/v1/company/risk</code> for onboarding gates and <code>/v1/company/changes</code> to poll for new notices.</li>
<li>We are not affiliated with The Gazette or Companies House. Filing-compliance signals only — not a credit score.</li>
</ul>`,
  }),
  "/guides/agent-uk-company-onboarding": page({
    path: "/guides/agent-uk-company-onboarding",
    title: "Agent checklist: UK company onboarding checks | UK Company Intelligence",
    description:
      "A short agent workflow for UK counterparty onboarding: resolve the number, call risk, then poll changes — with honest coverage limits.",
    h1: "Agent onboarding checklist for UK counterparties",
    body: `<ul>
<li>Resolve name → number with <code>/search</code> when needed.</li>
<li>Gate with <code>GET /v1/company/risk?number=…</code> — liquidation is never Low or Proceed.</li>
<li>After accept, poll <code>GET /v1/company/changes?since=…</code> on a schedule (no webhooks).</li>
<li>Read <code>coverage.not_covered</code>: accounts figures, CCJs, sanctions and media are out of scope in v1.</li>
<li>Discover tools via <code>/llms.txt</code> and <code>/openapi.json</code>. Free during beta; no payment protocol.</li>
</ul>`,
  }),
  "/guides/free-companies-house-risk-layer": page({
    path: "/guides/free-companies-house-risk-layer",
    title: "Free Companies House risk layer for agents | UK Company Intelligence",
    description:
      "Add a free, evidence-linked risk verdict on top of the Companies House register API — concern, action and coverage honesty for UK counterparties.",
    h1: "A free risk layer on Companies House data",
    body: `<ul>
<li>Companies House gives raw register fields; <code>/v1/company/risk</code> returns one agent-ready verdict.</li>
<li>Same scoring everywhere: liquidation is never Low or Proceed.</li>
<li>Poll <code>/v1/company/changes</code> for ongoing monitoring without webhooks.</li>
<li>Free during beta. Not affiliated with Companies House. Not a credit score.</li>
</ul>`,
  }),
  "/compare/bulk-screening-vs-verdict": page({
    path: "/compare/bulk-screening-vs-verdict",
    title: "Bulk UK company screening vs risk verdict API | UK Company Intelligence",
    description:
      "When to use one-shot bulk screening versus the agent-ready /v1/company/risk verdict and pollable /v1/company/changes monitoring digest.",
    h1: "Bulk screening vs a decision-ready verdict",
    body: `<ul>
<li><code>/bulk</code> and <code>/compare</code> screen up to 20 numbers in one shot — useful for list triage.</li>
<li><code>/v1/company/risk</code> is the primary agent tool: concern, action, evidence-linked flags, coverage.</li>
<li><code>/v1/company/changes</code> is the repeat-use monitoring loop (poll; no webhooks).</li>
<li>Prefer risk + changes for ongoing counterparty workflows; keep bulk for one-off lists.</li>
<li>Free during beta. Not a credit score. Not affiliated with Companies House.</li>
</ul>`,
  }),
  "/guides/uk-psc-check-limits": page({
    path: "/guides/uk-psc-check-limits",
    title: "UK PSC check API — honest limits | UK Company Intelligence",
    description:
      "What UK Company Intelligence covers today for persons with significant control versus a full ownership-network product — honest scope for agents.",
    h1: "PSC and control: what we check today",
    body: `<ul>
<li>Legacy <code>/psc</code> returns register PSC listings used as evidence context.</li>
<li>Product verdicts live on <code>/v1/company/risk</code> — control-related churn also appears in <code>/v1/company/changes</code>.</li>
<li>We do <strong>not</strong> yet ship a full ownership/PSC chain product (<code>/v1/company/ownership</code> is later).</li>
<li>Not a UBO investigation suite. Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/openapi-uk-company-intelligence": page({
    path: "/guides/openapi-uk-company-intelligence",
    title: "OpenAPI for UK Companies House intelligence | UK Company Intelligence",
    description:
      "Use OpenAPI 3.1 and llms.txt to wire UK company risk and monitoring tools — concern, action, evidence-linked flags, pollable changes.",
    h1: "OpenAPI + llms.txt for UK company intelligence",
    body: `<ul>
<li>Machine contract: <code>GET /openapi.json</code> (OpenAPI 3.1).</li>
<li>Agent plain-text guide: <code>GET /llms.txt</code>.</li>
<li>Start tools: <code>/v1/company/risk</code> and <code>/v1/company/changes</code>.</li>
<li>Live base: <code>https://api.ukcompanyintelligence.com</code>. Free during beta; no payment protocol.</li>
</ul>`,
  }),
  "/compare/uk-company-risk-api": page({
    path: "/compare/uk-company-risk-api",
    title: "UK company risk API — free register verdict | UK Company Intelligence",
    description:
      "How a free, evidence-linked UK company risk API compares to paid risk-score products: concern, action, coverage honesty, and pollable changes — not a credit score.",
    h1: "UK company risk API without a paid score theatre",
    body: `<ul>
<li>Paid UK risk APIs often sell numeric scores, credit narratives, or plan-gated MCP. We ship a free beta verdict on public register signals.</li>
<li>Primary tool: <code>GET /v1/company/risk?number=…</code> — concern, action, evidence-linked flags, and explicit <code>coverage.not_covered</code>.</li>
<li>Invariant: liquidation / insolvency steps are never Low or Proceed.</li>
<li>Monitoring: poll <code>GET /v1/company/changes?since=…</code> (no webhooks yet).</li>
<li>Machine discovery: <code>/openapi.json</code> + <code>/llms.txt</code> on <code>https://api.ukcompanyintelligence.com</code>.</li>
<li>Not affiliated with Companies House. Not a credit score. Accounts figures, CCJs, sanctions and media are out of scope in v1.</li>
</ul>`,
  }),
  "/compare/companies-house-mcp-vs-risk-api": page({
    path: "/compare/companies-house-mcp-vs-risk-api",
    title: "Companies House MCP vs UK company risk API | UK Company Intelligence",
    description:
      "Companies House MCP servers expose register tools; UK Company Intelligence adds a free decision-ready risk verdict and pollable changes for agents — not affiliated with Companies House.",
    h1: "MCP for the register vs a risk verdict API",
    body: `<ul>
<li>Companies House–style MCP tools are excellent for search, profile, officers, PSC and filings when you bring your own API key.</li>
<li>They do not replace a product verdict: agents still need concern, action, evidence-linked flags and coverage honesty.</li>
<li>Use MCP (or raw CH) to explore the register; use <code>GET /v1/company/risk</code> when the workflow needs a gate before commit.</li>
<li>Add <code>GET /v1/company/changes?since=…</code> for monitoring (poll; no webhooks).</li>
<li>Wire either path via <code>/openapi.json</code> and <code>/llms.txt</code>. Free during beta. Not affiliated with Companies House. Not a credit score.</li>
</ul>`,
  }),
  "/guides/uk-company-filing-changes-api": page({
    path: "/guides/uk-company-filing-changes-api",
    title: "Monitor UK company filing changes via API | UK Company Intelligence",
    description:
      "Poll material UK company filing and register changes with GET /v1/company/changes — ranked events since a date, for agents and monitoring workflows.",
    h1: "Monitor UK company filing changes with an API",
    body: `<ul>
<li>After onboarding, agents need drift detection — not another one-shot score.</li>
<li>Call <code>GET /v1/company/changes?number=…&amp;since=YYYY-MM-DD</code> on a schedule (poll; no webhooks yet).</li>
<li>Events are ranked material changes (insolvency steps, strike-off, overdue filings, director churn, charges, and more).</li>
<li>Pair with <code>/v1/company/risk</code> for the gate, then changes for retain/monitor.</li>
<li>Free during beta. Not a credit score. Not affiliated with Companies House.</li>
</ul>`,
  }),
  "/guides/uk-company-intelligence-api": page({
    path: "/guides/uk-company-intelligence-api",
    title: "UK Company Intelligence API — agent risk + monitoring | UK Company Intelligence",
    description:
      "UK Company Intelligence is a free-beta API for AI agents: Companies House register data becomes a counterparty risk verdict plus pollable filing-change monitoring.",
    h1: "UK Company Intelligence API",
    body: `<ul>
<li><strong>Primary:</strong> <code>GET /v1/company/risk?number=…</code> — concern, action, evidence-linked flags, coverage.</li>
<li><strong>Monitoring:</strong> <code>GET /v1/company/changes?number=…&amp;since=…</code> — ranked material changes (poll).</li>
<li><strong>Discovery:</strong> <code>/openapi.json</code> and <code>/llms.txt</code> on <code>https://api.ukcompanyintelligence.com</code>.</li>
<li>Invariant: liquidation / insolvency is never Low or Proceed.</li>
<li>Not affiliated with Companies House. Not a credit score. Free during beta; no payment protocol.</li>
</ul>`,
  }),
  "/guides/uk-counterparty-risk-api": page({
    path: "/guides/uk-counterparty-risk-api",
    title: "UK counterparty risk API for agents | UK Company Intelligence",
    description:
      "Gate UK counterparties with a free-beta risk API: concern, action, evidence-linked Companies House flags, and honest coverage — then poll for material changes.",
    h1: "UK counterparty risk API",
    body: `<ul>
<li>Before an agent commits to a UK counterparty, call <code>GET /v1/company/risk?number=…</code>.</li>
<li>You get concern, action, evidence-linked flags, and <code>coverage.not_covered</code> so silence is never a pass.</li>
<li>Liquidation / insolvency is never Low or Proceed.</li>
<li>After accept, poll <code>/v1/company/changes</code> for filing and register drift.</li>
<li>Not a credit score. Not KYB/AML clearance. Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-kyb-register-checks-api": page({
    path: "/guides/uk-kyb-register-checks-api",
    title: "UK KYB register-check API (honest scope) | UK Company Intelligence",
    description:
      "Use Companies House register signals as a KYB-adjacent gate for UK companies — status, insolvency, overdue filings — with explicit limits versus full KYB suites.",
    h1: "UK KYB-style register checks via API",
    body: `<ul>
<li>Full KYB products cover identity, sanctions, and ownership investigation. We cover <strong>register and filing-compliance signals</strong> only.</li>
<li>Start with <code>GET /v1/company/risk</code> for a decision-ready verdict; use <code>/use-cases/aml-kyb-checks</code> for workflow framing.</li>
<li>Read <code>coverage.not_covered</code>: CCJs, sanctions, adverse media, and accounts figures are out of scope in v1.</li>
<li>Monitor accepted counterparties with <code>/v1/company/changes</code> (poll; no webhooks).</li>
<li>Not affiliated with Companies House. Not a credit score. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-counterparty-monitoring-api": page({
    path: "/guides/uk-counterparty-monitoring-api",
    title: "UK counterparty monitoring API | UK Company Intelligence",
    description:
      "Poll material Companies House changes for accepted UK counterparties — insolvency steps, strike-off, overdue filings, director churn — with GET /v1/company/changes.",
    h1: "Counterparty monitoring API for UK companies",
    body: `<ul>
<li>After a risk gate passes, keep watching: <code>GET /v1/company/changes?number=…&amp;since=YYYY-MM-DD</code>.</li>
<li>Poll on a schedule (no webhooks yet). Events are ranked material register/filing changes.</li>
<li>Pair with <code>/v1/company/risk</code> for onboarding; use monitoring for retain.</li>
<li>Also see <code>/use-cases/uk-company-monitoring-api</code> and <code>/use-cases/portfolio-monitoring</code>.</li>
<li>Not a credit score. Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-invoice-risk-check-api": page({
    path: "/guides/uk-invoice-risk-check-api",
    title: "UK invoice risk check via company API | UK Company Intelligence",
    description:
      "Before paying a UK invoice, gate the supplier with a register-based risk verdict — liquidation, strike-off, overdue filings — then monitor with /v1/company/changes.",
    h1: "Invoice risk check for UK companies",
    body: `<ul>
<li>Resolve the supplier’s company number, then call <code>GET /v1/company/risk?number=…</code> before payment workflows commit.</li>
<li>Liquidation / insolvency is never Low or Proceed.</li>
<li>This is filing-compliance intelligence — not invoice fraud detection, credit limits, or bank verification.</li>
<li>Workflow framing: <code>/use-cases/invoice-risk</code>. Monitor afterwards with <code>/v1/company/changes</code>.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/ai-agent-uk-company-check": page({
    path: "/guides/ai-agent-uk-company-check",
    title: "AI agent UK company check API | UK Company Intelligence",
    description:
      "Give AI agents a free UK company check: concern, action, evidence-linked Companies House flags, coverage honesty, and pollable monitoring — via OpenAPI and llms.txt.",
    h1: "UK company checks for AI agents",
    body: `<ul>
<li>Wire <code>GET /v1/company/risk?number=…</code> as the gate tool — concern, action, evidence-linked flags.</li>
<li>Discover the contract with <code>/openapi.json</code> and <code>/llms.txt</code> (no API key in beta).</li>
<li>After accept, poll <code>/v1/company/changes?since=…</code> (no webhooks).</li>
<li>See also <code>/use-cases/agent-tools</code> and <code>/guides/agent-uk-company-onboarding</code>.</li>
<li>Not a credit score. Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-dissolved-check": page({
    path: "/guides/uk-company-dissolved-check",
    title: "UK company dissolved check API | UK Company Intelligence",
    description:
      "Check whether a UK company is dissolved or not trading before your agent onboards or pays — concern, action, and evidence from Companies House register status.",
    h1: "Dissolved and not-trading checks for UK companies",
    body: `<ul>
<li><code>GET /v1/company/risk?number=…</code> surfaces dissolved / not-trading status as a verdict, not a raw status string.</li>
<li>Evidence points at the Companies House profile field that drove the flag.</li>
<li>After you accept a live counterparty, poll <code>/v1/company/changes</code> for later status drift.</li>
<li>Related: strike-off guide <code>/guides/uk-company-strike-off-check</code> and liquidation <code>/guides/companies-house-liquidation-api</code>.</li>
<li>Not a credit score. Register signals only. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-director-changes-api": page({
    path: "/guides/uk-company-director-changes-api",
    title: "UK company director changes API | UK Company Intelligence",
    description:
      "Monitor UK company director and officer churn via pollable material-change detection — no webhooks required during beta.",
    h1: "Director and officer change monitoring",
    body: `<ul>
<li>Gate first with <code>/v1/company/risk</code>; then poll <code>/v1/company/changes?since=…</code> for ranked material changes including officer churn.</li>
<li>Changes are ranked for operators and agents — not a raw filing dump.</li>
<li>No Companies House webhooks here: intentional poll contract (see webhook alternative compare page).</li>
<li>Workflow framing: <code>/use-cases/portfolio-monitoring</code> and <code>/guides/uk-company-filing-changes-api</code>.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/compare/companies-house-webhook-alternative": page({
    path: "/compare/companies-house-webhook-alternative",
    title: "Companies House webhook alternative (poll) | UK Company Intelligence",
    description:
      "Need UK company change alerts without waiting on Companies House webhooks? Poll ranked material changes with an honest coverage model — free during beta.",
    h1: "Webhook alternative: poll material company changes",
    body: `<ul>
<li>Companies House does not offer a simple public webhook for every agent use-case; many teams poll instead.</li>
<li>Use <code>GET /v1/company/changes?number=…&amp;since=…</code> for ranked material changes (status, officers, filings, charges, office moves).</li>
<li>Pair with <code>/v1/company/risk</code> as the accept gate before you start polling.</li>
<li>Honest limits: no push delivery, no credit scores, no adverse-media feed.</li>
<li>Also see <code>/guides/uk-counterparty-monitoring-api</code> and <code>/use-cases/uk-company-monitoring-api</code>.</li>
</ul>`,
  }),
  "/guides/uk-company-charges-api": page({
    path: "/guides/uk-company-charges-api",
    title: "UK company charges API | UK Company Intelligence",
    description:
      "Detect new UK company charges and material register drift with a pollable changes API — gate first with a risk verdict, free during beta.",
    h1: "UK company charges and security monitoring",
    body: `<ul>
<li>Gate with <code>GET /v1/company/risk</code> before you accept the counterparty.</li>
<li>Poll <code>/v1/company/changes?since=…</code> for ranked material changes, including new charges when present on the register feed.</li>
<li>Not a full charges register dump — decision-oriented change ranking for agents and operators.</li>
<li>Related: <code>/guides/uk-company-filing-changes-api</code>, <code>/compare/companies-house-webhook-alternative</code>.</li>
<li>Not a credit score. Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-registered-office-change-api": page({
    path: "/guides/uk-registered-office-change-api",
    title: "UK registered office change API | UK Company Intelligence",
    description:
      "Monitor UK company registered office moves after onboarding — poll material changes without webhooks, free during beta.",
    h1: "Registered office change monitoring",
    body: `<ul>
<li>Accept gate: <code>/v1/company/risk</code> (status, insolvency, overdue filings, strike-off).</li>
<li>Afterwards poll <code>/v1/company/changes</code> for ranked material changes including registered office moves.</li>
<li>Useful for supplier portfolios and agent watch loops that cannot wait on push webhooks.</li>
<li>Also see <code>/guides/uk-company-director-changes-api</code> and <code>/use-cases/portfolio-monitoring</code>.</li>
<li>Register signals only — not KYB completeness. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-name-change-api": page({
    path: "/guides/uk-company-name-change-api",
    title: "UK company name change API | UK Company Intelligence",
    description:
      "Detect UK company name changes after you accept a counterparty — poll ranked material changes; gate first with a risk verdict.",
    h1: "UK company name-change monitoring",
    body: `<ul>
<li>Gate with <code>GET /v1/company/risk</code> so liquidation/dissolved status is never missed.</li>
<li>Poll <code>/v1/company/changes?since=…</code> for ranked material changes including name changes.</li>
<li>Pair with director and office-change guides for a fuller watch loop.</li>
<li>Related: <code>/guides/uk-company-director-changes-api</code>, <code>/guides/uk-registered-office-change-api</code>.</li>
<li>Not a credit score. Free during beta. Not affiliated with Companies House.</li>
</ul>`,
  }),
  "/use-cases/uk-due-diligence-api": page({
    path: "/use-cases/uk-due-diligence-api",
    title: "UK due diligence API (register layer) | UK Company Intelligence",
    description:
      "Add a Companies House register due-diligence layer to UK supplier and counterparty workflows — concern, action, evidence, honest coverage.",
    h1: "UK due diligence: register layer for agents",
    body: `<ul>
<li>Use <code>/v1/company/risk</code> as the register DD gate before contracts or payments.</li>
<li>Evidence-linked flags for insolvency, strike-off, overdue filings — plus what was not checked.</li>
<li>After accept, poll <code>/v1/company/changes</code> (no webhooks).</li>
<li>Workflow cousins: <code>/use-cases/supplier-vetting</code>, <code>/guides/uk-kyb-register-checks-api</code>.</li>
<li>Honest scope: not full KYB, not credit, not adverse media. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-administration-check": page({
    path: "/guides/uk-company-administration-check",
    title: "UK company administration check API | UK Company Intelligence",
    description:
      "Check whether a UK company is in administration or another insolvency process before your agent commits — severe concern, never Low.",
    h1: "Administration and insolvency-process checks",
    body: `<ul>
<li><code>GET /v1/company/risk</code> maps administration / liquidation / receivership into <code>severe</code> concern with evidence.</li>
<li>Invariant: not-active insolvency statuses are never scored Low or Proceed.</li>
<li>Afterwards poll <code>/v1/company/changes</code> for further insolvency steps.</li>
<li>Related: <code>/guides/companies-house-liquidation-api</code>, <code>/guides/uk-company-dissolved-check</code>, <code>/guides/uk-company-receivership-check</code>.</li>
<li>Not a credit score. Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-receivership-check": page({
    path: "/guides/uk-company-receivership-check",
    title: "UK company receivership check API | UK Company Intelligence",
    description:
      "Detect UK company receivership before an agent onboards or pays — register-status verdict with evidence, never a false Low score.",
    h1: "Receivership checks for UK counterparties",
    body: `<ul>
<li>Gate with <code>GET /v1/company/risk?number=…</code> — receivership maps to severe concern with evidence-linked flags.</li>
<li>Same invariant as liquidation/administration: never Low or Proceed while not active.</li>
<li>After accept on a live company, poll <code>/v1/company/changes</code> for later insolvency steps.</li>
<li>Cousins: <code>/guides/uk-company-administration-check</code>, <code>/guides/companies-house-liquidation-api</code>.</li>
<li>Not a credit score. Free during beta. Not affiliated with Companies House.</li>
</ul>`,
  }),
  "/guides/uk-voluntary-strike-off-check": page({
    path: "/guides/uk-voluntary-strike-off-check",
    title: "UK voluntary strike-off check API | UK Company Intelligence",
    description:
      "Catch UK companies applying for voluntary strike-off before your agent commits — evidence-linked flags from Companies House filings.",
    h1: "Voluntary strike-off application checks",
    body: `<ul>
<li><code>GET /v1/company/risk</code> surfaces voluntary strike-off applications as high/severe concern with filing evidence.</li>
<li>Pair with <code>/guides/uk-company-strike-off-check</code> and Gazette notice guide for compulsory strike-off paths.</li>
<li>After accept, poll <code>/v1/company/changes</code> for later strike-off steps.</li>
<li>Not a credit score. Register signals only. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-status-check-api": page({
    path: "/guides/uk-company-status-check-api",
    title: "UK company status check API | UK Company Intelligence",
    description:
      "Turn Companies House company status into an agent-ready concern and action — active, dissolved, liquidation, administration — with evidence.",
    h1: "UK company status checks for agents",
    body: `<ul>
<li><code>GET /v1/company/risk?number=…</code> maps register status into concern + action (not a raw status string alone).</li>
<li>Not-active statuses (dissolved, liquidation, administration, receivership) are never Low or Proceed.</li>
<li>Evidence cites the Companies House profile field that drove the flag.</li>
<li>See also dissolved, administration, receivership, and liquidation guides.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/compare/creditsafe-alternative": page({
    path: "/compare/creditsafe-alternative",
    title: "Creditsafe alternative for agent register checks | UK Company Intelligence",
    description:
      "Need an agent-ready UK Companies House register layer without a credit-score product? Concern, action, evidence-linked flags, honest coverage — free during beta.",
    h1: "Register verdicts, not credit scores",
    body: `<ul>
<li>UKCI is a <strong>register + filing compliance</strong> layer for agents — not a Creditsafe-style credit report or limit.</li>
<li>One call: <code>/v1/company/risk</code> → concern, action, evidence-linked flags, coverage of what was not checked.</li>
<li>Monitoring: poll <code>/v1/company/changes</code> (no webhooks).</li>
<li>Honest gaps: no credit scores, CCJs, sanctions, adverse media, or filed-accounts analysis.</li>
<li>Free during beta. Not affiliated with Companies House or Creditsafe.</li>
</ul>`,
  }),
  "/guides/uk-company-insolvency-check": page({
    path: "/guides/uk-company-insolvency-check",
    title: "UK company insolvency check API | UK Company Intelligence",
    description:
      "Agent-ready insolvency signals from Companies House — liquidation, administration, receivership cases and filing evidence — with concern, action, and coverage.",
    h1: "UK company insolvency checks for agents",
    body: `<ul>
<li><code>GET /v1/company/risk?number=…</code> surfaces insolvency process, liquidation, administration, and receivership as evidence-linked flags.</li>
<li>Not-active / insolvency-process companies are never Low or Proceed — score is null and the verdict says why.</li>
<li>Related deep-dives: administration, receivership, liquidation, and dissolved guides.</li>
<li>Poll <code>/v1/company/changes</code> for new insolvency steps after you accept a counterparty.</li>
<li>Not a credit score. Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/compare/dun-bradstreet-alternative": page({
    path: "/compare/dun-bradstreet-alternative",
    title: "Dun & Bradstreet alternative for agent register checks | UK Company Intelligence",
    description:
      "Need UK Companies House register verdicts for agents without a Dun & Bradstreet credit-data stack? Evidence-linked concern and action — free during beta.",
    h1: "Register layer, not a D&B credit stack",
    body: `<ul>
<li>UKCI is a <strong>Companies House register + filing compliance</strong> API for agents — not a Dun & Bradstreet (D&B) credit, trade, or limit product.</li>
<li>One call: <code>/v1/company/risk</code> → concern, action, evidence-linked flags, explicit coverage gaps.</li>
<li>Monitoring: poll <code>/v1/company/changes</code> (no webhooks).</li>
<li>Honest gaps: no DUNS mapping, no credit scores, no trade payment behaviour, no CCJs/sanctions/adverse media.</li>
<li>Free during beta. Not affiliated with Companies House or Dun & Bradstreet.</li>
</ul>`,
  }),
  "/compare/experian-alternative": page({
    path: "/compare/experian-alternative",
    title: "Experian alternative for agent register checks | UK Company Intelligence",
    description:
      "Need an agent-ready UK Companies House register layer without an Experian credit or identity product? Concern, action, evidence-linked flags — free during beta.",
    h1: "Register verdicts, not Experian credit data",
    body: `<ul>
<li>UKCI is a <strong>register + filing compliance</strong> layer for agents — not an Experian credit report, score, or identity product.</li>
<li>One call: <code>/v1/company/risk</code> → concern, action, evidence-linked flags, coverage of what was not checked.</li>
<li>Monitoring: poll <code>/v1/company/changes</code> (no webhooks).</li>
<li>Honest gaps: no credit scores, no consumer/business bureau files, no CCJs/sanctions/adverse media, no filed-accounts analysis.</li>
<li>Free during beta. Not affiliated with Companies House or Experian.</li>
</ul>`,
  }),
  "/guides/free-uk-company-api": page({
    path: "/guides/free-uk-company-api",
    title: "Free UK company API for agents | UK Company Intelligence",
    description:
      "Free during beta: OpenAPI UK Companies House register verdicts for agents — concern, action, evidence-linked flags, and honest coverage.",
    h1: "A free UK company API built for agents",
    body: `<ul>
<li>Start with <code>GET /v1/company/risk?number=…</code> — one verdict with evidence-linked flags.</li>
<li>Monitor with <code>GET /v1/company/changes</code> (poll; no webhooks).</li>
<li>Discover via <code>/openapi.json</code> and <code>/llms.txt</code>. No auth during beta.</li>
<li>Built on public Companies House data (OGL). Not a credit score. Not affiliated with Companies House.</li>
<li>Free during beta — no payment protocol is implemented yet.</li>
</ul>`,
  }),
  "/use-cases/uk-bulk-company-screening": page({
    path: "/use-cases/uk-bulk-company-screening",
    title: "UK bulk company screening API | UK Company Intelligence",
    description:
      "Screen up to 20 UK company numbers in one call, then deepen with risk verdicts and changes polling — agent-ready, free during beta.",
    h1: "Bulk screen, then verdict",
    body: `<ul>
<li>Use <code>GET /bulk?numbers=…</code> (max 20) for a one-shot portfolio screen; not-active companies sort first and are not scored Low.</li>
<li>Prefer <code>/v1/company/risk</code> for the primary agent gate, then poll <code>/v1/company/changes</code> for monitoring.</li>
<li>See also <a href="/compare/bulk-screening-vs-verdict">bulk vs verdict</a> for when each shape fits.</li>
<li>Honest limits: register/filing signals only — not credit, CCJs, or sanctions.</li>
<li>Free during beta. Not affiliated with Companies House.</li>
</ul>`,
  }),
  "/compare/opencorporates-alternative": page({
    path: "/compare/opencorporates-alternative",
    title: "OpenCorporates alternative for UK agent checks | UK Company Intelligence",
    description:
      "Need UK Companies House register verdicts for agents without an OpenCorporates reconciliation stack? Concern, action, evidence-linked flags — free during beta.",
    h1: "UK register verdicts for agents",
    body: `<ul>
<li>UKCI focuses on <strong>UK Companies House</strong> register + filing compliance for agent gates — not a multi-jurisdiction OpenCorporates-style entity graph.</li>
<li>One call: <code>/v1/company/risk</code> → concern, action, evidence-linked flags, explicit coverage.</li>
<li>Monitoring: poll <code>/v1/company/changes</code> (no webhooks).</li>
<li>Honest gaps: UK-only; no global entity matching, no credit scores, no CCJs/sanctions/adverse media.</li>
<li>Free during beta. Not affiliated with Companies House or OpenCorporates.</li>
</ul>`,
  }),
  "/guides/uk-compulsory-strike-off-check": page({
    path: "/guides/uk-compulsory-strike-off-check",
    title: "UK compulsory strike-off check API | UK Company Intelligence",
    description:
      "Detect compulsory strike-off / Gazette notice signals on the Companies House register for agents — evidence-linked flags with honest coverage.",
    h1: "Compulsory strike-off checks for agents",
    body: `<ul>
<li><code>GET /v1/company/risk?number=…</code> surfaces compulsory strike-off and Gazette notice signals as evidence-linked flags.</li>
<li>Distinct from <a href="/guides/uk-voluntary-strike-off-check">voluntary strike-off</a> — both matter for counterparty gates.</li>
<li>Not-active / strike-off statuses are never Low or Proceed.</li>
<li>Poll <code>/v1/company/changes</code> for new Gazette / strike-off steps after onboarding.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/companies-house-api-for-agents": page({
    path: "/guides/companies-house-api-for-agents",
    title: "Companies House API for AI agents | UK Company Intelligence",
    description:
      "Wrap Companies House public data into agent-ready concern and action — OpenAPI, llms.txt, evidence-linked flags — free during beta.",
    h1: "Companies House data shaped for agents",
    body: `<ul>
<li>Raw Companies House APIs return profiles and filings; agents need a <strong>verdict</strong>.</li>
<li>UKCI: <code>/v1/company/risk</code> → concern, action, flags with evidence, coverage of gaps.</li>
<li>Discover: <code>/openapi.json</code>, <code>/llms.txt</code>, MCP scaffold in-repo (<code>uk_company_risk</code> + <code>uk_company_changes</code>).</li>
<li>Monitoring via poll on <code>/v1/company/changes</code> — no webhooks.</li>
<li>Contains CH data under OGL. Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-search-api": page({
    path: "/guides/uk-company-search-api",
    title: "UK company search API for agents | UK Company Intelligence",
    description:
      "Resolve a UK company name to a Companies House number, then run a risk verdict — OpenAPI search + evidence-linked flags, free during beta.",
    h1: "Search, then verdict",
    body: `<ul>
<li><code>GET /search?q=…</code> resolves a name to company numbers (Companies House search).</li>
<li>Then gate with <code>GET /v1/company/risk?number=…</code> for concern, action, and evidence-linked flags.</li>
<li>Demo flow on the homepage: type a name → pick a match → see the verdict.</li>
<li>Honest limits: search is identity resolution only — not a credit or sanctions screen.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-psc-change-monitoring": page({
    path: "/guides/uk-psc-change-monitoring",
    title: "UK PSC change monitoring API | UK Company Intelligence",
    description:
      "Poll for Persons with Significant Control changes on UK companies — evidence-linked change digests for agents, free during beta.",
    h1: "Monitor PSC / control changes",
    body: `<ul>
<li><code>GET /v1/company/changes?number=…&amp;since=…</code> ranks material control / PSC-related filings in the lookback window.</li>
<li>Pair with <code>/v1/company/risk</code> for a one-shot gate, then poll changes for ongoing monitoring (no webhooks).</li>
<li>See also <a href="/guides/uk-psc-check-limits">PSC check honest limits</a> — UKCI is not a beneficial-ownership graph across companies.</li>
<li>Honest gaps: no director networks across other companies; no credit or sanctions screens.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-officer-appointment-api": page({
    path: "/guides/uk-officer-appointment-api",
    title: "UK officer appointment API | UK Company Intelligence",
    description:
      "Detect UK company officer appointments and resignations for agent gates — risk flags plus pollable change digests, free during beta.",
    h1: "Officer appointments for agent gates",
    body: `<ul>
<li><code>GET /v1/company/risk?number=…</code> can surface recent director / officer churn as evidence-linked flags.</li>
<li><code>GET /v1/company/changes</code> ranks appointment and resignation activity in the lookback window for monitoring agents.</li>
<li>See also <a href="/guides/uk-company-director-changes-api">director changes</a> for the monitoring-focused guide.</li>
<li>Honest limits: first-page officer slices and filing evidence — not a full historical officer graph.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/liquidation-never-low-risk": page({
    path: "/guides/liquidation-never-low-risk",
    title: "Liquidation is never Low risk | UK Company Intelligence",
    description:
      "One assessment rule for agents: UK companies in liquidation, administration, or other not-active statuses are never scored Low or Proceed.",
    h1: "Liquidation is never Low",
    body: `<ul>
<li>Every verdict route shares one <code>assess()</code> brain — <code>/v1/company/risk</code>, <code>/health</code>, <code>/bulk</code>, <code>/compare</code> never disagree.</li>
<li>Not-active statuses (liquidation, administration, dissolved, receivership, …) set score to <code>null</code> and concern to a non-Low verdict.</li>
<li>Try the live demo with company <code>13508008</code> (liquidation) — expect escalate, never Proceed.</li>
<li>See also insolvency, administration, receivership, and dissolved guides.</li>
<li>Not a credit score. Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/compare/companies-house-raw-vs-verdict": page({
    path: "/compare/companies-house-raw-vs-verdict",
    title: "Companies House raw API vs risk verdict | UK Company Intelligence",
    description:
      "Raw Companies House JSON is evidence; agents need a verdict. UKCI maps register + filings into concern, action, flags, and coverage — free during beta.",
    h1: "Evidence in, verdict out",
    body: `<ul>
<li>Companies House APIs return profiles, officers, and filing history — powerful, but agents still have to interpret status and adverse filings.</li>
<li>UKCI: <code>/v1/company/risk</code> returns concern, action, evidence-linked flags, and explicit coverage of gaps.</li>
<li>Same <code>assess()</code> across routes so bulk/compare never disagree with risk.</li>
<li>Monitoring: poll <code>/v1/company/changes</code> (no webhooks).</li>
<li>Not a substitute for CH when you need raw slices — use legacy evidence routes only then. Free during beta. Not affiliated with Companies House.</li>
</ul>`,
  }),
  "/guides/uk-company-incorporation-check": page({
    path: "/guides/uk-company-incorporation-check",
    title: "UK company incorporation check API | UK Company Intelligence",
    description:
      "Confirm a UK company exists on the Companies House register and gate on status before onboarding — agent-ready concern and action, free during beta.",
    h1: "Incorporation and register existence checks",
    body: `<ul>
<li>Resolve identity with <code>GET /search?q=…</code>, then gate with <code>GET /v1/company/risk?number=…</code>.</li>
<li>Risk returns company profile facts (name, status, incorporation date) plus verdict and evidence-linked flags.</li>
<li>Newly incorporated companies can still be High/Severe if strike-off or insolvency signals appear — status wins over age.</li>
<li>Honest limits: register/filing signals only — not credit, CCJs, or sanctions.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-not-active-check": page({
    path: "/guides/uk-company-not-active-check",
    title: "UK company not-active check API | UK Company Intelligence",
    description:
      "Detect not-active UK Companies House statuses for agent gates — dissolved, liquidation, administration, and more — never scored Low or Proceed.",
    h1: "Not-active register statuses for agents",
    body: `<ul>
<li><code>GET /v1/company/risk?number=…</code> maps not-active statuses into concern + action with evidence.</li>
<li>Score is <code>null</code> (not assessed) when the company is not active — never Low or Proceed.</li>
<li>Deep-dives: <a href="/guides/liquidation-never-low-risk">never Low</a>, dissolved, insolvency, administration, receivership, status check.</li>
<li>Poll <code>/v1/company/changes</code> after onboarding for new status-changing filings.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-watchlist-api": page({
    path: "/guides/uk-company-watchlist-api",
    title: "UK company watchlist API | UK Company Intelligence",
    description:
      "Screen a named UK company watchlist in one call — same verdicts as risk and bulk, nothing stored server-side, free during beta.",
    h1: "Watchlist screening for UK counterparties",
    body: `<ul>
<li>Call <code>GET /watchlist?name=…&amp;numbers=…</code> (up to 20) for a named portfolio screen — same <code>assess()</code> as <code>/v1/company/risk</code>.</li>
<li>Not-active companies sort first and are never scored Low; CSV via <code>/watchlist-csv</code>.</li>
<li><code>/watchlist-report</code> returns validated numbers + links without upstream lookups — useful for agent preflight.</li>
<li>Cousin: <a href="/use-cases/uk-bulk-company-screening">bulk screening</a> when you do not need a watchlist name.</li>
<li>Nothing is stored server-side. Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-compare-api": page({
    path: "/guides/uk-company-compare-api",
    title: "UK company compare API | UK Company Intelligence",
    description:
      "Side-by-side UK company risk comparison for 2–20 numbers — one assess() per row so compare never disagrees with /v1/company/risk.",
    h1: "Compare UK companies side by side",
    body: `<ul>
<li>Call <code>GET /compare?numbers=…</code> (2–20) for ranked concern/action rows with evidence-linked flags.</li>
<li>Same scoring brain as risk, bulk, and watchlist — not-active companies are never Low or Proceed.</li>
<li>Use compare for shortlists; use <a href="/guides/uk-company-watchlist-api">watchlist</a> or <a href="/use-cases/uk-bulk-company-screening">bulk</a> for named/portfolio screens.</li>
<li>Follow with <code>/v1/company/changes</code> polls on the winners you keep.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-red-flags-api": page({
    path: "/guides/uk-company-red-flags-api",
    title: "UK company red flags API | UK Company Intelligence",
    description:
      "Pull evidence-linked UK Companies House red flags for agent gates — register status, insolvency, strike-off, and filing-history signals.",
    h1: "Red flags from the UK company register",
    body: `<ul>
<li>Prefer <code>GET /v1/company/risk?number=…</code> for a full verdict; use <code>GET /redflags?number=…</code> when you only need adverse findings.</li>
<li>Flags cite the Companies House field or filing they came from — same honesty rules as risk.</li>
<li>Not-active statuses surface as red flags and are never scored Low on risk/decision endpoints.</li>
<li>Related: <a href="/guides/liquidation-never-low-risk">never Low</a>, <a href="/guides/uk-company-insolvency-check">insolvency</a>, <a href="/compare/companies-house-raw-vs-verdict">raw vs verdict</a>.</li>
<li>Not a credit score. Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-dormant-check": page({
    path: "/guides/uk-company-dormant-check",
    title: "UK company dormant check API | UK Company Intelligence",
    description:
      "Check whether a UK company is dormant on the Companies House register and combine status with filing-compliance signals for agent gates.",
    h1: "Dormant company checks for agents",
    body: `<ul>
<li>Call <code>GET /v1/company/risk?number=…</code> — company profile status (including dormant) feeds the verdict with evidence.</li>
<li>Dormant is not the same as dissolved or liquidation; pair with <a href="/guides/uk-company-not-active-check">not-active</a> and <a href="/guides/uk-company-status-check-api">status check</a> guides.</li>
<li>Overdue accounts or confirmation statements still raise concern even when the company is marked dormant.</li>
<li>Poll <code>/v1/company/changes</code> after onboarding for status and filing changes.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-decision-api": page({
    path: "/guides/uk-company-decision-api",
    title: "UK company decision API | UK Company Intelligence",
    description:
      "Get a Companies House register decision with confidence, strengths, and red flags — same assess() as /v1/company/risk, free during beta.",
    h1: "Decision-ready UK company checks",
    body: `<ul>
<li><code>GET /decision?number=…</code> returns the assessment recommendation as <code>decision</code>, plus confidence, strengths, and red flags.</li>
<li>Same scoring brain as <code>/v1/company/risk</code> — not-active companies are never Low or Proceed.</li>
<li>Prefer risk when you want concern/action + coverage; use decision when your agent expects strengths/red-flags shape.</li>
<li>Related: <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/compare/companies-house-raw-vs-verdict">raw vs verdict</a>.</li>
<li>Not a credit score. Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-alerts-api": page({
    path: "/guides/uk-company-alerts-api",
    title: "UK company alerts API | UK Company Intelligence",
    description:
      "Current UK Companies House alerts for agents — strike-off and insolvency filings from filing history, with evidence links.",
    h1: "Current alerts from the UK company register",
    body: `<ul>
<li><code>GET /alerts?number=…</code> returns current alerts including strike-off and insolvency filings from filing history.</li>
<li>For a full verdict + coverage block prefer <code>GET /v1/company/risk?number=…</code>; alerts is the narrow current-signal slice.</li>
<li>Ongoing monitoring: poll <code>/v1/company/changes</code> rather than expecting push webhooks.</li>
<li>Related: <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-compulsory-strike-off-check">compulsory strike-off</a>, <a href="/guides/uk-company-insolvency-check">insolvency</a>.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-filing-history-api": page({
    path: "/guides/uk-company-filing-history-api",
    title: "UK company filing history API | UK Company Intelligence",
    description:
      "Fetch recent UK Companies House filing-history items for agents, then gate with risk or poll changes for material events.",
    h1: "Recent filing history for UK companies",
    body: `<ul>
<li><code>GET /filings?number=…</code> returns the 20 most recent filing-history items (date, category, description slug).</li>
<li>For decisioning prefer <code>GET /v1/company/risk?number=…</code> — risk already interprets strike-off and insolvency filings into flags.</li>
<li>For ongoing digests use <code>GET /v1/company/changes?number=…&amp;since=…</code> (ranked material changes).</li>
<li>Related: <a href="/guides/uk-company-filing-changes-api">filing changes</a>, <a href="/guides/uk-company-alerts-api">alerts</a>, <a href="/compare/companies-house-raw-vs-verdict">raw vs verdict</a>.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-health-api": page({
    path: "/guides/uk-company-health-api",
    title: "UK company health API | UK Company Intelligence",
    description:
      "Filing-compliance health for UK companies: score (or null when not active), risk, recommendation, and per-check explanations — same assess() as risk.",
    h1: "Company health and filing compliance",
    body: `<ul>
<li><code>GET /health?number=…</code> returns score (0–100, or <code>null</code> when not active), risk, recommendation, and per-check explanations.</li>
<li>Same scoring brain as <code>/v1/company/risk</code> — liquidation and other not-active statuses are never Low or Proceed.</li>
<li>Prefer risk for concern/action + coverage; use health when your agent expects the legacy score/recommendation shape.</li>
<li>Related: <a href="/guides/uk-company-decision-api">decision</a>, <a href="/guides/liquidation-never-low-risk">never Low</a>, <a href="/guides/uk-company-overdue-accounts-api">overdue accounts</a>.</li>
<li>Not a credit score. Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-report-api": page({
    path: "/guides/uk-company-report-api",
    title: "UK company report API | UK Company Intelligence",
    description:
      "One-call UK company report: verdict, assessment, flags, alerts, deadlines, recent filings, directors and PSCs — same assess() honesty rules.",
    h1: "Combined UK company report for agents",
    body: `<ul>
<li><code>GET /report?number=…</code> bundles verdict, assessment, flags, alerts, deadlines, recent filings, directors and PSCs.</li>
<li>Same scoring brain as <code>/v1/company/risk</code> — not-active companies are never Low or Proceed.</li>
<li>Prefer risk when you only need concern/action + coverage; use report for a richer one-shot dossier.</li>
<li>Related: <a href="/guides/uk-company-health-api">health</a>, <a href="/guides/uk-company-decision-api">decision</a>, <a href="/guides/uk-psc-check-limits">PSC limits</a>.</li>
<li>Not a credit score. Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-officers-api": page({
    path: "/guides/uk-company-officers-api",
    title: "UK company officers API | UK Company Intelligence",
    description:
      "List UK company officers from Companies House for agents — paginated officers, or current/resigned directors — then gate with risk.",
    h1: "Officers and directors for UK companies",
    body: `<ul>
<li><code>GET /officers?number=…</code> returns paginated officer records; <code>GET /directors?number=…</code> returns current and resigned directors from the first 100 officers.</li>
<li>For appointment/resignation monitoring prefer <a href="/guides/uk-officer-appointment-api">officer appointment</a> and <a href="/guides/uk-company-director-changes-api">director changes</a> guides with <code>/v1/company/changes</code>.</li>
<li>Officer lists alone are not a risk verdict — call <code>GET /v1/company/risk?number=…</code> for concern/action + evidence.</li>
<li>Honest limits: not a cross-company director network or sanctions screen.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-timeline-api": page({
    path: "/guides/uk-company-timeline-api",
    title: "UK company timeline API | UK Company Intelligence",
    description:
      "A chronological UK company timeline from Companies House — incorporation, PSC notifications, director appointments and recent filings.",
    h1: "Company timeline for agents",
    body: `<ul>
<li><code>GET /timeline?number=…</code> returns incorporation, PSC notifications, director appointments and recent filings, newest first.</li>
<li>Timeline is context, not a verdict — gate with <code>GET /v1/company/risk?number=…</code> for concern/action + evidence.</li>
<li>For ranked material changes since a date use <code>/v1/company/changes</code> instead of replaying the full timeline.</li>
<li>Related: <a href="/guides/uk-company-filing-history-api">filing history</a>, <a href="/guides/uk-officer-appointment-api">officer appointment</a>, <a href="/guides/uk-psc-change-monitoring">PSC change monitoring</a>.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-summary-api": page({
    path: "/guides/uk-company-summary-api",
    title: "UK company summary API | UK Company Intelligence",
    description:
      "Compact UK company summary from Companies House — name, status, incorporation date, jurisdiction, SIC codes and previous names — then gate with risk.",
    h1: "Company profile summary for agents",
    body: `<ul>
<li><code>GET /summary?number=…</code> returns name, status, incorporation date, jurisdiction, SIC codes and previous names.</li>
<li>Summary is identity context, not a verdict — call <code>GET /v1/company/risk?number=…</code> for concern/action + evidence-linked flags.</li>
<li>Resolve names first with <code>/search</code>, then confirm existence via summary or risk (see <a href="/guides/uk-company-incorporation-check">incorporation check</a>).</li>
<li>Related: <a href="/guides/uk-company-search-api">search</a>, <a href="/guides/uk-company-status-check-api">status check</a>, <a href="/guides/uk-company-report-api">report</a>.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-analysis-api": page({
    path: "/guides/uk-company-analysis-api",
    title: "UK company analysis API | UK Company Intelligence",
    description:
      "Filing-compliance analysis with a plain-English summary for UK companies — same assess() as risk and health, free during beta.",
    h1: "Company analysis with written summary",
    body: `<ul>
<li><code>GET /analysis?number=…</code> returns the <code>/health</code> assessment plus a plain-English summary.</li>
<li>Same scoring brain as <code>/v1/company/risk</code> — not-active companies are never Low or Proceed.</li>
<li>Prefer risk for machine concern/action + coverage; use analysis when your agent wants a short narrative alongside the score.</li>
<li>Related: <a href="/guides/uk-company-health-api">health</a>, <a href="/guides/uk-company-decision-api">decision</a>, <a href="/guides/uk-company-report-api">report</a>.</li>
<li>Not a credit score. Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-strengths-api": page({
    path: "/guides/uk-company-strengths-api",
    title: "UK company strengths API | UK Company Intelligence",
    description:
      "Positive register findings for active UK companies — strengths only when the company is active; pair with risk for the full verdict.",
    h1: "Strengths from the UK company register",
    body: `<ul>
<li><code>GET /strengths?number=…</code> returns positive findings. Only produced for companies active on the register.</li>
<li>Not-active companies do not get strengths — use <code>/v1/company/risk</code> (and <a href="/guides/uk-company-not-active-check">not-active</a>) for those gates.</li>
<li>Pair with <a href="/guides/uk-company-red-flags-api">red flags</a> or <a href="/guides/uk-company-decision-api">decision</a> when you need both sides.</li>
<li>Honest limits: register/filing signals only — not creditworthiness or financial strength.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-active-check": page({
    path: "/guides/uk-company-active-check",
    title: "UK company active check API | UK Company Intelligence",
    description:
      "Confirm a UK company is active on the Companies House register before onboarding — then apply filing-compliance risk with honest coverage.",
    h1: "Active company checks for agents",
    body: `<ul>
<li>Call <code>GET /v1/company/risk?number=…</code> — active companies receive a scored verdict; not-active statuses are never Low or Proceed.</li>
<li>Active alone is not clearance: overdue accounts, strike-off notices and insolvency history still raise concern.</li>
<li>Complement: <a href="/guides/uk-company-not-active-check">not-active</a>, <a href="/guides/uk-company-status-check-api">status check</a>, <a href="/guides/uk-company-dormant-check">dormant</a>.</li>
<li>After accept, poll <code>/v1/company/changes</code> for status and filing changes.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-bulk-csv-api": page({
    path: "/guides/uk-company-bulk-csv-api",
    title: "UK company bulk CSV screening API | UK Company Intelligence",
    description:
      "CSV export of UK company bulk screening — same verdict rules as /bulk, ready for spreadsheets and ops review queues.",
    h1: "Bulk screening as CSV",
    body: `<ul>
<li><code>GET /bulk-csv?numbers=…</code> returns the same screen as <code>/bulk</code> (max 20) as <code>text/csv</code>.</li>
<li>Not-active companies appear first and are never scored Low — liquidations are never Proceed.</li>
<li>Prefer JSON <code>/bulk</code> for agents; use CSV when humans need a review sheet. See <a href="/use-cases/uk-bulk-company-screening">bulk screening</a>.</li>
<li>Honest limits: register/filing signals only — not credit scores or full KYB.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-psc-api": page({
    path: "/guides/uk-company-psc-api",
    title: "UK company PSC API | UK Company Intelligence",
    description:
      "Persons with significant control (PSC) for a UK company — notified and ceased dates from the register, with honest coverage limits.",
    h1: "PSC list for agents",
    body: `<ul>
<li><code>GET /psc?number=…</code> returns the PSC list (first 100) with notified and ceased dates.</li>
<li>Pair with <a href="/guides/uk-psc-change-monitoring">PSC change monitoring</a> via <code>/v1/company/changes</code> after onboarding.</li>
<li>See <a href="/guides/uk-psc-check-limits">PSC check limits</a> — register PSC is not beneficial-ownership certainty or sanctions screening.</li>
<li>Combine with <a href="/guides/uk-company-officers-api">officers</a> and <a href="/guides/uk-company-decision-api">decision</a> for a fuller gate.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-directors-api": page({
    path: "/guides/uk-company-directors-api",
    title: "UK company directors API | UK Company Intelligence",
    description:
      "Current and resigned UK company directors from the register — pair with risk verdict and change polling for onboarding gates.",
    h1: "Directors list for agents",
    body: `<ul>
<li><code>GET /directors?number=…</code> returns current and resigned directors from the first 100 officer records.</li>
<li>For paginated officers use <a href="/guides/uk-company-officers-api"><code>/officers</code></a>; for appointments see <a href="/guides/uk-officer-appointment-api">officer appointment</a>.</li>
<li>Always gate with <code>/v1/company/risk</code> — director lists alone are not clearance; liquidations never score Low.</li>
<li>After accept, poll <code>/v1/company/changes</code> for director and filing changes.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-watchlist-csv-api": page({
    path: "/guides/uk-company-watchlist-csv-api",
    title: "UK company watchlist CSV API | UK Company Intelligence",
    description:
      "CSV export of a named UK company watchlist screen — same verdict rules as /watchlist, ready for ops review sheets.",
    h1: "Watchlist screening as CSV",
    body: `<ul>
<li><code>GET /watchlist-csv?numbers=…</code> returns the same screen as <code>/watchlist</code> (max 20) as <code>text/csv</code>.</li>
<li>Nothing is stored server-side — the watchlist name is a label only. Not-active companies sort first and are never Low.</li>
<li>Prefer JSON <a href="/guides/uk-company-watchlist-api"><code>/watchlist</code></a> for agents; use CSV for human review. Related: <a href="/guides/uk-company-bulk-csv-api">bulk CSV</a>.</li>
<li>Honest limits: register/filing signals only — not credit scores or full KYB.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-watchlist-report-api": page({
    path: "/guides/uk-company-watchlist-report-api",
    title: "UK company watchlist report API | UK Company Intelligence",
    description:
      "Validated UK company numbers with links to watchlist JSON and CSV — no upstream lookups; build shareable screening entry points.",
    h1: "Watchlist report links",
    body: `<ul>
<li><code>GET /watchlist-report?numbers=…</code> validates numbers and returns links to the watchlist JSON and CSV endpoints.</li>
<li>Makes no Companies House lookups — use it to hand agents or humans the next fetch URLs.</li>
<li>Then call <a href="/guides/uk-company-watchlist-api"><code>/watchlist</code></a> or <a href="/guides/uk-company-watchlist-csv-api"><code>/watchlist-csv</code></a> for the actual screen.</li>
<li>Nothing is stored server-side. Honest limits: register/filing signals only when you do screen.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-page-api": page({
    path: "/guides/uk-company-page-api",
    title: "UK company HTML page API | UK Company Intelligence",
    description:
      "Human-readable HTML company page from Companies House register data — also available as /company/{number} for shareable links.",
    h1: "HTML company pages",
    body: `<ul>
<li><code>GET /company-page?number=…</code> returns a human-readable HTML company page. Also available as <code>/company/{number}</code>.</li>
<li>Prefer JSON endpoints for agents: <a href="/guides/uk-company-summary-api"><code>/summary</code></a>, <a href="/guides/uk-company-report-api"><code>/report</code></a>, or <code>/v1/company/risk</code>.</li>
<li>Use HTML pages when a human needs a quick browseable view after a screen or watchlist handoff.</li>
<li>Honest limits: register/filing presentation only — not a credit report or KYB certificate.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/guides/uk-company-changes-api": page({
    path: "/guides/uk-company-changes-api",
    title: "UK company changes API | UK Company Intelligence",
    description:
      "Poll a Companies House change digest for a UK company — status, filings, officers and PSC deltas without webhooks.",
    h1: "Company change digest for agents",
    body: `<ul>
<li><code>GET /v1/company/changes?number=…&amp;since=YYYY-MM-DD</code> returns a change digest (default since ≈ 90 days; max 730 days back).</li>
<li>Use after an accept gate from <code>/v1/company/risk</code> — not a substitute for the initial verdict.</li>
<li>Related: <a href="/guides/uk-company-alerts-api">alerts</a>, <a href="/guides/uk-company-filing-changes-api">filing changes</a>, <a href="/compare/companies-house-webhook-alternative">webhook alternative</a>.</li>
<li>Honest limits: register/filing deltas only — not real-time push, credit events, or sanctions.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/fintech-kyb-onboarding": page({
    path: "/use-cases/fintech-kyb-onboarding",
    title: "Fintech KYB onboarding with UK company risk API | UK Company Intelligence",
    description:
      "Gate fintech and payments onboarding with Companies House register risk — active status, insolvency and filing signals before account open.",
    h1: "Fintech KYB onboarding gates",
    body: `<ul>
<li>Call <code>GET /v1/company/risk?number=…</code> before account open — not-active and liquidations never score Low or Proceed.</li>
<li>Pull <a href="/guides/uk-company-decision-api">decision</a>, <a href="/guides/uk-company-red-flags-api">red flags</a>, and <a href="/guides/uk-company-psc-api">PSC</a> for review queues.</li>
<li>After accept, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for ongoing monitoring.</li>
<li>Complement: <a href="/use-cases/aml-kyb-checks">AML/KYB register checks</a>. We do not claim sanctions, PEP, or credit bureau coverage.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/marketplace-seller-vetting": page({
    path: "/use-cases/marketplace-seller-vetting",
    title: "Marketplace seller vetting with UK company risk API | UK Company Intelligence",
    description:
      "Screen UK marketplace sellers on Companies House register status and filing risk before activation — then monitor with change polls.",
    h1: "Marketplace seller vetting",
    body: `<ul>
<li>Gate new sellers with <code>GET /v1/company/risk?number=…</code> — dissolved, strike-off and insolvency never score Low.</li>
<li>Batch candidates with <a href="/guides/uk-company-bulk-csv-api"><code>/bulk-csv</code></a> or <a href="/guides/uk-company-watchlist-api"><code>/watchlist</code></a> for ops review.</li>
<li>After activation, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for status and filing events.</li>
<li>Related: <a href="/use-cases/supplier-vetting">supplier vetting</a>. Honest limits: register/filing only — not credit or fulfilment risk.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/procurement-vendor-screening": page({
    path: "/use-cases/procurement-vendor-screening",
    title: "Procurement vendor screening UK company API | UK Company Intelligence",
    description:
      "Screen UK procurement vendors on Companies House register risk before award — bulk CSV for shortlists, change polls after contract start.",
    h1: "Procurement vendor screening",
    body: `<ul>
<li>Gate shortlists with <code>GET /v1/company/risk?number=…</code> — liquidations and not-active statuses never score Low or Proceed.</li>
<li>Export panels with <a href="/guides/uk-company-bulk-csv-api"><code>/bulk-csv</code></a>; hand off via <a href="/guides/uk-company-watchlist-report-api">watchlist report</a>.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency and filing events.</li>
<li>Related: <a href="/use-cases/supplier-vetting">supplier vetting</a>, <a href="/use-cases/uk-due-diligence-api">due diligence</a>. Not a credit bureau or full KYB stack.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/insurance-underwriting-screen": page({
    path: "/use-cases/insurance-underwriting-screen",
    title: "Insurance underwriting UK company screen API | UK Company Intelligence",
    description:
      "Pre-bind UK company register screens for insurance underwriting — status, insolvency and filing signals with honest coverage limits.",
    h1: "Insurance underwriting register screens",
    body: `<ul>
<li>Call <code>GET /v1/company/risk?number=…</code> before bind — not-active and insolvency-history companies never score Low.</li>
<li>Attach evidence via <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-filing-history-api">filings</a>, and <a href="/guides/uk-company-report-api">report</a>.</li>
<li>Revisit mid-term with <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> polls.</li>
<li>Honest limits: register/filing only — not loss history, credit scores, or actuarial pricing.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/property-landlord-company-check": page({
    path: "/use-cases/property-landlord-company-check",
    title: "Property landlord UK company check API | UK Company Intelligence",
    description:
      "Check UK corporate landlords on Companies House register status and filing risk before lease — then monitor with change polls.",
    h1: "Corporate landlord register checks",
    body: `<ul>
<li>Gate leases with <code>GET /v1/company/risk?number=…</code> — dissolved, strike-off and insolvency never score Low.</li>
<li>Confirm identity with <a href="/guides/uk-company-summary-api">summary</a> and <a href="/guides/uk-company-officers-api">officers</a>; browse <a href="/guides/uk-company-page-api">HTML company page</a> if needed.</li>
<li>After signature, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for status and filing events.</li>
<li>Honest limits: register/filing only — not creditworthiness, rent history, or property title checks.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/legal-entity-verification": page({
    path: "/use-cases/legal-entity-verification",
    title: "UK legal entity verification API | UK Company Intelligence",
    description:
      "Verify a UK legal entity against Companies House — name, status, incorporation and risk verdict for contracts and agent workflows.",
    h1: "Legal entity verification for agents",
    body: `<ul>
<li>Resolve identity with <a href="/guides/uk-company-search-api"><code>/search</code></a> then <a href="/guides/uk-company-summary-api"><code>/summary</code></a>.</li>
<li>Gate with <code>GET /v1/company/risk?number=…</code> — not-active companies are never Low or Proceed.</li>
<li>Enrich with <a href="/guides/uk-company-officers-api">officers</a>, <a href="/guides/uk-company-psc-api">PSC</a>, and <a href="/guides/uk-company-decision-api">decision</a> for review packs.</li>
<li>Honest limits: register/filing verification only — not identity proofing of natural persons or sanctions screening.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/bank-account-opening-kyb": page({
    path: "/use-cases/bank-account-opening-kyb",
    title: "Bank account opening KYB UK company API | UK Company Intelligence",
    description:
      "Companies House register KYB for UK business bank account opening — status, insolvency and filing gates before account create.",
    h1: "Bank account opening KYB gates",
    body: `<ul>
<li>Call <code>GET /v1/company/risk?number=…</code> before account create — liquidations and not-active statuses never score Low.</li>
<li>Collect <a href="/guides/uk-company-directors-api">directors</a>, <a href="/guides/uk-company-psc-api">PSC</a>, and <a href="/guides/uk-company-red-flags-api">red flags</a> for the KYB pack.</li>
<li>After open, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for ongoing monitoring.</li>
<li>Complement: <a href="/use-cases/fintech-kyb-onboarding">fintech KYB</a>. Not a full AML stack — no PEP/sanctions claims.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/compare/kompany-alternative": page({
    path: "/compare/kompany-alternative",
    title: "Kompany alternative for UK company risk API | UK Company Intelligence",
    description:
      "Agent-friendly UK Companies House risk verdicts as a lightweight alternative positioning to multi-jurisdiction KYB platforms — honest UK register scope.",
    h1: "UK register risk vs multi-jurisdiction KYB",
    body: `<ul>
<li>UKCI focuses on UK Companies House register and filing signals with a single <code>assess()</code> brain — free during beta.</li>
<li>Use <code>/v1/company/risk</code>, <a href="/guides/uk-company-decision-api">decision</a>, and <a href="/guides/uk-company-changes-api">changes</a> for agent gates and polls.</li>
<li>We do not claim global company coverage, IDV, or sanctions — see <a href="/use-cases/aml-kyb-checks">AML/KYB limits</a>.</li>
<li>Related compares: <a href="/compare/creditsafe-alternative">Creditsafe</a>, <a href="/compare/opencorporates-alternative">OpenCorporates</a>.</li>
<li>Not affiliated with Companies House or Kompany. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/lending-counterparty-screen": page({
    path: "/use-cases/lending-counterparty-screen",
    title: "Lending counterparty UK company screen API | UK Company Intelligence",
    description:
      "Pre-lend UK company register screens — status, insolvency and filing risk before facility, then monitor with change polls.",
    h1: "Lending counterparty register screens",
    body: `<ul>
<li>Gate facilities with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-decision-api">decision</a>, <a href="/guides/uk-company-red-flags-api">red flags</a>, and <a href="/guides/uk-company-report-api">report</a> for credit ops review.</li>
<li>After drawdown, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for material events.</li>
<li>Honest limits: register/filing only — not credit bureau scores, affordability, or personal guarantees.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/construction-subcontractor-screen": page({
    path: "/use-cases/construction-subcontractor-screen",
    title: "Construction subcontractor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK construction subcontractors on Companies House before award — status, insolvency and filing risk, then poll for changes.",
    h1: "Construction subcontractor register screens",
    body: `<ul>
<li>Gate awards with <code>GET /v1/company/risk?number=…</code> — liquidation, strike-off and not-active statuses never score Low.</li>
<li>Pull <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-charges-api">charges</a>, and <a href="/guides/uk-company-directors-api">directors</a> into the contractor pack.</li>
<li>During the job, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps and office moves.</li>
<li>Related: <a href="/use-cases/procurement-vendor-screening">procurement vendor screening</a>. Honest limits: register/filing only — not CIS, insurance certificates, or site H&amp;S.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/logistics-carrier-vetting": page({
    path: "/use-cases/logistics-carrier-vetting",
    title: "Logistics carrier UK company vetting API | UK Company Intelligence",
    description:
      "Vet UK logistics and haulage carriers on Companies House before onboarding — status, insolvency and filing risk, then poll for changes.",
    h1: "Logistics carrier register vetting",
    body: `<ul>
<li>Gate carrier onboarding with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-officers-api">officers</a> for the carrier pack.</li>
<li>After accept, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/supplier-vetting">supplier vetting</a>, <a href="/use-cases/procurement-vendor-screening">procurement</a>. Honest limits: register/filing only — not operator licences, insurance, or delivery SLA.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/trade-credit-screen": page({
    path: "/use-cases/trade-credit-screen",
    title: "Trade credit UK company screen API | UK Company Intelligence",
    description:
      "Screen UK buyers before extending trade credit — Companies House status, insolvency and filing risk, then poll for changes.",
    h1: "Trade credit register screens",
    body: `<ul>
<li>Gate credit terms with <code>GET /v1/company/risk?number=…</code> — liquidation and not-active statuses never score Low.</li>
<li>Bundle <a href="/guides/uk-company-decision-api">decision</a>, <a href="/guides/uk-company-red-flags-api">red flags</a>, and <a href="/guides/uk-company-health-api">filing health</a> for credit ops.</li>
<li>After terms are live, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps and overdue filings.</li>
<li>Related: <a href="/use-cases/invoice-risk">invoice risk</a>, <a href="/use-cases/lending-counterparty-screen">lending screen</a>. Honest limits: register/filing only — not credit bureau scores, payment history, or affordability.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/saas-vendor-risk": page({
    path: "/use-cases/saas-vendor-risk",
    title: "SaaS vendor UK company risk API | UK Company Intelligence",
    description:
      "Screen UK SaaS and software vendors on Companies House before procurement — status, insolvency and filing risk, then poll for changes.",
    h1: "SaaS vendor register risk screens",
    body: `<ul>
<li>Gate vendor onboarding with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-report-api">report</a> for procurement packs.</li>
<li>After contract, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps and filing drift.</li>
<li>Related: <a href="/use-cases/supplier-vetting">supplier vetting</a>, <a href="/use-cases/procurement-vendor-screening">procurement</a>. Honest limits: register/filing only — not security questionnaires, SOC reports, or uptime SLAs.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/recruitment-agency-vetting": page({
    path: "/use-cases/recruitment-agency-vetting",
    title: "Recruitment agency UK company vetting API | UK Company Intelligence",
    description:
      "Vet UK recruitment and staffing agencies on Companies House before contracting — status, insolvency and filing risk, then poll for changes.",
    h1: "Recruitment agency register vetting",
    body: `<ul>
<li>Gate agency onboarding with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-officers-api">officers</a>, and <a href="/guides/uk-company-status-check-api">status</a> for the agency pack.</li>
<li>After go-live, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/supplier-vetting">supplier vetting</a>, <a href="/use-cases/procurement-vendor-screening">procurement</a>. Honest limits: register/filing only — not employment agency licences, payroll compliance, or candidate right-to-work.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/ecommerce-merchant-vetting": page({
    path: "/use-cases/ecommerce-merchant-vetting",
    title: "Ecommerce merchant UK company vetting API | UK Company Intelligence",
    description:
      "Vet UK ecommerce merchants on Companies House before marketplace or payment onboarding — status, insolvency and filing risk, then poll for changes.",
    h1: "Ecommerce merchant register vetting",
    body: `<ul>
<li>Gate merchant onboarding with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-decision-api">decision</a> for the merchant pack.</li>
<li>After accept, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/marketplace-seller-vetting">marketplace seller vetting</a>, <a href="/use-cases/fintech-kyb-onboarding">fintech KYB</a>. Honest limits: register/filing only — not card-scheme risk, chargeback rates, or fulfilment SLAs.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/franchisee-company-check": page({
    path: "/use-cases/franchisee-company-check",
    title: "Franchisee UK company check API | UK Company Intelligence",
    description:
      "Screen UK franchisee companies on Companies House before awarding a territory — status, insolvency and filing risk, then poll for changes.",
    h1: "Franchisee register company checks",
    body: `<ul>
<li>Gate franchise awards with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-officers-api">officers</a>, and <a href="/guides/uk-company-report-api">report</a> for the franchise pack.</li>
<li>After open, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/lending-counterparty-screen">lending screen</a>, <a href="/use-cases/legal-entity-verification">legal entity verification</a>. Honest limits: register/filing only — not franchise disclosure docs, personal guarantees, or unit P&amp;L.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/hospitality-supplier-screen": page({
    path: "/use-cases/hospitality-supplier-screen",
    title: "Hospitality supplier UK company screen API | UK Company Intelligence",
    description:
      "Screen UK hospitality suppliers on Companies House before onboarding — status, insolvency and filing risk, then poll for changes.",
    h1: "Hospitality supplier register screens",
    body: `<ul>
<li>Gate supplier onboarding with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-health-api">filing health</a> for the supplier pack.</li>
<li>After go-live, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps and overdue filings.</li>
<li>Related: <a href="/use-cases/supplier-vetting">supplier vetting</a>, <a href="/use-cases/procurement-vendor-screening">procurement</a>. Honest limits: register/filing only — not food hygiene ratings, allergen compliance, or delivery SLAs.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/facilities-management-vendor": page({
    path: "/use-cases/facilities-management-vendor",
    title: "Facilities management vendor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK facilities management vendors on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "Facilities management vendor register screens",
    body: `<ul>
<li>Gate FM vendor award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the vendor pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/procurement-vendor-screening">procurement</a>, <a href="/use-cases/supplier-vetting">supplier vetting</a>. Honest limits: register/filing only — not site H&amp;S certificates, insurance schedules, or SLA performance.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/healthcare-supplier-screen": page({
    path: "/use-cases/healthcare-supplier-screen",
    title: "Healthcare supplier UK company screen API | UK Company Intelligence",
    description:
      "Screen UK healthcare suppliers on Companies House before onboarding — status, insolvency and filing risk, then poll for changes.",
    h1: "Healthcare supplier register screens",
    body: `<ul>
<li>Gate supplier onboarding with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-health-api">filing health</a> for the supplier pack.</li>
<li>After go-live, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps and overdue filings.</li>
<li>Related: <a href="/use-cases/procurement-vendor-screening">procurement</a>, <a href="/use-cases/supplier-vetting">supplier vetting</a>. Honest limits: register/filing only — not CQC ratings, MHRA licences, or clinical quality scores.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/education-supplier-screen": page({
    path: "/use-cases/education-supplier-screen",
    title: "Education supplier UK company screen API | UK Company Intelligence",
    description:
      "Screen UK education suppliers on Companies House before onboarding — status, insolvency and filing risk, then poll for changes.",
    h1: "Education supplier register screens",
    body: `<ul>
<li>Gate supplier onboarding with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-health-api">filing health</a> for the supplier pack.</li>
<li>After go-live, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps and overdue filings.</li>
<li>Related: <a href="/use-cases/procurement-vendor-screening">procurement</a>, <a href="/use-cases/supplier-vetting">supplier vetting</a>. Honest limits: register/filing only — not Ofsted outcomes, DBS checks, or curriculum quality.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/energy-supplier-screen": page({
    path: "/use-cases/energy-supplier-screen",
    title: "Energy supplier UK company screen API | UK Company Intelligence",
    description:
      "Screen UK energy suppliers and contractors on Companies House before onboarding — status, insolvency and filing risk, then poll for changes.",
    h1: "Energy supplier register screens",
    body: `<ul>
<li>Gate supplier onboarding with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the supplier pack.</li>
<li>After go-live, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/procurement-vendor-screening">procurement</a>, <a href="/use-cases/construction-subcontractor-screen">construction subcontractor</a>. Honest limits: register/filing only — not Ofgem licences, meter asset numbers, or site safety certs.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/cleaning-contractor-screen": page({
    path: "/use-cases/cleaning-contractor-screen",
    title: "Cleaning contractor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK cleaning contractors on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "Cleaning contractor register screens",
    body: `<ul>
<li>Gate contractor award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-health-api">filing health</a> for the contractor pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps and overdue filings.</li>
<li>Related: <a href="/use-cases/facilities-management-vendor">facilities management</a>, <a href="/use-cases/procurement-vendor-screening">procurement</a>. Honest limits: register/filing only — not COSHH, insurance schedules, or site SLA scores.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/manufacturing-supplier-screen": page({
    path: "/use-cases/manufacturing-supplier-screen",
    title: "Manufacturing supplier UK company screen API | UK Company Intelligence",
    description:
      "Screen UK manufacturing suppliers on Companies House before onboarding — status, insolvency and filing risk, then poll for changes.",
    h1: "Manufacturing supplier register screens",
    body: `<ul>
<li>Gate supplier onboarding with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the supplier pack.</li>
<li>After go-live, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/procurement-vendor-screening">procurement</a>, <a href="/use-cases/trade-credit-screen">trade credit</a>. Honest limits: register/filing only — not ISO certs, quality audits, or capacity planning.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/charity-grantee-screen": page({
    path: "/use-cases/charity-grantee-screen",
    title: "Charity grantee UK company screen API | UK Company Intelligence",
    description:
      "Screen UK company grantees on Companies House before award — status, insolvency and filing risk, then poll for changes.",
    h1: "Charity grantee register screens",
    body: `<ul>
<li>Gate company grantee awards with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-officers-api">officers</a> for the grant pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps and office moves.</li>
<li>Related: <a href="/use-cases/legal-entity-verification">legal entity verification</a>, <a href="/use-cases/uk-due-diligence-api">due diligence</a>. Honest limits: Companies House register/filing only — not Charity Commission filings, trustee checks, or grant-outcome assurance.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/waste-management-contractor": page({
    path: "/use-cases/waste-management-contractor",
    title: "Waste management contractor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK waste management contractors on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "Waste management contractor register screens",
    body: `<ul>
<li>Gate contractor award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the contractor pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/facilities-management-vendor">facilities management</a>, <a href="/use-cases/procurement-vendor-screening">procurement</a>. Honest limits: register/filing only — not Environment Agency permits, waste carrier licences, or site compliance scores.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/it-msp-vendor": page({
    path: "/use-cases/it-msp-vendor",
    title: "IT MSP vendor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK IT managed service providers on Companies House before onboarding — status, insolvency and filing risk, then poll for changes.",
    h1: "IT MSP vendor register screens",
    body: `<ul>
<li>Gate MSP onboarding with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-health-api">filing health</a> for the vendor pack.</li>
<li>After go-live, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps and overdue filings.</li>
<li>Related: <a href="/use-cases/saas-vendor-risk">SaaS vendor risk</a>, <a href="/use-cases/procurement-vendor-screening">procurement</a>. Honest limits: register/filing only — not cyber certifications, uptime SLAs, or data-processing assurance.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/accounting-practice-screen": page({
    path: "/use-cases/accounting-practice-screen",
    title: "Accounting practice UK company screen API | UK Company Intelligence",
    description:
      "Screen UK accounting practices on Companies House before engagement — status, insolvency and filing risk, then poll for changes.",
    h1: "Accounting practice register screens",
    body: `<ul>
<li>Gate practice engagement with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-officers-api">officers</a> for the engagement pack.</li>
<li>After engage, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps and office moves.</li>
<li>Related: <a href="/use-cases/legal-entity-verification">legal entity verification</a>, <a href="/use-cases/uk-due-diligence-api">due diligence</a>. Honest limits: register/filing only — not ICAEW/ACCA membership, PI insurance, or audit quality scores.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/legal-practice-screen": page({
    path: "/use-cases/legal-practice-screen",
    title: "Legal practice UK company screen API | UK Company Intelligence",
    description:
      "Screen UK legal practices on Companies House before engagement — status, insolvency and filing risk, then poll for changes.",
    h1: "Legal practice register screens",
    body: `<ul>
<li>Gate practice engagement with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-officers-api">officers</a> for the engagement pack.</li>
<li>After engage, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps and office moves.</li>
<li>Related: <a href="/use-cases/legal-entity-verification">legal entity verification</a>, <a href="/use-cases/accounting-practice-screen">accounting practice</a>. Honest limits: register/filing only — not SRA authorisation, practising certificates, or panel quality ratings.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/security-guarding-contractor": page({
    path: "/use-cases/security-guarding-contractor",
    title: "Security guarding contractor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK security guarding contractors on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "Security guarding contractor register screens",
    body: `<ul>
<li>Gate contractor award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the contractor pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/facilities-management-vendor">facilities management</a>, <a href="/use-cases/procurement-vendor-screening">procurement</a>. Honest limits: register/filing only — not SIA licences, BS standards, or site SLA scores.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/catering-supplier-screen": page({
    path: "/use-cases/catering-supplier-screen",
    title: "Catering supplier UK company screen API | UK Company Intelligence",
    description:
      "Screen UK catering suppliers on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "Catering supplier register screens",
    body: `<ul>
<li>Gate supplier award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-health-api">filing health</a> for the supplier pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps and overdue filings.</li>
<li>Related: <a href="/use-cases/hospitality-supplier-screen">hospitality supplier</a>, <a href="/use-cases/procurement-vendor-screening">procurement</a>. Honest limits: register/filing only — not food hygiene ratings, allergen compliance, or delivery SLAs.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/pest-control-contractor": page({
    path: "/use-cases/pest-control-contractor",
    title: "Pest control contractor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK pest control contractors on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "Pest control contractor register screens",
    body: `<ul>
<li>Gate contractor award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the contractor pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/facilities-management-vendor">facilities management</a>, <a href="/use-cases/cleaning-contractor-screen">cleaning contractor</a>. Honest limits: register/filing only — not BPCA membership, pesticide licences, or site treatment SLAs.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/electrical-contractor-screen": page({
    path: "/use-cases/electrical-contractor-screen",
    title: "Electrical contractor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK electrical contractors on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "Electrical contractor register screens",
    body: `<ul>
<li>Gate contractor award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the contractor pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/construction-subcontractor-screen">construction subcontractor</a>, <a href="/use-cases/facilities-management-vendor">facilities management</a>. Honest limits: register/filing only — not NICEIC/NAPIT schemes, Part P competence, or site H&amp;S scores.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/plumbing-contractor-screen": page({
    path: "/use-cases/plumbing-contractor-screen",
    title: "Plumbing contractor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK plumbing and heating contractors on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "Plumbing contractor register screens",
    body: `<ul>
<li>Gate contractor award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the contractor pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/electrical-contractor-screen">electrical contractor</a>, <a href="/use-cases/facilities-management-vendor">facilities management</a>. Honest limits: register/filing only — not Gas Safe registration, WaterSafe schemes, or site H&amp;S scores.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/scaffolding-contractor-screen": page({
    path: "/use-cases/scaffolding-contractor-screen",
    title: "Scaffolding contractor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK scaffolding contractors on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "Scaffolding contractor register screens",
    body: `<ul>
<li>Gate contractor award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the contractor pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/construction-subcontractor-screen">construction subcontractor</a>, <a href="/use-cases/electrical-contractor-screen">electrical contractor</a>. Honest limits: register/filing only — not CISRS cards, TG20 compliance, or site H&amp;S scores.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/roofing-contractor-screen": page({
    path: "/use-cases/roofing-contractor-screen",
    title: "Roofing contractor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK roofing contractors on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "Roofing contractor register screens",
    body: `<ul>
<li>Gate contractor award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the contractor pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/scaffolding-contractor-screen">scaffolding contractor</a>, <a href="/use-cases/construction-subcontractor-screen">construction subcontractor</a>. Honest limits: register/filing only — not NFRC membership, competency cards, or site H&amp;S scores.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/fire-protection-contractor-screen": page({
    path: "/use-cases/fire-protection-contractor-screen",
    title: "Fire protection contractor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK fire protection contractors on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "Fire protection contractor register screens",
    body: `<ul>
<li>Gate contractor award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the contractor pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/facilities-management-vendor">facilities management</a>, <a href="/use-cases/security-guarding-contractor">security guarding</a>. Honest limits: register/filing only — not BAFE/IFC certification, fire-risk assessments, or site compliance scores.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/painting-decorating-contractor-screen": page({
    path: "/use-cases/painting-decorating-contractor-screen",
    title: "Painting decorating contractor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK painting and decorating contractors on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "Painting and decorating contractor register screens",
    body: `<ul>
<li>Gate contractor award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the contractor pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/facilities-management-vendor">facilities management</a>, <a href="/use-cases/construction-subcontractor-screen">construction subcontractor</a>. Honest limits: register/filing only — not CSCS cards, insurance schedules, or site H&amp;S scores.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/glazing-contractor-screen": page({
    path: "/use-cases/glazing-contractor-screen",
    title: "Glazing contractor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK glazing contractors on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "Glazing contractor register screens",
    body: `<ul>
<li>Gate contractor award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the contractor pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/construction-subcontractor-screen">construction subcontractor</a>, <a href="/use-cases/facilities-management-vendor">facilities management</a>. Honest limits: register/filing only — not FENSA registration, competency cards, or site H&amp;S scores.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/hvac-contractor-screen": page({
    path: "/use-cases/hvac-contractor-screen",
    title: "HVAC contractor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK HVAC contractors on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "HVAC contractor register screens",
    body: `<ul>
<li>Gate contractor award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the contractor pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/plumbing-contractor-screen">plumbing contractor</a>, <a href="/use-cases/facilities-management-vendor">facilities management</a>. Honest limits: register/filing only — not F-Gas certificates, MCS schemes, or site H&amp;S scores.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/landscaping-contractor-screen": page({
    path: "/use-cases/landscaping-contractor-screen",
    title: "Landscaping contractor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK landscaping contractors on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "Landscaping contractor register screens",
    body: `<ul>
<li>Gate contractor award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the contractor pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/facilities-management-vendor">facilities management</a>, <a href="/use-cases/construction-subcontractor-screen">construction subcontractor</a>. Honest limits: register/filing only — not BALI membership, pesticide licences, or site H&amp;S scores.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/groundworks-contractor-screen": page({
    path: "/use-cases/groundworks-contractor-screen",
    title: "Groundworks contractor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK groundworks contractors on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "Groundworks contractor register screens",
    body: `<ul>
<li>Gate contractor award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the contractor pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/construction-subcontractor-screen">construction subcontractor</a>, <a href="/use-cases/scaffolding-contractor-screen">scaffolding contractor</a>. Honest limits: register/filing only — not CSCS cards, plant certificates, or site H&amp;S scores.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/joinery-contractor-screen": page({
    path: "/use-cases/joinery-contractor-screen",
    title: "Joinery contractor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK joinery contractors on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "Joinery contractor register screens",
    body: `<ul>
<li>Gate contractor award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the contractor pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/construction-subcontractor-screen">construction subcontractor</a>, <a href="/use-cases/painting-decorating-contractor-screen">painting decorating</a>. Honest limits: register/filing only — not CSCS cards, timber certifications, or site H&amp;S scores.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/plastering-contractor-screen": page({
    path: "/use-cases/plastering-contractor-screen",
    title: "Plastering contractor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK plastering contractors on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "Plastering contractor register screens",
    body: `<ul>
<li>Gate contractor award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the contractor pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/construction-subcontractor-screen">construction subcontractor</a>, <a href="/use-cases/painting-decorating-contractor-screen">painting decorating</a>. Honest limits: register/filing only — not CSCS cards, NVQ competence, or site H&amp;S scores.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/tiling-contractor-screen": page({
    path: "/use-cases/tiling-contractor-screen",
    title: "Tiling contractor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK tiling contractors on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "Tiling contractor register screens",
    body: `<ul>
<li>Gate contractor award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the contractor pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/construction-subcontractor-screen">construction subcontractor</a>, <a href="/use-cases/plastering-contractor-screen">plastering contractor</a>. Honest limits: register/filing only — not CSCS cards, trade association membership, or site H&amp;S scores.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/bricklaying-contractor-screen": page({
    path: "/use-cases/bricklaying-contractor-screen",
    title: "Bricklaying contractor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK bricklaying contractors on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "Bricklaying contractor register screens",
    body: `<ul>
<li>Gate contractor award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the contractor pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/construction-subcontractor-screen">construction subcontractor</a>, <a href="/use-cases/groundworks-contractor-screen">groundworks contractor</a>. Honest limits: register/filing only — not CSCS cards, NVQ competence, or site H&amp;S scores.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/floor-fitting-contractor-screen": page({
    path: "/use-cases/floor-fitting-contractor-screen",
    title: "Floor fitting contractor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK floor fitting contractors on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "Floor fitting contractor register screens",
    body: `<ul>
<li>Gate contractor award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the contractor pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/construction-subcontractor-screen">construction subcontractor</a>, <a href="/use-cases/tiling-contractor-screen">tiling contractor</a>. Honest limits: register/filing only — not CSCS cards, manufacturer warranties, or site H&amp;S scores.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/drylining-contractor-screen": page({
    path: "/use-cases/drylining-contractor-screen",
    title: "Drylining contractor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK drylining contractors on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "Drylining contractor register screens",
    body: `<ul>
<li>Gate contractor award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the contractor pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/construction-subcontractor-screen">construction subcontractor</a>, <a href="/use-cases/plastering-contractor-screen">plastering contractor</a>. Honest limits: register/filing only — not CSCS cards, manufacturer system approvals, or site H&amp;S scores.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/carpentry-contractor-screen": page({
    path: "/use-cases/carpentry-contractor-screen",
    title: "Carpentry contractor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK carpentry contractors on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "Carpentry contractor register screens",
    body: `<ul>
<li>Gate contractor award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the contractor pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/construction-subcontractor-screen">construction subcontractor</a>, <a href="/use-cases/joinery-contractor-screen">joinery contractor</a>. Honest limits: register/filing only — not CSCS cards, trade qualification cards, or site H&amp;S scores.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
  "/use-cases/demolition-contractor-screen": page({
    path: "/use-cases/demolition-contractor-screen",
    title: "Demolition contractor UK company screen API | UK Company Intelligence",
    description:
      "Screen UK demolition contractors on Companies House before contract award — status, insolvency and filing risk, then poll for changes.",
    h1: "Demolition contractor register screens",
    body: `<ul>
<li>Gate contractor award with <code>GET /v1/company/risk?number=…</code> — not-active and insolvency-history companies never score Low.</li>
<li>Bundle <a href="/guides/uk-company-red-flags-api">red flags</a>, <a href="/guides/uk-company-status-check-api">status</a>, and <a href="/guides/uk-company-charges-api">charges</a> for the contractor pack.</li>
<li>After award, poll <a href="/guides/uk-company-changes-api"><code>/v1/company/changes</code></a> for insolvency steps, charges and office moves.</li>
<li>Related: <a href="/use-cases/construction-subcontractor-screen">construction subcontractor</a>, <a href="/use-cases/groundworks-contractor-screen">groundworks contractor</a>. Honest limits: register/filing only — not CSCS cards, asbestos licences, or site H&amp;S scores.</li>
<li>Not affiliated with Companies House. Free during beta.</li>
</ul>`,
  }),
};



export const SITEMAP_XML = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>/</loc></url>
  <url><loc>/llms.txt</loc></url>
  <url><loc>/openapi.json</loc></url>
${Object.keys(LANDERS)
  .sort()
  .map((p) => `  <url><loc>${p}</loc></url>`)
  .join("\n")}
</urlset>
`;
