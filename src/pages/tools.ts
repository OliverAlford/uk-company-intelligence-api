// Product tool UIs (noindex) — usable surfaces, not SEO docs.
// Wired from the homepage Features strip; excluded from sitemap.
import { DIST_CSS, DIST_FN } from "./dist";

function shell(opts: {
  title: string;
  description: string;
  path: string;
  body: string;
  script?: string;
}): string {
  const scriptTag = opts.script ? `<script src="${opts.script}" defer></script>` : "";
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${opts.title}</title>
<meta name="description" content="${opts.description}">
<link rel="canonical" href="https://ukcompanyintelligence.com${opts.path}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>
:root{--ink:#0f1b2d;--muted:#55657a;--line:#dde4ee;--bg:#f6f8fb;--card:#fff;--brand:#1d4ed8;--brand2:#0b2a6b;--crit:#b91c1c;--ok:#15803d}
*{box-sizing:border-box}body{margin:0;font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--ink);background:var(--bg);line-height:1.5}
a{color:var(--brand)}.wrap{max-width:960px;margin:0 auto;padding:0 20px}
header{background:#fff;border-bottom:1px solid var(--line)}header .wrap{display:flex;align-items:center;justify-content:space-between;height:56px;gap:12px;flex-wrap:wrap}
.logo{font-weight:800;text-decoration:none;color:var(--ink)}.logo span{color:var(--brand)}
nav.tools a{margin-left:12px;font-size:14px;color:var(--muted);text-decoration:none}nav.tools a:hover{color:var(--ink)}
main{padding:32px 0 56px}h1{font-size:28px;letter-spacing:-.02em;margin:0 0 8px}p.lead{color:var(--muted);margin:0 0 20px;max-width:680px}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:18px;margin-bottom:16px}
label{display:block;font-weight:600;margin:0 0 8px}input,textarea,select{width:100%;font:inherit;padding:12px;border:1px solid var(--line);border-radius:10px}
textarea{min-height:120px;resize:vertical}
.row{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px;align-items:center}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px}@media(max-width:720px){.grid2{grid-template-columns:1fr}}
.drop{border:2px dashed var(--line);border-radius:12px;padding:18px;text-align:center;background:#fbfdff}
button,.btn{appearance:none;border:0;background:var(--brand);color:#fff;font:inherit;font-weight:600;padding:11px 16px;border-radius:10px;cursor:pointer;text-decoration:none;display:inline-block}
button.secondary,.btn.secondary{background:#fff;color:var(--brand2);border:1px solid var(--line)}
button:disabled{opacity:.55;cursor:not-allowed}
.note{font-size:14px;color:var(--muted);margin-top:10px}
table{width:100%;border-collapse:collapse;font-size:14px}th,td{text-align:left;padding:10px 8px;border-bottom:1px solid var(--line);vertical-align:top}
th{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:var(--muted)}
.pill{display:inline-block;padding:2px 8px;border-radius:999px;font-size:12px;font-weight:700}
.severe,.high{background:#fef2f2;color:var(--crit)}.elevated{background:#fff7ed;color:#c2410c}.low{background:#f0fdf4;color:var(--ok)}
.not_trading,.not_assessed{background:#f1f5f9;color:#475569}
#error{display:none;background:#fef2f2;color:var(--crit);border:1px solid #fecaca;border-radius:10px;padding:12px;margin-bottom:14px}
#results{display:none}.muted{color:var(--muted);font-size:13px}
.feature-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}@media(max-width:820px){.feature-grid{grid-template-columns:1fr}}
.feature-grid a{display:block;background:#fff;border:1px solid var(--line);border-radius:12px;padding:16px;text-decoration:none;color:inherit}
.feature-grid a:hover{border-color:var(--brand)}
.feature-grid strong{display:block;color:var(--brand2);margin-bottom:4px}
footer{padding:24px 0 40px;color:var(--muted);font-size:13px;border-top:1px solid var(--line)}
pre{background:#0f172a;color:#e2e8f0;border-radius:10px;padding:14px;overflow:auto;font-size:13px}

@media(max-width:700px){
header .wrap{height:auto;padding-top:10px;padding-bottom:0;flex-direction:column;align-items:flex-start;gap:0}
.logo{white-space:nowrap}
nav.tools{display:flex;width:100%;overflow-x:auto;white-space:nowrap}
nav.tools a{margin:0 18px 0 0;padding:0;min-height:44px;display:inline-flex;align-items:center;font-size:15px}
.wrap{padding:0 16px}main{padding:20px 0 40px}h1{font-size:24px}
button,.btn{min-height:44px;padding:12px 16px}.row>button,.row>.btn{flex:1 1 auto;text-align:center}
.note,.muted{font-size:14px}th,td{font-size:14px}
}
${DIST_CSS}
[hidden]{display:none!important}
.steps{list-style:none;margin:0 0 18px;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:12px;counter-reset:s}.steps li{background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px 14px;counter-increment:s}.steps li::before{content:counter(s);display:inline-flex;width:24px;height:24px;border-radius:50%;background:var(--brand);color:#fff;font-size:13px;font-weight:700;align-items:center;justify-content:center;margin-bottom:6px}.steps strong{display:block}.steps span{font-size:14px;color:var(--muted)}@media(max-width:700px){.steps{grid-template-columns:1fr}#results.chg th:nth-child(3),#results.chg td:nth-child(3),#results.chg th:nth-child(7),#results.chg td:nth-child(7){display:none}}
</style>
</head>
<body>
<header><div class="wrap">
  <a class="logo" href="/">UK Company <span>Intelligence</span></a>
  <nav class="tools" aria-label="Tools">
    <a href="/#features">Features</a>
    <a href="/tools">All tools</a>
    <a href="/#try">Risk check</a>
    <a href="/tools/bulk-screen">Bulk</a>
    <a href="/openapi.json">OpenAPI</a>
  </nav>
</div></header>
<main class="wrap">
${opts.body}
</main>
<footer class="wrap">
  Register/filing signals from Companies House (OGL v3.0). Not a credit score. Not affiliated with Companies House. Free during beta.
</footer>
${scriptTag}
</body>
</html>`;
}

export const TOOLS_HUB_HTML = shell({
  title: "Product tools | UK Company Intelligence",
  description: "Use risk check, bulk screening, changes, compare, watchlist and OpenAPI without reading docs first.",
  path: "/tools",
  body: `
  <h1>Product tools</h1>
  <p class="lead">Each card opens a working UI. Docs stay available as support, not as the product.</p>
  <div class="feature-grid">
    <a href="/#try"><strong>Risk check</strong><span class="muted">One company → concern, action, flags</span></a>
    <a href="/tools/bulk-screen"><strong>Bulk screening</strong><span class="muted">CSV / Excel / paste → table + downloads</span></a>
    <a href="/tools/changes"><strong>Monitoring</strong><span class="muted">Poll material register changes</span></a>
    <a href="/tools/watchlist"><strong>Watchlist</strong><span class="muted">Named shortlist screen (max 20)</span></a>
    <a href="/tools/compare"><strong>Compare</strong><span class="muted">Side-by-side shortlist (2–20)</span></a>
    <a href="/tools/search"><strong>Search</strong><span class="muted">Name → number → risk check</span></a>
    <a href="/tools/report"><strong>Report</strong><span class="muted">Readable assessment + HTML page</span></a>
    <a href="/tools/agents"><strong>Agent tools</strong><span class="muted">Search → risk → changes examples</span></a>
    <a href="/openapi.json"><strong>OpenAPI</strong><span class="muted">Machine-readable API surface</span></a>
  </div>`,
});

export const CHANGES_TOOL_HTML = shell({
  title: "Changes monitoring | UK Company Intelligence",
  description: "Poll material Companies House register/filing changes for a company number.",
  path: "/tools/changes",
  script: "/tools/changes.js",
  body: `
  <h1>Changes monitoring</h1>
  <p class="lead">See what has changed on the Companies House register for one company: status changes, insolvency filings, director and registered-office changes, new charges and overdue filings. Each change is ranked by severity with a recommended follow-up. Poll it to monitor a counterparty. No accounts and no webhooks in beta.</p>
  <ol class="steps" aria-label="How it works">
    <li><strong>Choose a company</strong><span>Enter its 8-character number, or pick an example or a company you checked recently on this device.</span></li>
    <li><strong>Choose a period</strong><span>Last 30 days, 90 days, 12 months or 2 years.</span></li>
    <li><strong>Read the changes</strong><span>Newest first, with why each one matters and what to do next.</span></li>
  </ol>
  <div id="error" role="alert"></div>
  <section class="card">
    <div class="grid2">
      <div><label for="number">Company number</label><input id="number" placeholder="e.g. 00445790" maxlength="16" autocomplete="off"></div>
      <div><label for="since">Since (YYYY-MM-DD, optional)</label><input id="since" placeholder="Default: last 90 days"></div>
    </div>
    <div class="row" role="group" aria-label="Period presets">
      <span class="muted">Period:</span>
      <button type="button" class="secondary preset" data-days="30">30 days</button>
      <button type="button" class="secondary preset" data-days="90">90 days</button>
      <button type="button" class="secondary preset" data-days="365">12 months</button>
      <button type="button" class="secondary preset" data-days="730">2 years</button>
    </div>
    <div class="row" role="group" aria-label="Examples">
      <span class="muted">Try:</span>
      <button type="button" class="secondary example" data-number="00445790">Tesco PLC</button>
      <button type="button" class="secondary example" data-number="13508008">Global Airlines (in liquidation)</button>
    </div>
    <div class="row" id="recent" hidden aria-label="Recently checked on this device"><span class="muted">Recent on this device:</span></div>
    <div class="row">
      <button type="button" id="run">Load changes</button>
      <a class="btn secondary" href="/#try">Risk check</a>
      <a class="btn secondary" href="/tools/watchlist">Watchlist</a>
    </div>
    <p class="note">Keep the period within 730 days. For efficient polling, send <code>If-None-Match</code> with <code>digest_etag</code> and you get a 304 when nothing changed.</p>
  </section>
  <section class="card" id="empty" aria-label="Example output">
    <h2 style="margin:0 0 6px;font-size:18px">What you will see</h2>
    <p class="note" style="margin-top:0">Illustrative layout only, not a real company. Choose a company above to load live results.</p>
    <div style="overflow-x:auto"><table><thead><tr><th>When</th><th>Severity</th><th>Change</th><th>Follow-up</th><th>Why material</th></tr></thead><tbody>
      <tr><td>2026-11-02</td><td><span class="pill severe">critical</span></td><td>Insolvency filing</td><td>escalate</td><td>Insolvency steps can invalidate a counterparty commitment.</td></tr>
      <tr><td>2026-09-14</td><td><span class="pill elevated">medium</span></td><td>Director resignation</td><td>review</td><td>Director churn can signal a governance change worth reviewing.</td></tr>
      <tr><td>2026-06-30</td><td><span class="pill low">info</span></td><td>New charge registered</td><td>monitor</td><td>A lender now holds security over company assets.</td></tr>
    </tbody></table></div>
  </section>
  <section class="card chg" id="results"><h2 style="margin:0 0 10px;font-size:18px">Results <span id="summary" class="muted"></span></h2>
    <p id="plain" style="margin:0 0 8px;font-weight:600"></p>
    <p id="bysev" class="muted"></p>
    <div style="overflow-x:auto"><table><thead><tr><th>When</th><th>Severity</th><th>Category</th><th>Change</th><th>Follow-up</th><th>Why material</th><th>Evidence</th></tr></thead><tbody id="tbody"></tbody></table></div>
  </section>`,
});

export const CHANGES_TOOL_JS = `(() => {
  const err = document.getElementById("error");
  const run = document.getElementById("run");
  const results = document.getElementById("results");
  const tbody = document.getElementById("tbody");
  const summary = document.getElementById("summary");
  const bysev = document.getElementById("bysev");
  const numberEl = document.getElementById("number");
  const emptyEl = document.getElementById("empty");
  const plain = document.getElementById("plain");
  results.style.display = "none";
  function showError(m){err.textContent=m;err.style.display="block"}
  function clear(){err.style.display="none";err.textContent=""}
  async function load() {
    clear(); run.disabled = true;
    try {
      const n = numberEl.value.trim().toUpperCase();
      const since = document.getElementById("since").value.trim();
      if (!/^[A-Z0-9]{8}$/.test(n) && !/^\\d{1,7}$/.test(n)) { showError("Enter an 8-character company number."); return; }
      let url = "/v1/company/changes?number=" + encodeURIComponent(n);
      if (since) url += "&since=" + encodeURIComponent(since);
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      const body = await res.json();
      if (!res.ok) { showError(body.error || ("Failed (" + res.status + ")")); return; }
      tbody.replaceChildren();
      (body.changes || []).forEach(function(c){
        const tr = document.createElement("tr");
        var ev0 = (c.evidence && c.evidence[0]) || {};
        var ev = ev0.source ? (ev0.source + (ev0.field ? "." + ev0.field : "")) : (ev0.description || "");
        [c.observed_on || c.date || "", c.severity || "", c.category || "", c.title || c.code || "", c.recommended_follow_up || "", c.why_material || "", ev || "—"].forEach(function(t){
          const td = document.createElement("td"); td.textContent = t || "—"; tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
      var s = body.summary || {};
      summary.textContent = "(" + (s.total || 0) + " changes)" + (body.digest_etag ? " · etag " + body.digest_etag : "");
      var bs = s.by_severity || {};
      var bf = s.by_follow_up || {};
      bysev.textContent = "By severity — critical: " + (bs.critical||0) + ", high: " + (bs.high||0) + ", medium: " + (bs.medium||0) + ", info: " + (bs.info||0) +
        " · Follow-up — escalate: " + (bf.escalate||0) + ", review: " + (bf.review||0) + ", monitor: " + (bf.monitor||0);
      var win = body.window || {};
      var total = s.total || 0;
      plain.textContent = total
        ? total + " material change" + (total === 1 ? "" : "s") + " found since " + (win.from || since || "the default start date") + ", newest first."
        : "No material changes found since " + (win.from || since || "the default start date") + " in the filings examined (most recent 100). This is not proof that nothing changed.";
      emptyEl.style.display = "none";
      results.style.display = "block";
      results.scrollIntoView({ block: "nearest" });
    } catch (e) { showError("Network error — try again."); }
    finally { run.disabled = false; }
  }
  run.addEventListener("click", load);
  Array.prototype.forEach.call(document.querySelectorAll(".example"), function(b){
    b.addEventListener("click", function(){ numberEl.value = b.getAttribute("data-number"); load(); });
  });
  Array.prototype.forEach.call(document.querySelectorAll(".preset"), function(b){
    b.addEventListener("click", function(){
      var d = new Date(Date.now() - Number(b.getAttribute("data-days")) * 86400000);
      document.getElementById("since").value = d.toISOString().slice(0, 10);
      if (numberEl.value.trim()) load();
    });
  });
  try {
    var hist = JSON.parse(localStorage.getItem("ukci_history_v1") || "{}");
    var keys = Object.keys(hist).sort(function(a, b){ return (hist[b].u || 0) - (hist[a].u || 0); }).slice(0, 5);
    var box = document.getElementById("recent");
    if (keys.length) {
      keys.forEach(function(k){
        var b = document.createElement("button"); b.type = "button"; b.className = "secondary"; b.textContent = hist[k].name || k;
        b.addEventListener("click", function(){ numberEl.value = k; load(); });
        box.appendChild(b);
      });
      box.hidden = false;
    }
  } catch (e) {}
  try {
    var pref = sessionStorage.getItem("ukci_changes_number");
    if (pref) { numberEl.value = pref; sessionStorage.removeItem("ukci_changes_number"); }
  } catch (e) {}
  var qn = new URLSearchParams(location.search).get("number");
  if (qn) { numberEl.value = qn; load(); }
  else if (numberEl.value) { load(); }
})();`

export const COMPARE_TOOL_HTML = shell({
  title: "Compare companies | UK Company Intelligence",
  description: "Compare 2–20 UK company numbers with the shared assess() verdicts.",
  path: "/tools/compare",
  script: "/tools/compare.js",
  body: `
  <h1>Compare companies</h1>
  <p class="lead">Paste 2–20 company numbers. Uses <code>GET /compare</code> — same scoring brain as risk.</p>
  <div id="error" role="alert"></div>
  <section class="card">
    <label for="numbers">Company numbers (comma or newline)</label>
    <textarea id="numbers" placeholder="00445790&#10;13508008&#10;03977902"></textarea>
    <div class="row"><button type="button" id="run">Compare</button><a class="btn secondary" href="/tools/bulk-screen">Prefer full-evidence bulk</a></div>
    <p class="note">For evidence-linked flags + CSV/XLSX, use Bulk screening (max 10).</p>
  </section>
  <section class="card" id="results" style="display:none"><div class="dist" id="dist" hidden></div><div style="overflow-x:auto"><table><thead><tr><th>Company</th><th>Concern</th><th>Recommended action</th><th>Flags</th></tr></thead><tbody id="tbody"></tbody></table></div></section>`,
});

export const COMPARE_TOOL_JS = `(() => {
  ${DIST_FN}
  const err=document.getElementById("error"), run=document.getElementById("run"), results=document.getElementById("results"), tbody=document.getElementById("tbody");
  function showError(m){err.textContent=m;err.style.display="block"}
  run.addEventListener("click", async () => {
    err.style.display="none"; run.disabled=true;
    try {
      const raw = document.getElementById("numbers").value.split(/[\\n,;]+/).map(s=>s.trim()).filter(Boolean).join(",");
      const res = await fetch("/compare?numbers="+encodeURIComponent(raw), {headers:{Accept:"application/json"}});
      const body = await res.json();
      if (!res.ok) { showError(body.error||("Failed ("+res.status+")")); return; }
      tbody.replaceChildren();
      const counts={};
      (body.companies||[]).forEach(function(c){
        const tr=document.createElement("tr");
        const ck=c.concern||"not_assessed"; counts[ck]=(counts[ck]||0)+1; tr.setAttribute("data-concern",ck);
        const cells=[c.company_name+" ("+c.company_number+")", String(c.concern||"").replace(/_/g," "), String(c.action||"").replace(/_/g," "), (c.flags||[]).slice(0,6).join(", ")];
        cells.forEach(function(t){const td=document.createElement("td"); td.textContent=t||"—"; tr.appendChild(td)});
        tbody.appendChild(tr);
      });
      renderDist(document.getElementById("dist"),counts,tbody);
      results.style.display="block";
    } catch(e){ showError("Network error — try again."); }
    finally { run.disabled=false; }
  });
})();`;

export const WATCHLIST_TOOL_HTML = shell({
  title: "Watchlist screen | UK Company Intelligence",
  description: "Name a shortlist and screen up to 20 company numbers.",
  path: "/tools/watchlist",
  script: "/tools/watchlist.js",
  body: `
  <h1>Watchlist screen</h1>
  <p class="lead"><strong>Light triage</strong> (profile + insolvency) for up to <strong>20</strong> numbers — nothing stored server-side. For full-evidence gates use <a href="/tools/bulk-screen">Bulk screening</a> (max 10). Poll <a href="/tools/changes">Changes</a> to see what moved.</p>
  <div id="error" role="alert"></div>
  <section class="card">
    <label for="name">Watchlist name</label>
    <input id="name" value="Default Watchlist">
    <label for="numbers" style="margin-top:12px">Company numbers</label>
    <textarea id="numbers" placeholder="00445790&#10;13508008"></textarea>
    <div class="row"><button type="button" id="run">Screen watchlist</button><a class="btn secondary" id="csv" href="#" hidden>Download CSV</a><a class="btn secondary" href="/tools/bulk-screen">Full-evidence bulk</a></div>
    <p class="note">CSV includes concern, flags, and a suggested action. Rows link to Changes for “what moved”.</p>
  </section>
  <p id="insights" class="note" style="display:none"></p>
  <section class="card" id="results" style="display:none"><div class="dist" id="dist" hidden></div><div style="overflow-x:auto"><table><thead><tr><th>Company</th><th>Concern</th><th>Recommended action</th><th>Flags</th><th>Monitor</th></tr></thead><tbody id="tbody"></tbody></table></div></section>`,
});

export const WATCHLIST_TOOL_JS = `(() => {
  ${DIST_FN}
  const err=document.getElementById("error"), run=document.getElementById("run"), results=document.getElementById("results"), tbody=document.getElementById("tbody"), csv=document.getElementById("csv"), insights=document.getElementById("insights");
  function showError(m){err.textContent=m;err.style.display="block"}
  function suggested(c){
    if (c.risk === "High" || c.concern === "severe" || c.risk === "Not assessed") return "escalate";
    if (c.risk === "Medium" || c.concern === "elevated" || c.concern === "high") return "review";
    return "monitor";
  }
  run.addEventListener("click", async () => {
    err.style.display="none"; run.disabled=true;
    try {
      const name = document.getElementById("name").value.trim() || "Default Watchlist";
      const nums = document.getElementById("numbers").value.split(/[\\n,;]+/).map(s=>s.trim()).filter(Boolean).join(",");
      const res = await fetch("/watchlist?name="+encodeURIComponent(name)+"&numbers="+encodeURIComponent(nums), {headers:{Accept:"application/json"}});
      const body = await res.json();
      if (!res.ok) { showError(body.error||("Failed ("+res.status+")")); return; }
      tbody.replaceChildren();
      const counts={};
      (body.companies||[]).forEach(function(c){
        const tr=document.createElement("tr");
        const ck=c.concern||"not_assessed"; counts[ck]=(counts[ck]||0)+1; tr.setAttribute("data-concern",ck);
        const flags=(c.flags||[]).slice(0,6).join(", ");
        const act=suggested(c);
        const mon=document.createElement("a");
        mon.href="/tools/changes";
        mon.textContent="Changes";
        mon.addEventListener("click", function(e){
          // Prefill via query for operators who open in same tab after we set hash number.
          try { sessionStorage.setItem("ukci_changes_number", c.company_number); } catch (err) {}
        });
        [c.company_name+" ("+c.company_number+")", String(c.concern||"").replace(/_/g," "), String(c.action||act).replace(/_/g," "), flags || "—"].forEach(function(t){
          const td=document.createElement("td"); td.textContent=t||"—"; tr.appendChild(td);
        });
        const tdMon=document.createElement("td"); tdMon.appendChild(mon); tr.appendChild(tdMon);
        tbody.appendChild(tr);
      });
      renderDist(document.getElementById("dist"),counts,tbody);
      if ((body.portfolio_insights||[]).length) {
        insights.style.display="block";
        insights.textContent = (body.assessment_note ? body.assessment_note + " · " : "") + body.portfolio_insights.join(" · ");
      } else if (body.assessment_note) {
        insights.style.display="block";
        insights.textContent = body.assessment_note;
      } else {
        insights.style.display="none";
      }
      csv.hidden=false; csv.href="/watchlist-csv?numbers="+encodeURIComponent(nums);
      results.style.display="block";
    } catch(e){ showError("Network error — try again."); }
    finally { run.disabled=false; }
  });
})();`;

export const SEARCH_TOOL_HTML = shell({
  title: "Company search | UK Company Intelligence",
  description: "Resolve a UK company name to a number, then run the risk verdict.",
  path: "/tools/search",
  script: "/tools/search.js",
  body: `
  <h1>Company search</h1>
  <p class="lead">Name → number → risk. Uses <code>GET /search</code> then <code>GET /v1/company/risk</code>. Same path agents take via MCP <code>uk_company_search</code>.</p>
  <div id="error" role="alert"></div>
  <section class="card">
    <label for="q">Company name</label>
    <input id="q" placeholder="Tesco" value="Tesco">
    <div class="row"><button type="button" id="run">Search</button><a class="btn secondary" href="/#try">Risk demo</a></div>
    <p class="note">Pick a result to load the counterparty verdict (concern, action, evidence).</p>
  </section>
  <section class="card" id="hits" style="display:none"><h2 style="margin:0 0 10px;font-size:18px">Matches</h2>
    <div style="overflow-x:auto"><table><thead><tr><th>Company</th><th>Number</th><th>Status</th><th></th></tr></thead><tbody id="tbody"></tbody></table></div>
  </section>
  <section class="card" id="verdict" style="display:none">
    <h2 style="margin:0 0 10px;font-size:18px">Risk verdict <span id="vmeta" class="muted"></span></h2>
    <p><strong>Concern:</strong> <span id="vconcern"></span> · <strong>Action:</strong> <span id="vaction"></span></p>
    <p id="vflags" class="muted"></p>
    <div class="row"><a class="btn secondary" id="vpage" href="#" target="_blank" rel="noopener">Open HTML report</a><a class="btn secondary" id="vjson" href="#" target="_blank" rel="noopener">Raw risk JSON</a><a class="btn secondary" id="vchg" href="/tools/changes">Monitor changes</a></div>
  </section>`,
});

export const SEARCH_TOOL_JS = `(() => {
  const err=document.getElementById("error"), run=document.getElementById("run"), hits=document.getElementById("hits"), tbody=document.getElementById("tbody");
  const verdict=document.getElementById("verdict");
  function showError(m){err.textContent=m;err.style.display="block"}
  function clear(){err.style.display="none";err.textContent=""}
  async function loadRisk(number){
    clear();
    const res=await fetch("/v1/company/risk?number="+encodeURIComponent(number),{headers:{Accept:"application/json"}});
    const body=await res.json();
    if(!res.ok){showError(body.error||("Risk failed ("+res.status+")"));return;}
    const c=body.company||{};
    document.getElementById("vmeta").textContent="— "+(c.company_name||"")+" ("+(c.company_number||number)+")";
    document.getElementById("vconcern").textContent=(body.verdict&&body.verdict.concern)||"—";
    document.getElementById("vaction").textContent=(body.verdict&&body.verdict.action)||"—";
    const flags=(body.flags||[]).slice(0,6).map(function(f){return f.title||f.code;}).join("; ");
    document.getElementById("vflags").textContent=flags?("Flags: "+flags):"No adverse flags in examined data.";
    document.getElementById("vpage").href="/company/"+encodeURIComponent(c.company_number||number);
    document.getElementById("vjson").href="/v1/company/risk?number="+encodeURIComponent(c.company_number||number);
    document.getElementById("vchg").href="/tools/changes";
    verdict.style.display="block";
  }
  run.addEventListener("click", async () => {
    clear(); run.disabled=true; verdict.style.display="none";
    try {
      const q=document.getElementById("q").value.trim();
      if(q.length<2){showError("Enter at least 2 characters.");return;}
      const res=await fetch("/search?q="+encodeURIComponent(q),{headers:{Accept:"application/json"}});
      const body=await res.json();
      if(!res.ok){showError(body.error||("Search failed ("+res.status+")"));return;}
      tbody.replaceChildren();
      (body.items||[]).slice(0,15).forEach(function(item){
        const tr=document.createElement("tr");
        const tdName=document.createElement("td"); tdName.textContent=item.company_name||"—"; tr.appendChild(tdName);
        const tdNum=document.createElement("td"); const code=document.createElement("code"); code.textContent=item.company_number||""; tdNum.appendChild(code); tr.appendChild(tdNum);
        const tdSt=document.createElement("td"); tdSt.textContent=item.company_status||"—"; tr.appendChild(tdSt);
        const tdAct=document.createElement("td"); const btn=document.createElement("button"); btn.type="button"; btn.textContent="Risk check"; btn.className="secondary";
        btn.addEventListener("click", function(){ loadRisk(item.company_number); });
        tdAct.appendChild(btn); tr.appendChild(tdAct);
        tbody.appendChild(tr);
      });
      hits.style.display="block";
      if(!(body.items||[]).length) showError("No matches. Try a fuller company name.");
    } catch(e){ showError("Network error — try again."); }
    finally { run.disabled=false; }
  });
})();`;

export const REPORT_TOOL_HTML = shell({
  title: "Company report | UK Company Intelligence",
  description: "Readable assessment report for one UK company number.",
  path: "/tools/report",
  script: "/tools/report.js",
  body: `
  <h1>Company report</h1>
  <p class="lead">Loads the same <code>assess()</code> brain as risk — summary first, then open the HTML company page.</p>
  <div id="error" role="alert"></div>
  <section class="card">
    <label for="number">Company number</label>
    <input id="number" placeholder="13508008" value="13508008">
    <div class="row"><button type="button" id="run">Load report</button><a class="btn secondary" id="html" href="/company/13508008" target="_blank" rel="noopener">Open HTML page</a><a class="btn secondary" href="/#try">Risk check UI</a></div>
  </section>
  <section class="card" id="results" style="display:none">
    <h2 style="margin:0 0 10px;font-size:18px">Summary</h2>
    <p><strong>Company:</strong> <span id="cname"></span></p>
    <p><strong>Concern:</strong> <span id="cconcern"></span> · <strong>Action:</strong> <span id="caction"></span> · <strong>Risk:</strong> <span id="crisk"></span></p>
    <p id="cflags" class="muted"></p>
    <div class="row"><a class="btn" id="chtml" href="#" target="_blank" rel="noopener">Open HTML report</a><a class="btn secondary" id="criskjson" href="#" target="_blank" rel="noopener">Raw risk JSON</a></div>
    <details style="margin-top:14px"><summary>Full /report JSON</summary><pre id="out"></pre></details>
  </section>`,
});

export const REPORT_TOOL_JS = `(() => {
  const err=document.getElementById("error"), run=document.getElementById("run"), results=document.getElementById("results"), out=document.getElementById("out");
  const numberEl=document.getElementById("number"), htmlBtn=document.getElementById("html");
  function showError(m){err.textContent=m;err.style.display="block"}
  numberEl.addEventListener("input", function(){
    const n=numberEl.value.trim().toUpperCase();
    if(n) htmlBtn.href="/company/"+encodeURIComponent(n);
  });
  run.addEventListener("click", async () => {
    err.style.display="none"; run.disabled=true;
    try {
      const n = numberEl.value.trim().toUpperCase();
      if(!n){showError("Enter a company number.");return;}
      const res = await fetch("/report?number="+encodeURIComponent(n), {headers:{Accept:"application/json"}});
      const body = await res.json();
      if (!res.ok) { showError(body.error||("Failed ("+res.status+")")); return; }
      const sum=body.summary||{};
      const v=body.verdict||{};
      const h=body.health||{};
      const num=sum.company_number||n;
      document.getElementById("cname").textContent=(sum.company_name||"—")+" ("+num+")";
      document.getElementById("cconcern").textContent=v.concern||"—";
      document.getElementById("caction").textContent=v.action||"—";
      document.getElementById("crisk").textContent=v.risk||h.risk||"—";
      const flags=(body.flags||[]).slice(0,8).map(function(f){return f.title||f.code;}).join("; ");
      document.getElementById("cflags").textContent=flags?("Flags: "+flags):"No adverse flags listed.";
      document.getElementById("chtml").href="/company/"+encodeURIComponent(num);
      document.getElementById("criskjson").href="/v1/company/risk?number="+encodeURIComponent(num);
      out.textContent = JSON.stringify(body, null, 2);
      results.style.display="block";
    } catch(e){ showError("Network error — try again."); }
    finally { run.disabled=false; }
  });
})();`;

export const AGENTS_TOOL_HTML = shell({
  title: "Agent tools | UK Company Intelligence",
  description: "Copy search → risk → changes examples and tool definitions for agents.",
  path: "/tools/agents",
  body: `
  <h1>Agent tools</h1>
  <p class="lead">Preferred flow: <strong>name → search → number → risk</strong>, then poll changes. Not a chatbot.</p>
  <section class="card">
    <h2 style="margin:0 0 10px;font-size:18px">API base</h2>
    <p><code>https://api.ukcompanyintelligence.com</code></p>
    <p><code>GET /search?q=…</code><br><code>GET /v1/company/risk?number=…&amp;prior_concern=…&amp;include_changes=1</code><br><code>GET /v1/company/changes?number=…&amp;since=…</code> (category + recommended_follow_up)<br><code>POST /v1/company/risk/bulk</code> (max 10)</p>
    <p class="note">Weekly retention loop: store <code>snapshot.concern</code> → re-poll with <code>prior_concern</code> → read <code>concern_delta.direction</code> + <code>material_changes</code>. Or poll changes with <code>If-None-Match</code>. No webhooks / no accounts.</p>
    <p class="row"><a class="btn" href="/openapi.json">Open OpenAPI</a><a class="btn secondary" href="/llms.txt">llms.txt</a><a class="btn secondary" href="/tools/search">Search UI</a><a class="btn secondary" href="/#try">Try in browser</a></p>
  </section>
  <section class="card">
    <h2 style="margin:0 0 10px;font-size:18px">curl</h2>
    <pre>curl -sS "https://api.ukcompanyintelligence.com/search?q=Tesco"
curl -sS "https://api.ukcompanyintelligence.com/v1/company/risk?number=00445790&amp;prior_concern=low&amp;include_changes=1"
curl -sS "https://api.ukcompanyintelligence.com/v1/company/changes?number=00445790&amp;since=2025-01-01"</pre>
  </section>
  <section class="card">
    <h2 style="margin:0 0 10px;font-size:18px">JavaScript</h2>
    <pre>const base = "https://api.ukcompanyintelligence.com";
const search = await fetch(base + "/search?q=" + encodeURIComponent("Tesco"))
  .then(r => r.json());
const number = search.items[0].company_number;
const risk = await fetch(base + "/v1/company/risk?number=" + encodeURIComponent(number))
  .then(r => r.json());
console.log(risk.verdict);</pre>
  </section>
  <section class="card">
    <h2 style="margin:0 0 10px;font-size:18px">Python</h2>
    <pre>import urllib.parse, urllib.request, json
base = "https://api.ukcompanyintelligence.com"
def get(path):
    with urllib.request.urlopen(base + path) as r:
        return json.load(r)
hits = get("/search?q=" + urllib.parse.quote("Tesco"))
number = hits["items"][0]["company_number"]
risk = get("/v1/company/risk?number=" + urllib.parse.quote(number))
print(risk["verdict"])</pre>
  </section>
  <section class="card">
    <h2 style="margin:0 0 10px;font-size:18px">MCP tools</h2>
    <p class="muted">Install: <code>npx -y uk-company-risk-mcp</code> (Node 18+, no API key). Tools: <code>uk_company_search</code>, <code>uk_company_risk</code>, <code>uk_company_changes</code>, <code>uk_company_risk_bulk</code>.</p>
    <pre>claude mcp add uk-company-risk -- npx -y uk-company-risk-mcp

{ "mcpServers": { "uk-company-risk": { "command": "npx", "args": ["-y", "uk-company-risk-mcp"] } } }</pre>
    <pre>{
  "name": "uk_company_search",
  "description": "Resolve a UK company name to Companies House numbers.",
  "parameters": {
    "type": "object",
    "properties": { "q": { "type": "string" } },
    "required": ["q"]
  }
}</pre>
  </section>`,
});
