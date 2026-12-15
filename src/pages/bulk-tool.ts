// Product tool UI for bulk counterparty risk screening.
// Not an SEO lander — excluded from sitemap; no index targeting.

export const BULK_TOOL_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Bulk counterparty risk screen | UK Company Intelligence</title>
<meta name="description" content="Screen up to 10 UK counterparties with the same concern/action/evidence verdict as GET /v1/company/risk. Download CSV or XLSX.">
<link rel="canonical" href="https://ukcompanyintelligence.com/tools/bulk-screen">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>
:root{--ink:#0f1b2d;--muted:#55657a;--line:#dde4ee;--bg:#f6f8fb;--card:#fff;--brand:#1d4ed8;--brand2:#0b2a6b;--crit:#b91c1c;--ok:#15803d}
*{box-sizing:border-box}body{margin:0;font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--ink);background:var(--bg);line-height:1.5}
a{color:var(--brand)}.wrap{max-width:960px;margin:0 auto;padding:0 20px}
header{background:#fff;border-bottom:1px solid var(--line)}header .wrap{display:flex;align-items:center;justify-content:space-between;height:56px}
.logo{font-weight:800;text-decoration:none;color:var(--ink)}.logo span{color:var(--brand)}
main{padding:36px 0 64px}h1{font-size:28px;letter-spacing:-.02em;margin:0 0 8px}p.lead{color:var(--muted);margin:0 0 22px;max-width:640px}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:20px;margin-bottom:18px}
label{display:block;font-weight:600;margin:0 0 8px}textarea,input[type=file]{width:100%;font:inherit}
textarea{min-height:140px;padding:12px;border:1px solid var(--line);border-radius:10px;resize:vertical}
.row{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;align-items:center}
button,.btn{appearance:none;border:0;background:var(--brand);color:#fff;font-weight:600;padding:11px 16px;border-radius:10px;cursor:pointer;text-decoration:none;display:inline-block}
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
footer{padding:24px 0 40px;color:var(--muted);font-size:13px;border-top:1px solid var(--line)}
</style>
</head>
<body>
<header><div class="wrap">
  <a class="logo" href="/">UK Company <span>Intelligence</span></a>
  <nav><a href="/openapi.json">OpenAPI</a> · <a href="/v1/company/risk?number=13508008">Sample risk</a></nav>
</div></header>
<main class="wrap">
  <h1>Bulk counterparty risk screen</h1>
  <p class="lead">Paste company numbers (or a CSV), get the same <code>concern</code> / <code>action</code> / evidence-linked flags as <code>/v1/company/risk</code>. Max 10 companies. Free during beta — not a credit score.</p>

  <div id="error" role="alert"></div>

  <section class="card">
    <label for="paste">Company numbers or names (one per line, or CSV)</label>
    <textarea id="paste" placeholder="00445790&#10;13508008&#10;TESCO PLC"></textarea>
    <div class="row">
      <input id="file" type="file" accept=".csv,text/csv,text/plain" aria-label="Upload CSV">
      <button type="button" id="run">Screen list</button>
      <a class="btn secondary" id="dl-csv" href="#" hidden>Download CSV</a>
      <a class="btn secondary" id="dl-xlsx" href="#" hidden>Download XLSX</a>
    </div>
    <p class="note">Excel (.xlsx) upload is not parsed yet — export CSV from Excel. Results download as CSV or XLSX. Ambiguous names are not auto-picked.</p>
  </section>

  <section class="card" id="results">
    <h2 style="margin:0 0 12px;font-size:18px">Results <span id="summary" class="muted"></span></h2>
    <div style="overflow-x:auto">
      <table>
        <thead><tr><th>Company</th><th>Concern</th><th>Action</th><th>Flags</th><th>Evidence</th></tr></thead>
        <tbody id="tbody"></tbody>
      </table>
    </div>
  </section>
</main>
<footer class="wrap">
  Register/filing signals from Companies House (OGL v3.0). Not affiliated with Companies House. Not a credit score. No payments live.
  API: <code>POST /v1/company/risk/bulk</code>
</footer>
<script src="/tools/bulk-screen.js" defer></script>
</body>
</html>`;

export const BULK_TOOL_JS = `(() => {
  const paste = document.getElementById("paste");
  const file = document.getElementById("file");
  const run = document.getElementById("run");
  const err = document.getElementById("error");
  const results = document.getElementById("results");
  const tbody = document.getElementById("tbody");
  const summary = document.getElementById("summary");
  const dlCsv = document.getElementById("dl-csv");
  const dlXlsx = document.getElementById("dl-xlsx");

  function showError(msg) {
    err.textContent = msg;
    err.style.display = "block";
  }
  function clearError() {
    err.textContent = "";
    err.style.display = "none";
  }

  file.addEventListener("change", async () => {
    const f = file.files && file.files[0];
    if (!f) return;
    const name = (f.name || "").toLowerCase();
    if (name.endsWith(".xlsx") || name.endsWith(".xls")) {
      showError("Save the spreadsheet as CSV (UTF-8) and upload that. XLSX download is available after screening.");
      file.value = "";
      return;
    }
    paste.value = await f.text();
  });

  function pill(concern) {
    const span = document.createElement("span");
    span.className = "pill " + (concern || "");
    span.textContent = concern || "—";
    return span;
  }

  run.addEventListener("click", async () => {
    clearError();
    run.disabled = true;
    try {
      const res = await fetch("/v1/company/risk/bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ csv: paste.value, format: "json" }),
      });
      const body = await res.json();
      if (!res.ok) {
        showError(body.error || body.message || ("Request failed (" + res.status + ")"));
        results.style.display = "none";
        return;
      }
      tbody.replaceChildren();
      for (const row of body.results || []) {
        const tr = document.createElement("tr");
        const c1 = document.createElement("td");
        const title = document.createElement("div");
        title.textContent = row.company?.company_name || row.input || "";
        const sub = document.createElement("div");
        sub.className = "muted";
        sub.textContent = row.company_number || row.error?.code || "";
        c1.append(title, sub);

        const c2 = document.createElement("td");
        if (row.verdict?.concern) c2.append(pill(row.verdict.concern));
        else c2.textContent = row.error?.message || "—";

        const c3 = document.createElement("td");
        c3.textContent = row.verdict?.action || "—";

        const c4 = document.createElement("td");
        c4.textContent = (row.flags || []).map((f) => f.code).slice(0, 6).join(", ") || "—";

        const c5 = document.createElement("td");
        const top = (row.flags || []).slice(0, 2).map((f) => {
          const ev = f.evidence && f.evidence[0];
          return ev ? f.code + " ← " + ev.source + (ev.field ? "." + ev.field : "") : f.code;
        });
        c5.textContent = top.join("; ") || "—";

        tr.append(c1, c2, c3, c4, c5);
        tbody.append(tr);
      }
      summary.textContent =
        "(" +
        (body.summary?.screened || 0) +
        " screened" +
        (body.summary?.errors ? ", " + body.summary.errors + " unresolved" : "") +
        ")";
      results.style.display = "block";
      if (body.downloads?.csv) {
        dlCsv.hidden = false;
        dlCsv.href = body.downloads.csv;
      }
      if (body.downloads?.xlsx) {
        dlXlsx.hidden = false;
        dlXlsx.href = body.downloads.xlsx;
      }
    } catch (e) {
      showError("Network error — try again.");
    } finally {
      run.disabled = false;
    }
  });
})();
`;
