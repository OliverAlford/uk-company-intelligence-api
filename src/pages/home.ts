// Product page served at "/". All dynamic data is rendered by /app.js with
// textContent only (no innerHTML of API data). CSP: script-src 'self'.

const EXAMPLE_RESPONSE = `{
  "api_version": "1",
  "summary": {
    "company_name": "GLOBAL AIRLINES LTD",
    "company_status": "liquidation",
    "concern": "severe",
    "action": "escalate",
    "coverage": { "level": "complete", "checks_run": 8, "checks_total": 8,
                  "statement": "All 8 register and filing checks ran. Filed accounts figures are not assessed." },
    "freshness": { "generated_at": "2026-12-16T22:19:00Z", "max_data_age_seconds": 0 }
  },
  "company": {
    "company_number": "13508008",
    "company_name": "GLOBAL AIRLINES LTD",
    "company_status": "liquidation"
  },
  "verdict": {
    "concern": "severe",
    "action": "escalate",
    "headline": "Not assessed: company is in liquidation",
    "reasons": ["Company is in liquidation", "1 insolvency case(s) on record"]
  },
  "flags": [{
    "code": "in_insolvency_process",
    "severity": "critical",
    "title": "Company is in liquidation",
    "evidence": [{ "source": "company-profile",
                   "field": "company_status", "value": "liquidation" }]
  }],
  "coverage": { "not_checked": [],
    "not_covered": ["Filed accounts figures ...", "..."] },
  "sources": { "register_page": "https://find-and-update.company-information.service.gov.uk/company/13508008" }
}`;

const TOOL_DEF = `{
  "name": "uk_company_risk",
  "description": "Counterparty risk verdict for a UK company from the Companies House register. Returns concern, action, evidence-linked flags and coverage.",
  "parameters": {
    "type": "object",
    "properties": {
      "number": { "type": "string", "description": "8-character Companies House number, e.g. 00445790" }
    },
    "required": ["number"]
  }
}
// GET https://api.ukcompanyintelligence.com/v1/company/risk?number={number}`;

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export const HOME_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>UK Company Intelligence: counterparty risk verdicts for AI agents</title>
<meta name="description" content="One API call turns the Companies House register into a counterparty verdict with evidence-linked flags. Built for AI agents and automated workflows.">
<link rel="canonical" href="https://ukcompanyintelligence.com/">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt">
<link rel="alternate" type="application/json" href="/openapi.json" title="OpenAPI">
<style>
:root{--ink:#0f1b2d;--muted:#55657a;--line:#dde4ee;--bg:#f6f8fb;--card:#fff;--brand:#1d4ed8;--brand2:#0b2a6b;
--crit:#b91c1c;--critbg:#fef2f2;--high:#c2410c;--highbg:#fff7ed;--med:#a16207;--medbg:#fefce8;--ok:#15803d;--okbg:#f0fdf4;--grey:#475569;--greybg:#f1f5f9}
*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:var(--ink);background:var(--bg);line-height:1.55}
a{color:var(--brand)}code,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
.wrap{max-width:1080px;margin:0 auto;padding:0 22px}
header.nav{background:#fff;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:5}
header.nav .wrap{display:flex;align-items:center;justify-content:space-between;height:58px}
.logo{font-weight:800;letter-spacing:-.02em;color:var(--ink);text-decoration:none}.logo span{color:var(--brand)}
nav a{margin-left:18px;color:var(--muted);text-decoration:none;font-size:15px}nav a:hover{color:var(--ink)}
.hero{background:linear-gradient(160deg,#0b2a6b 0%,#1d4ed8 70%,#3b82f6 100%);color:#fff;padding:64px 0 56px}
.hero h1{font-size:44px;line-height:1.1;letter-spacing:-.03em;margin:0 0 16px;max-width:780px}
.hero p.lead{font-size:19px;max-width:720px;opacity:.95;margin:0 0 26px}
.btn{display:inline-block;padding:12px 18px;border-radius:10px;font-weight:600;text-decoration:none;margin-right:10px}
.btn.primary{background:#fff;color:var(--brand2)}.btn.ghost{border:1px solid rgba(255,255,255,.6);color:#fff}
.chips{margin-top:26px;display:flex;flex-wrap:wrap;gap:10px}.chip{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.25);padding:6px 12px;border-radius:999px;font-size:14px}
section{padding:54px 0}section h2{font-size:28px;letter-spacing:-.02em;margin:0 0 8px}section p.sub{color:var(--muted);margin:0 0 26px;max-width:760px}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:22px}
.grid2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px}.grid2>*{min-width:0}.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
@media(max-width:820px){.grid2,.grid3{grid-template-columns:1fr}.hero h1{font-size:34px}nav a{margin-left:12px;font-size:14px}}
.table-scroll{width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}
form.try{display:flex;gap:10px;flex-wrap:wrap}form.try input{flex:1;min-width:220px;padding:13px 14px;border:1px solid var(--line);border-radius:10px;font-size:16px}
form.try button{padding:13px 20px;border:0;border-radius:10px;background:var(--brand);color:#fff;font-weight:600;font-size:16px;cursor:pointer}
form.try button:disabled{opacity:.6;cursor:wait}
.samples{margin:14px 0 0;display:flex;flex-wrap:wrap;gap:8px}.samples button{border:1px solid var(--line);background:#fff;border-radius:999px;padding:6px 12px;font-size:14px;cursor:pointer;color:var(--ink)}
.samples button:hover{border-color:var(--brand)}
#message{margin:14px 0 0;color:var(--muted);min-height:22px}#message.error{color:var(--crit)}
#results{margin-top:14px}#results li{padding:8px 0;border-bottom:1px solid var(--line);list-style:none}#results ul{padding:0;margin:0}
#results a{font-weight:600;cursor:pointer}
.verdict{margin-top:22px;display:none}.verdict.show{display:block}
.vhead{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:flex-start}
.vhead h3{margin:0;font-size:24px}.meta{color:var(--muted);font-size:14px}
.badge{display:inline-block;padding:6px 12px;border-radius:999px;font-weight:700;font-size:14px;text-transform:uppercase;letter-spacing:.03em}
.c-low{background:var(--okbg);color:var(--ok)}.c-elevated{background:var(--medbg);color:var(--med)}.c-high{background:var(--highbg);color:var(--high)}
.c-severe{background:var(--critbg);color:var(--crit)}.c-not_trading,.c-not_assessed{background:var(--greybg);color:var(--grey)}
.headline{font-size:18px;font-weight:600;margin:12px 0 0}
.summary{background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:16px;margin:0 0 4px}
.sum-head{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:flex-start}
.sum-head h3{margin:0;font-size:22px}
.sum-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:14px 0 8px}
.sum-grid dt{font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.04em;color:var(--muted);margin:0 0 4px}
.sum-grid dd{margin:0;font-size:16px;font-weight:600;overflow-wrap:anywhere}
.sum-grid .wide{grid-column:1/-1}.sum-grid .wide dd{font-weight:400;font-size:14px}
.meter{display:flex;gap:3px;height:10px;margin:6px 0}.meter span{flex:1;border-radius:3px;background:var(--ok)}.meter span.off{background:var(--line)}.plain{margin:6px 0 0;font-size:16px;color:var(--ink)}
.hist{background:#fff;border:1px solid var(--line);border-radius:10px;padding:2px 14px 6px;margin:12px 0}.hist h4{margin:10px 0 6px}.hist p{margin:4px 0}
.hist .worse{color:var(--crit);font-weight:600}.hist .better{color:var(--ok);font-weight:600}
.linkbtn{background:none;border:0;padding:8px 4px;color:var(--brand2);text-decoration:underline;cursor:pointer;font:inherit;min-height:44px}
.recent{margin:10px 0 0;display:flex;flex-wrap:wrap;gap:8px;align-items:center}.recent button{border:1px solid var(--line);background:#fff;border-radius:999px;padding:8px 12px;font-size:14px;cursor:pointer;color:var(--ink)}
.tl{list-style:none;margin:6px 0 4px;padding:0 0 0 18px;border-left:2px solid var(--line)}
.tl li{position:relative;margin:0 0 14px;padding:0 0 0 14px}
.tl li::before{content:"";position:absolute;left:-26px;top:5px;width:12px;height:12px;border-radius:50%;background:#94a3b8;border:2px solid #fff}
.tl li.s-critical::before{background:var(--crit)}.tl li.s-high::before{background:var(--high)}.tl li.s-medium::before{background:var(--med)}
.tl .when{font-size:12px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.03em}
.tl .what{font-weight:600}.tl .why{font-size:14px;color:var(--muted)}
.cov-details{margin:14px 0}.cov-details summary{cursor:pointer;font-weight:600;padding:8px 0}
#s-coverage{font-size:14px;font-weight:400}
@media(max-width:820px){.sum-grid{grid-template-columns:repeat(2,1fr)}}
.flag{border:1px solid var(--line);border-left-width:5px;border-radius:10px;padding:10px 14px;margin:8px 0;background:#fff}
.flag .t{font-weight:600;margin-bottom:4px}.flag .fr{display:grid;grid-template-columns:110px 1fr;gap:8px;font-size:14px;margin:4px 0;color:var(--ink)}.flag .fl{font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.03em;color:var(--muted);padding-top:2px}.flag .evl{margin:0;padding-left:16px;font-size:13px;color:var(--muted)}.flag .srcs a{display:inline-block;margin:0 12px 4px 0}@media(max-width:480px){.flag .fr{grid-template-columns:1fr;gap:2px}}
.s-critical{border-left-color:var(--crit)}.s-high{border-left-color:var(--high)}.s-medium{border-left-color:var(--med)}.s-info{border-left-color:#94a3b8}
.pill{font-size:11px;font-weight:700;text-transform:uppercase;padding:2px 8px;border-radius:999px;margin-right:8px}
.p-critical{background:var(--critbg);color:var(--crit)}.p-high{background:var(--highbg);color:var(--high)}.p-medium{background:var(--medbg);color:var(--med)}.p-info{background:var(--greybg);color:var(--grey)}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:18px}@media(max-width:820px){.cols{grid-template-columns:1fr}}
ul.clean{padding-left:18px;margin:6px 0}ul.clean li{margin:3px 0}
.links a{margin-right:14px;font-size:14px}
pre{background:#0f172a;color:#e2e8f0;border-radius:12px;padding:16px;overflow:auto;font-size:13px;line-height:1.5;margin:0}
.yes li::marker{content:"✓  ";color:var(--ok)}.no li::marker{content:"✕  ";color:var(--crit)}
table{width:100%;border-collapse:collapse;font-size:15px}th,td{text-align:left;padding:10px;border-bottom:1px solid var(--line);vertical-align:top}th{color:var(--muted);font-weight:600;font-size:13px;text-transform:uppercase;letter-spacing:.04em}
td code{background:var(--bg);padding:2px 6px;border-radius:6px;font-size:13.5px}
footer{border-top:1px solid var(--line);background:#fff;padding:28px 0;color:var(--muted);font-size:14px}
.note{background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:12px 14px;font-size:14px;color:#1e3a8a}
.skip{position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden}
.skip:focus{position:fixed;left:12px;top:12px;width:auto;height:auto;padding:10px 14px;background:#fff;color:var(--brand2);z-index:20;border-radius:8px;border:2px solid var(--brand)}
:focus-visible{outline:3px solid #93c5fd;outline-offset:2px}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.feature-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}@media(max-width:820px){.feature-grid{grid-template-columns:1fr}}
.feature-grid a{display:block;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:16px;text-decoration:none;color:inherit}
.feature-grid a:hover{border-color:var(--brand)}
.feature-grid strong{display:block;color:var(--brand2);margin-bottom:4px}
.feature-grid span{color:var(--muted);font-size:14px}
.explain{margin-top:18px;padding-top:16px;border-top:1px solid var(--line)}
.explain h4{margin:0 0 8px}.explain-prompts{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 10px}
.explain-prompts button{border:1px solid var(--line);background:#fff;border-radius:999px;padding:6px 12px;font-size:14px;cursor:pointer;color:var(--ink)}
.explain-prompts button:hover{border-color:var(--brand)}
#explain-out{background:var(--bg);border-radius:10px;padding:12px 14px;font-size:14px;color:var(--ink);white-space:pre-wrap}
#explain-out:empty{display:none}
.examples{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:0 0 22px}@media(max-width:820px){.examples{grid-template-columns:1fr}}
.ex{text-align:left;width:100%;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px;cursor:pointer;font:inherit;color:inherit}
.ex:hover{border-color:var(--brand)}.ex .who{font-weight:700;margin:8px 0 4px}.ex .ev{font-size:13px;color:var(--muted);margin-top:8px}
.ex .act{font-size:13px;font-weight:600;margin-top:6px;color:var(--brand2)}
.who-for{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}.who-for span{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);padding:8px 12px;border-radius:10px;font-size:14px}
@media(max-width:700px){
header.nav{position:static}
header.nav .wrap{height:auto;flex-direction:column;align-items:flex-start;padding-top:10px;padding-bottom:0}
.logo{white-space:nowrap}
nav[aria-label="Primary"]{display:flex;width:100%;overflow-x:auto;white-space:nowrap;-webkit-overflow-scrolling:touch}
nav[aria-label="Primary"] a{margin:0 18px 0 0;padding:0;min-height:44px;display:inline-flex;align-items:center;font-size:15px}
.wrap{padding:0 16px}
.hero{padding:30px 0 26px}.hero h1{font-size:28px;margin-bottom:12px}.hero p.lead{font-size:16px;margin-bottom:18px}
.who-for,.chips{display:none}
.btn{min-height:44px;line-height:20px;margin-bottom:8px}
section{padding:30px 0}section h2{font-size:24px}
.card{padding:16px}
.examples{gap:10px}.ex{padding:12px}.ex .ev{display:none}
form.try button{width:100%;min-height:48px}form.try input{min-height:48px}
.samples button,.explain-prompts button,.recent button{min-height:44px;padding:10px 14px}
.meta{font-size:14px}.flag .evl{font-size:14px}.pill{font-size:12px}
.sum-grid{grid-template-columns:1fr 1fr}.sum-grid>div:nth-child(4),.sum-grid .wide{grid-column:1/-1}
.sum-head h3{font-size:20px}.headline{font-size:17px}
.links a{display:inline-block;padding:12px 0;margin-right:16px}
.flag .srcs a{display:inline-flex;align-items:center;min-height:44px}
.logo{display:inline-block;line-height:44px}
}
</style>
</head>
<body>
<a class="skip" href="#try">Skip to live demo</a>
<header class="nav"><div class="wrap">
  <a class="logo" href="/">UK Company <span>Intelligence</span></a>
  <nav aria-label="Primary"><a href="#try">Try it</a><a href="#features">Features</a><a href="/tools/bulk-screen">Bulk</a><a href="#api">API</a><a href="#use-cases">Workflows</a><a href="/openapi.json">OpenAPI</a><a href="/llms.txt">llms.txt</a></nav>
</div></header>

<main id="main">
<div class="hero"><div class="wrap">
  <h1>Check a UK counterparty in one API call before your agent commits.</h1>
  <p class="lead"><strong>What:</strong> register + filing risk verdicts with evidence.<br><strong>Who:</strong> agents, developers, and onboarding / KYB workflows.<br><strong>Why different:</strong> concern + action + evidence links — never a silent pass when data is missing.</p>
  <a class="btn primary" href="#try">Try the live demo</a><a class="btn ghost" href="/tools/bulk-screen">Bulk screen</a><a class="btn ghost" href="/tools/changes">Monitoring</a>
  <div class="who-for" aria-label="Built for"><span>AI agents</span><span>Developers</span><span>Onboarding / KYB gates</span></div>
  <div class="chips" aria-label="Product facts"><span class="chip">No API key</span><span class="chip">Free during beta</span><span class="chip">JSON + OpenAPI 3.1</span><span class="chip">Companies House data, OGL v3.0</span></div>
</div></div>

<section id="try" aria-labelledby="try-heading"><div class="wrap">
  <h2 id="try-heading">Live demo — see real verdicts</h2>
  <p class="sub">Click an example or enter any UK company. Same <code>/v1/company/risk</code> endpoint your agent would call.</p>
  <div class="examples" role="group" aria-label="Example risk verdicts">
    <button type="button" class="ex" data-number="00445790">
      <span class="badge c-low">low</span>
      <div class="who">TESCO PLC · 00445790</div>
      <div class="meta">Healthy active company</div>
      <div class="act">Action: standard_checks</div>
      <div class="ev">Evidence: no medium-or-worse flags in the data examined</div>
    </button>
    <button type="button" class="ex" data-number="16232855">
      <span class="badge c-high">high</span>
      <div class="who">LIMITED COMPANY MORTGAGES LTD · 16232855</div>
      <div class="meta">Overdue filing signal</div>
      <div class="act">Action: escalate</div>
      <div class="ev">Evidence: accounts.overdue = true (company-profile)</div>
    </button>
    <button type="button" class="ex" data-number="13508008">
      <span class="badge c-severe">severe</span>
      <div class="who">GLOBAL AIRLINES LTD · 13508008</div>
      <div class="meta">In liquidation</div>
      <div class="act">Action: escalate</div>
      <div class="ev">Evidence: company_status = liquidation → in_insolvency_process</div>
    </button>
  </div>
  <div class="card">
    <form class="try" id="try-form" autocomplete="off">
      <label class="sr-only" for="q">Company name or number</label>
      <input id="q" name="q" maxlength="160" placeholder="e.g. Tesco, or 00445790" autocomplete="organization">
      <button id="go" type="submit">Check company</button>
    </form>
    <div class="samples" role="group" aria-label="More example companies">
      <button type="button" data-number="03977902">Google UK Ltd</button>
      <button type="button" data-number="06481087">A dissolved company</button>
      <button type="button" data-number="16232855">Overdue accounts example</button>
    </div>
    <div class="recent" id="recent" aria-label="Recently checked on this device" hidden></div>
    <p id="message" role="status" aria-live="polite"></p>
    <div id="results" hidden><ul id="results-list"></ul></div>

    <div class="verdict" id="demo-result" aria-live="polite">
      <section class="summary" id="v-summary" aria-label="Summary">
        <div class="sum-head">
          <div><h3 id="v-name"></h3><div class="meta" id="v-meta"></div></div>
          <span class="badge" id="v-badge"></span>
        </div>
        <p class="headline" id="v-headline"></p>
        <dl class="sum-grid">
          <div><dt>Company status</dt><dd id="s-status"></dd></div>
          <div><dt>Concern level</dt><dd id="s-concern"></dd></div>
          <div><dt>Recommended action</dt><dd id="s-action"></dd></div>
          <div><dt>Data coverage</dt><dd><div class="meter" id="s-meter" role="img"></div><span id="s-coverage"></span></dd></div>
          <div class="wide"><dt>Data freshness</dt><dd id="s-fresh"></dd></div>
        </dl>
      </section>
      <section class="hist" id="v-history" aria-label="Your previous checks on this browser" hidden>
        <h4>Your history on this device</h4>
        <p id="hist-text"></p>
        <ul class="clean" id="hist-list"></ul>
        <p class="meta">Saved only in this browser (local storage). Nothing is sent to us. <button type="button" class="linkbtn" id="hist-clear">Clear history</button></p>
      </section>
      <h4>Flags</h4>
      <div id="v-flags"></div>
      <h4>Material changes, last 12 months</h4>
      <ol class="tl" id="v-timeline" aria-label="Timeline of material changes"></ol>
      <p class="meta" id="v-timeline-note"></p>
      <h4>Accounts information</h4>
      <ul class="clean" id="v-accounts"></ul>
      <p class="meta" id="v-accounts-note"></p>
      <details class="cov-details"><summary>What was and was not checked</summary>
      <div class="cols">
        <div><h4>Checked</h4><ul class="clean" id="v-checked"></ul></div>
        <div><h4>Not checked or not covered</h4><ul class="clean" id="v-notchecked"></ul></div>
      </div></details>
      <p class="links" id="v-links"></p>
      <div class="explain" id="explain" hidden>
        <h4>Explain this result</h4>
        <p class="sub" style="margin:0 0 10px">Deterministic explanations from this risk response only — not a chatbot.</p>
        <div class="explain-prompts" role="group" aria-label="Explain prompts">
          <button type="button" data-explain="why">Why this concern?</button>
          <button type="button" data-explain="evidence">Which evidence triggered this?</button>
          <button type="button" data-explain="changed">What changed?</button>
          <button type="button" data-explain="investigate">What should I investigate?</button>
        </div>
        <div id="explain-out" role="status" aria-live="polite"></div>
      </div>
    </div>
  </div>
</div></section>

<section id="features" aria-labelledby="features-heading" style="background:#fff;border-top:1px solid var(--line);border-bottom:1px solid var(--line)"><div class="wrap">
  <h2 id="features-heading">Features — usable in one click</h2>
  <p class="sub">Working UIs first. Documentation supports them; it does not replace them.</p>
  <div class="feature-grid">
    <a href="#try"><strong>Risk check</strong><span>One company → concern, action, flags</span></a>
    <a href="/tools/bulk-screen"><strong>Bulk screening</strong><span>CSV / Excel / paste → table + downloads</span></a>
    <a href="/tools/changes"><strong>Monitoring</strong><span>Poll material register changes</span></a>
    <a href="/tools/watchlist"><strong>Watchlists</strong><span>Named shortlist screen (max 20)</span></a>
    <a href="/tools/compare"><strong>Compare</strong><span>Side-by-side shortlist (2–20)</span></a>
    <a href="/tools/search"><strong>Search</strong><span>Name → number → risk check</span></a>
    <a href="/tools/report"><strong>Reports</strong><span>Readable assessment for one number</span></a>
    <a href="/tools/agents"><strong>Agent tools</strong><span>Copy tool definition + endpoints</span></a>
    <a href="/openapi.json"><strong>OpenAPI access</strong><span>Machine-readable API surface</span></a>
  </div>
</div></section>

<section style="background:#fff;border-top:1px solid var(--line);border-bottom:1px solid var(--line)"><div class="wrap">
  <h2>What it decides, and what it doesn't</h2>
  <p class="sub">Agents act on what an API says, so the boundaries are explicit.</p>
  <div class="grid2">
    <div class="card"><h3>It tells your agent</h3><ul class="clean yes">
      <li>Whether the company is trading, in an insolvency process (liquidation, administration...) or dissolved</li>
      <li>Insolvency cases, strike-off proposals and Gazette strike-off notices</li>
      <li>Overdue accounts and confirmation statements</li>
      <li>Recent material changes: director churn, registered office moves, name changes, new charges</li>
      <li>Which Companies House field or filing each finding came from</li>
      <li>Exactly what could not be checked, so missing data is never treated as a pass</li>
    </ul></div>
    <div class="card"><h3>It does not claim</h3><ul class="clean no">
      <li>A credit score, credit limit or solvency opinion</li>
      <li>Analysis of filed accounts figures (turnover, net assets)</li>
      <li>Director or ownership networks across other companies</li>
      <li>County Court Judgments, sanctions or adverse media</li>
      <li>Financial, legal or regulated advice</li>
      <li>Any affiliation with Companies House</li>
    </ul></div>
  </div>
</div></section>

<section id="api"><div class="wrap">
  <h2>Call it</h2>
  <p class="sub">No sign-up and no key. Prefer the API host. Name → search → risk when you do not already have a number.</p>
  <div class="grid2">
    <div>
      <pre># curl
curl -sS "https://api.ukcompanyintelligence.com/search?q=Tesco"
curl -sS "https://api.ukcompanyintelligence.com/v1/company/risk?number=00445790"

# JavaScript
const base = "https://api.ukcompanyintelligence.com";
const hits = await fetch(base + "/search?q=Tesco").then(r => r.json());
const risk = await fetch(base + "/v1/company/risk?number=" + hits.items[0].company_number)
  .then(r => r.json());

# Python
import urllib.parse, urllib.request, json
base = "https://api.ukcompanyintelligence.com"
def get(path):
    with urllib.request.urlopen(base + path) as r: return json.load(r)
hits = get("/search?q=" + urllib.parse.quote("Tesco"))
risk = get("/v1/company/risk?number=" + hits["items"][0]["company_number"])</pre>
      <p class="sub" style="margin-top:16px">Response (trimmed):</p>
      <pre>${esc(EXAMPLE_RESPONSE)}</pre>
    </div>
    <div>
      <div class="card">
        <h3 style="margin-top:0">Product endpoints</h3>
        <table>
          <tr><th>Endpoint</th><th>Use it for</th></tr>
          <tr><td><code>/v1/company/risk</code></td><td><strong>Primary.</strong> Concern, action, evidence-linked flags, coverage</td></tr>
          <tr><td><code>/v1/company/changes</code></td><td><strong>Monitoring.</strong> Ranked material changes since a date (poll; no webhooks)</td></tr>
          <tr><td><code>/search</code></td><td>Resolve a name to a company number before risk/changes</td></tr>
        </table>
        <h3>Legacy / evidence (compatibility)</h3>
        <table>
          <tr><th>Endpoint</th><th>Note</th></tr>
          <tr><td><code>/v1/company/risk/bulk</code></td><td><strong>Product bulk (max 10)</strong> full evidence + CSV/XLSX</td></tr>
          <tr><td><code>/bulk</code>, <code>/compare</code>, <code>/watchlist</code></td><td>Legacy light triage (max 20) — prefer v1 bulk for agents</td></tr>
          <tr><td><code>/health</code>, <code>/decision</code>, <code>/report</code></td><td>Same <code>assess()</code> brain; kept for existing callers</td></tr>
          <tr><td><code>/summary</code>, <code>/filings</code>, <code>/officers</code>, <code>/psc</code></td><td>Closer to a Companies House proxy — use only when you need raw slices</td></tr>
        </table>
        <p class="links" style="margin-top:14px"><a href="/openapi.json">OpenAPI 3.1</a><a href="/llms.txt">llms.txt</a><a href="/sitemap.xml">Sitemap</a><a href="/guides/free-uk-company-api">Free API guide</a></p>
      </div>
      <h3>Give it to your agent as a tool</h3>
      <pre>${esc(TOOL_DEF)}</pre>
    </div>
  </div>
</div></section>

<section id="use-cases" style="border-top:1px solid var(--line)"><div class="wrap">
  <h2>Start with a workflow</h2>
  <p class="sub">Nine high-intent entry points — each links back to the live demo and OpenAPI. Full set is on the sitemap.</p>
  <div class="grid3">
    <div class="card"><h3 style="margin-top:0"><a href="/use-cases/agent-tools">Agent tools</a></h3><p class="sub" style="margin:0">Wire risk + changes into an agent loop.</p></div>
    <div class="card"><h3 style="margin-top:0"><a href="/use-cases/supplier-vetting">Supplier vetting</a></h3><p class="sub" style="margin:0">Gate a new UK supplier before onboarding.</p></div>
    <div class="card"><h3 style="margin-top:0"><a href="/use-cases/uk-due-diligence-api">Due diligence layer</a></h3><p class="sub" style="margin:0">Register DD gate with honest coverage limits.</p></div>
    <div class="card"><h3 style="margin-top:0"><a href="/tools/changes">Monitoring</a></h3><p class="sub" style="margin:0">Poll material changes after you accept a counterparty.</p></div>
    <div class="card"><h3 style="margin-top:0"><a href="/guides/ai-agent-uk-company-check">AI agent company check</a></h3><p class="sub" style="margin:0">OpenAPI + llms.txt wiring for agent gates.</p></div>
    <div class="card"><h3 style="margin-top:0"><a href="/guides/uk-company-administration-check">Administration check</a></h3><p class="sub" style="margin:0">Catch administration before the agent commits.</p></div>
    <div class="card"><h3 style="margin-top:0"><a href="/guides/uk-company-dissolved-check">Dissolved company check</a></h3><p class="sub" style="margin:0">Catch dissolved / not-trading before onboarding.</p></div>
    <div class="card"><h3 style="margin-top:0"><a href="/compare/companies-house-mcp-vs-risk-api">MCP vs risk API</a></h3><p class="sub" style="margin:0">When MCP register tools are enough — and when they are not.</p></div>
    <div class="card"><h3 style="margin-top:0"><a href="/compare/companies-house-webhook-alternative">Webhook alternative</a></h3><p class="sub" style="margin:0">Poll ranked changes when you cannot wait on webhooks.</p></div>
  </div>
  <p class="links" style="margin-top:18px"><a href="/sitemap.xml">All pages</a><a href="/guides/free-uk-company-api">Free UK company API</a><a href="/tools/watchlist">Watchlist tool</a><a href="/tools/compare">Compare tool</a><a href="/guides/uk-company-red-flags-api">Red flags</a><a href="/guides/uk-company-insolvency-check">Insolvency</a><a href="/compare/experian-alternative">Experian alt</a><a href="/tools/bulk-screen">Bulk screening</a><a href="#try">Try the demo</a></p>
</div></section>

<section id="verdict" style="background:#fff;border-top:1px solid var(--line)"><div class="wrap">
  <h2>How the verdict works</h2>
  <p class="sub">Every endpoint uses one assessment function, so <code>/compare</code>, <code>/bulk</code>, <code>/health</code>, <code>/decision</code>, <code>/report</code> and <code>/v1/company/risk</code> never disagree.</p>
  <div class="table-scroll">
  <table>
    <tr><th>Concern</th><th>When</th><th>Action</th></tr>
    <tr><td><span class="badge c-low">low</span></td><td>Active company, no medium-or-worse findings in the data examined</td><td><code>standard_checks</code></td></tr>
    <tr><td><span class="badge c-elevated">elevated</span></td><td>Medium findings, e.g. confirmation statement overdue, director churn, recent name change</td><td><code>review</code></td></tr>
    <tr><td><span class="badge c-high">high</span></td><td>High findings, e.g. accounts overdue, insolvency history, voluntary strike-off application</td><td><code>escalate</code></td></tr>
    <tr><td><span class="badge c-severe">severe</span></td><td>In liquidation, administration or receivership, a strike-off proposal, or a compulsory strike-off notice</td><td><code>escalate</code></td></tr>
    <tr><td><span class="badge c-not_trading">not_trading</span></td><td>Dissolved or closed: not scored, because filing rules no longer apply</td><td><code>escalate</code></td></tr>
  </table>
  </div>
  <p class="note" style="margin-top:18px">A company that is not active on the register is never rated low concern or given standard checks. The legacy <code>compliance</code> block is kept only for backward compatibility; use <code>summary</code> and <code>verdict</code>.</p>
  <p class="links" style="margin-top:18px"><a href="#try">Try the live demo</a><a href="/openapi.json">OpenAPI</a><a href="/guides/free-uk-company-api">Free API guide</a></p>
</div></section>

<section id="trust" style="border-top:1px solid var(--line)"><div class="wrap">
  <h2>Trust, data and limits</h2>
  <p class="sub">Clear scope beats marketing claims. Review <a href="/privacy">Privacy</a> and <a href="/terms">Terms</a> for the free beta.</p>
  <div class="grid2">
    <div class="card">
      <h3 style="margin-top:0">Methodology &amp; refresh</h3>
      <ul class="clean">
        <li>One <code>assess()</code> brain for every verdict route</li>
        <li>Live Companies House lookups per request (plus short Worker cache)</li>
        <li>Monitoring is <strong>poll</strong> <code>/v1/company/changes</code> — no webhooks in beta (<a href="/guides/uk-company-filing-changes-api">filing changes guide</a>)</li>
        <li>Bulk full-evidence cap: 10 · legacy light triage: 20</li>
      </ul>
    </div>
    <div class="card">
      <h3 style="margin-top:0">Licensing &amp; commercial</h3>
      <ul class="clean">
        <li>Companies House public data under OGL v3.0</li>
        <li>Not a credit score; not financial advice; not affiliated with Companies House</li>
        <li>Free during beta — payments / x402 / accounts are <strong>not</strong> enabled</li>
        <li>Abuse rate limits are enforced per Worker isolate on API routes (<code>X-UKCI-Client-RateLimit: enforced</code>); billing quotas remain off</li>
      </ul>
    </div>
  </div>
  <div class="card" style="margin-top:14px">
    <h3 style="margin-top:0">Support, corrections &amp; contact</h3>
    <p class="sub" style="margin:0">Verdicts are derived from public Companies House fields at request time.</p>
    <ul class="clean">
      <li><strong>Challenge process:</strong> if a Companies House record is wrong, correct it with Companies House. If our API mishandles a public field, open a GitHub issue with the company number, expected vs actual output, and a link to the register page.</li>
      <li><strong>Contact:</strong> <a href="https://github.com/OliverAlford/uk-company-intelligence-api/issues">GitHub Issues</a> (primary support channel for this free beta).</li>
      <li>See <a href="/privacy">Privacy</a> and <a href="/terms">Terms</a>.</li>
    </ul>
  </div>
</div></section>
</main>

<footer><div class="wrap">
  <p>Contains public sector information from Companies House licensed under the <a href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/">Open Government Licence v3.0</a>. Not affiliated with Companies House. Register and filing-compliance signals only; not a credit assessment and not financial advice.</p>
  <p>All endpoints are free during beta. No payment protocol is implemented yet.</p>
  <p class="links"><a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Service</a><a href="#trust">Trust &amp; limits</a><a href="https://github.com/OliverAlford/uk-company-intelligence-api/issues">GitHub Issues</a></p>
</div></footer>
<script src="/app.js" defer></script>
</body>
</html>`;
