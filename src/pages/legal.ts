// Legal HTML pages for paid-traffic / ads policy readiness.
// Honest beta wording — not legal advice; Owner should review before large spend.

import { BRAND_CANONICAL_ORIGIN } from "./landers";

function legalPage(opts: {
  path: string;
  title: string;
  description: string;
  h1: string;
  body: string;
}): string {
  const { path, title, description, h1, body } = opts;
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
*{box-sizing:border-box}body{margin:0;font-family:Georgia,"Times New Roman",serif;color:var(--ink);background:var(--bg);line-height:1.65}
.wrap{max-width:720px;margin:0 auto;padding:48px 22px 64px}
nav{font-family:system-ui,sans-serif;font-size:14px;margin-bottom:28px}
nav a{color:var(--brand);text-decoration:none;margin-right:14px}
h1{font-size:34px;line-height:1.15;letter-spacing:-.02em;margin:0 0 14px}
h2{font-size:20px;margin:28px 0 10px;font-family:system-ui,sans-serif}
p.lead{font-size:17px;color:var(--muted);margin:0 0 22px}
p,li{font-size:16px}ul{padding-left:1.2em}li{margin:6px 0}
footer{margin-top:40px;padding-top:18px;border-top:1px solid var(--line);font-family:system-ui,sans-serif;font-size:13px;color:var(--muted)}
.updated{font-family:system-ui,sans-serif;font-size:13px;color:var(--muted);margin:0 0 22px}
</style>
</head>
<body>
<div class="wrap">
<nav aria-label="Primary"><a href="/">Home</a><a href="/privacy">Privacy</a><a href="/openapi.json">OpenAPI</a></nav>
<h1>${h1}</h1>
<p class="lead">${description}</p>
<p class="updated">Last updated: 6 December 2026 (Europe/London).</p>
${body}
<footer>UK Company Intelligence · <a href="/privacy">Privacy</a> · Not affiliated with Companies House. This page is informational and not legal advice.</footer>
</div>
</body>
</html>`;
}

export const PRIVACY_HTML = legalPage({
  path: "/privacy",
  title: "Privacy Policy | UK Company Intelligence",
  description:
    "How UK Company Intelligence handles visitor analytics, API requests, and Companies House public data during the free beta.",
  h1: "Privacy Policy",
  body: `<h2>Who we are</h2>
<p>UK Company Intelligence (“we”, “us”) provides a free beta API and website that turn public Companies House register and filing signals into counterparty risk verdicts for operators and software agents.</p>
<h2>What this service processes</h2>
<ul>
<li><strong>API lookups you request</strong> — company numbers and related public register fields returned by Companies House. We do not ask you to create an account during beta.</li>
<li><strong>Technical request logs</strong> — privacy-safe route counters on <code>/metrics</code> (pathnames only; no company numbers in those counters).</li>
<li><strong>Visitor analytics</strong> — Cloudflare Web Analytics (cookieless) and, when configured, optional advertising conversion tags. These measure page views and campaign performance, not company lookup contents.</li>
</ul>
<h2>What we do not do</h2>
<ul>
<li>We do not sell personal data.</li>
<li>We do not provide credit scores, consumer credit reports, or financial advice.</li>
<li>We are not affiliated with Companies House.</li>
<li>Payments are not enabled in this beta; we do not collect card details.</li>
</ul>
<h2>Legal basis and retention</h2>
<p>Register data is public sector information under the Open Government Licence. Transient processing supports the API response you requested. Analytics aggregates are retained according to Cloudflare / advertising-platform defaults for the tools we enable.</p>
<h2>Cookies and similar technologies</h2>
<p>Cloudflare Web Analytics is designed to be cookieless. If Google Ads or LinkedIn conversion tags are enabled by the site operator, those vendors may set or read their own cookies or similar identifiers under their policies. You can use browser controls to limit third-party cookies.</p>
<h2>Third parties</h2>
<ul>
<li>Companies House (upstream public register API).</li>
<li>Cloudflare (hosting, security, Web Analytics).</li>
<li>Optional: Google Ads and LinkedIn advertising measurement when the operator configures conversion tags.</li>
</ul>
<h2>Contact</h2>
<p>For privacy questions about this beta service, contact the operator via the channels listed on <a href="https://ukcompanyintelligence.com/">ukcompanyintelligence.com</a>.</p>
<p>If you are in the UK/EEA and believe we process personal data about you beyond public company officer names returned by Companies House, contact us to exercise applicable rights (access, erasure, objection) where they apply.</p>`,
});

/** Paths served as legal HTML (also appear in sitemap). */
export const LEGAL_PAGES: Record<string, string> = {
  "/privacy": PRIVACY_HTML,
};
