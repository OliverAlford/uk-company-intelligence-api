// Host-agnostic SEO landing pages. Paths only — no final domain assumed.
// Expand this map as Marketing locks more keywords; keep pages thin and CTA to /v1/company/risk.

function page(opts: { path: string; title: string; description: string; h1: string; body: string }): string {
  const { path, title, description, h1, body } = opts;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${path}">
<meta name="robots" content="index,follow">
<style>
:root{--ink:#0f1b2d;--muted:#55657a;--line:#dde4ee;--bg:#f6f8fb;--brand:#1d4ed8}
*{box-sizing:border-box}body{margin:0;font-family:Georgia,"Times New Roman",serif;color:var(--ink);background:var(--bg);line-height:1.6}
.wrap{max-width:720px;margin:0 auto;padding:48px 22px 64px}
nav{font-family:system-ui,sans-serif;font-size:14px;margin-bottom:28px}
nav a{color:var(--brand);text-decoration:none;margin-right:14px}
h1{font-size:34px;line-height:1.15;letter-spacing:-.02em;margin:0 0 14px}
p.lead{font-size:18px;color:var(--muted);margin:0 0 22px}
.cta{display:inline-block;font-family:system-ui,sans-serif;background:var(--brand);color:#fff;text-decoration:none;padding:12px 16px;border-radius:8px;font-weight:600}
ul{padding-left:1.2em}li{margin:6px 0}code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:0.92em}
footer{margin-top:40px;padding-top:18px;border-top:1px solid var(--line);font-family:system-ui,sans-serif;font-size:13px;color:var(--muted)}
</style>
</head>
<body>
<div class="wrap">
<nav><a href="/">Home</a><a href="/openapi.json">OpenAPI</a><a href="/llms.txt">llms.txt</a></nav>
<h1>${h1}</h1>
<p class="lead">${description}</p>
${body}
<p style="margin-top:28px"><a class="cta" href="/#try">Try a live company check</a></p>
<footer>Register and filing-compliance signals from Companies House (OGL v3.0). Not a credit score. Free during beta.</footer>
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
};

export const SITEMAP_XML = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>/</loc></url>
  <url><loc>/llms.txt</loc></url>
  <url><loc>/openapi.json</loc></url>
  <url><loc>/use-cases/supplier-vetting</loc></url>
  <url><loc>/use-cases/invoice-risk</loc></url>
  <url><loc>/use-cases/agent-tools</loc></url>
  <url><loc>/guides/companies-house-risk-api</loc></url>
</urlset>
`;
