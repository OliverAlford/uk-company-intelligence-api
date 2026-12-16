import { DIST_CSS, DIST_FN } from "./dist";
// Product tool UI for bulk counterparty risk screening.
// Not an SEO lander — excluded from sitemap; no index targeting.

export const BULK_TOOL_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Bulk counterparty risk screen | UK Company Intelligence</title>
<meta name="description" content="Screen up to 10 UK counterparties with the same concern/action/evidence verdict as GET /v1/company/risk. Upload CSV/Excel, paste numbers, download CSV or XLSX.">
<link rel="canonical" href="https://ukcompanyintelligence.com/tools/bulk-screen">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>
:root{--ink:#0f1b2d;--muted:#55657a;--line:#dde4ee;--bg:#f6f8fb;--card:#fff;--brand:#1d4ed8;--brand2:#0b2a6b;--crit:#b91c1c;--ok:#15803d}
*{box-sizing:border-box}body{margin:0;font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--ink);background:var(--bg);line-height:1.5}
a{color:var(--brand)}.wrap{max-width:960px;margin:0 auto;padding:0 20px}
header{background:#fff;border-bottom:1px solid var(--line)}header .wrap{display:flex;align-items:center;justify-content:space-between;height:56px;gap:12px;flex-wrap:wrap}
.logo{font-weight:800;text-decoration:none;color:var(--ink)}.logo span{color:var(--brand)}
nav a{margin-left:12px;font-size:14px;color:var(--muted);text-decoration:none}nav a:hover{color:var(--ink)}
main{padding:32px 0 56px}h1{font-size:28px;letter-spacing:-.02em;margin:0 0 8px}p.lead{color:var(--muted);margin:0 0 20px;max-width:680px}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:18px;margin-bottom:16px}
label{display:block;font-weight:600;margin:0 0 8px}textarea{width:100%;font:inherit;min-height:120px;padding:12px;border:1px solid var(--line);border-radius:10px;resize:vertical}
.actions{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:14px}@media(max-width:720px){.actions{grid-template-columns:1fr}}
.drop{border:2px dashed var(--line);border-radius:12px;padding:16px;text-align:center;background:#fbfdff;cursor:pointer}
.drop strong{display:block;color:var(--brand2);margin-bottom:4px}.drop span{font-size:13px;color:var(--muted)}
.drop input{display:none}
.row{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px;align-items:center}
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
footer{padding:24px 0 40px;color:var(--muted);font-size:13px;border-top:1px solid var(--line)}
${DIST_CSS}
@media(max-width:700px){header .wrap{height:auto;padding-top:10px;flex-direction:column;align-items:flex-start;gap:0}.logo{display:inline-block;line-height:44px;white-space:nowrap}nav[aria-label=Tools]{display:flex;width:100%;overflow-x:auto;white-space:nowrap}nav[aria-label=Tools] a{margin:0 18px 0 0;min-height:44px;display:inline-flex;align-items:center}button,.btn{min-height:44px}.wrap{padding:0 16px}}
</style>
</head>
<body>
<header><div class="wrap">
  <a class="logo" href="/">UK Company <span>Intelligence</span></a>
  <nav aria-label="Tools">
    <a href="/#features">Features</a>
    <a href="/tools">All tools</a>
    <a href="/#try">Risk check</a>
    <a href="/openapi.json">OpenAPI</a>
  </nav>
</div></header>
<main class="wrap">
  <h1>Bulk screening</h1>
  <p class="lead">Upload a list or paste company numbers. Same <code>concern</code> / <code>action</code> / evidence flags as <code>/v1/company/risk</code>. <strong>Limit: 10</strong> companies (full evidence). Free during beta — not a credit score.</p>

  <div id="error" role="alert"></div>

  <section class="card">
    <div class="actions">
      <label class="drop">
        <strong>Upload CSV</strong>
        <span>.csv or .txt — first column or numbers column</span>
        <input id="file-csv" type="file" accept=".csv,text/csv,text/plain">
      </label>
      <label class="drop">
        <strong>Upload Excel</strong>
        <span>.xlsx — reads the first column</span>
        <input id="file-xlsx" type="file" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet">
      </label>
      <div class="drop" style="cursor:default">
        <strong>Paste numbers</strong>
        <span>Use the box below, then run</span>
      </div>
    </div>
    <label for="paste">Company numbers or names (one per line)</label>
    <textarea id="paste" placeholder="00445790&#10;13508008&#10;TESCO PLC"></textarea>
    <div class="row">
      <button type="button" id="run">Run bulk check</button>
      <a class="btn secondary" id="dl-csv" href="#" hidden>Download CSV</a>
      <a class="btn secondary" id="dl-xlsx" href="#" hidden>Download XLSX</a>
    </div>
    <p class="note">Ambiguous names are not auto-picked. Prefer company numbers. Docs: <a href="/use-cases/uk-bulk-company-screening">bulk screening guide</a>.</p>
  </section>

  <section class="card" id="results">
    <h2 style="margin:0 0 12px;font-size:18px">Results <span id="summary" class="muted"></span></h2>
    <div class="dist" id="dist" hidden></div>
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
  ${DIST_FN}
  const paste = document.getElementById("paste");
  const fileCsv = document.getElementById("file-csv");
  const fileXlsx = document.getElementById("file-xlsx");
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

  function u16(v, o) { return v[o] | (v[o + 1] << 8); }
  function u32(v, o) { return (v[o] | (v[o + 1] << 8) | (v[o + 2] << 16) | (v[o + 3] << 24)) >>> 0; }

  async function inflateRaw(bytes) {
    if (typeof DecompressionStream === "undefined") throw new Error("Browser cannot inflate XLSX");
    const ds = new DecompressionStream("deflate-raw");
    const stream = new Blob([bytes]).stream().pipeThrough(ds);
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }

  async function unzip(buf) {
    const v = new Uint8Array(buf);
    const files = {};
    let o = 0;
    while (o + 30 < v.length && u32(v, o) === 0x04034b50) {
      const method = u16(v, o + 8);
      const comp = u32(v, o + 18);
      const nlen = u16(v, o + 26);
      const xlen = u16(v, o + 28);
      const name = new TextDecoder().decode(v.subarray(o + 30, o + 30 + nlen));
      const start = o + 30 + nlen + xlen;
      const data = v.subarray(start, start + comp);
      let out = data;
      if (method === 8) out = await inflateRaw(data);
      else if (method !== 0) throw new Error("Unsupported XLSX compression");
      files[name] = out;
      o = start + comp;
    }
    return files;
  }

  function xmlText(s) {
    return s
      .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")
      .replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  }

  function sharedStrings(xml) {
    const out = [];
    const re = /<si\\b[^>]*>([\\s\\S]*?)<\\/si>/g;
    let m;
    while ((m = re.exec(xml))) {
      const parts = [];
      const tre = /<t(?:\\s[^>]*)?>([\\s\\S]*?)<\\/t>/g;
      let t;
      while ((t = tre.exec(m[1]))) parts.push(xmlText(t[1]));
      out.push(parts.join(""));
    }
    return out;
  }

  function sheetColA(xml, sst) {
    const rows = [];
    // Match full cell body so inlineStr <is><t>…</t></is> is included (not only optional <v>).
    const re = /<c\\s+r="A(\\d+)"([^>]*)>([\\s\\S]*?)<\\/c>/g;
    let m;
    while ((m = re.exec(xml))) {
      const attrs = m[2] || "";
      const body = m[3] || "";
      let val = "";
      if (/t="inlineStr"/.test(attrs)) {
        const im = /<t(?:\\s[^>]*)?>([\\s\\S]*?)<\\/t>/.exec(body);
        val = im ? xmlText(im[1]) : "";
      } else {
        const vm = /<v>([\\s\\S]*?)<\\/v>/.exec(body);
        val = vm ? vm[1].trim() : "";
        if (/t="s"/.test(attrs) && val !== "") val = sst[Number(val)] || "";
      }
      if (val && !/^company\\s*(number|name)?$/i.test(val.trim())) rows.push(val.trim());
    }
    return rows;
  }

  async function readXlsx(file) {
    const files = await unzip(await file.arrayBuffer());
    const sstXml = files["xl/sharedStrings.xml"]
      ? new TextDecoder().decode(files["xl/sharedStrings.xml"])
      : "";
    const sst = sstXml ? sharedStrings(sstXml) : [];
    const sheetName = Object.keys(files).find(function (k) {
      return /^xl\\/worksheets\\/sheet1\\.xml$/i.test(k);
    }) || Object.keys(files).find(function (k) {
      return /^xl\\/worksheets\\/sheet\\d+\\.xml$/i.test(k);
    });
    if (!sheetName) throw new Error("No worksheet found in Excel file");
    const sheetXml = new TextDecoder().decode(files[sheetName]);
    const values = sheetColA(sheetXml, sst).filter(function (x) {
      return !/^company\\s*(number|name)?$/i.test(x.trim());
    });
    if (!values.length) throw new Error("No values found in column A");
    return values.join("\\n");
  }

  fileCsv.addEventListener("change", async function () {
    const f = fileCsv.files && fileCsv.files[0];
    if (!f) return;
    clearError();
    paste.value = await f.text();
  });

  fileXlsx.addEventListener("change", async function () {
    const f = fileXlsx.files && fileXlsx.files[0];
    if (!f) return;
    clearError();
    try {
      paste.value = await readXlsx(f);
    } catch (e) {
      showError((e && e.message) || "Could not read Excel file. Export CSV and upload that instead.");
      fileXlsx.value = "";
    }
  });

  function pill(concern) {
    const span = document.createElement("span");
    span.className = "pill " + (concern || "");
    span.textContent = concern || "—";
    return span;
  }

  run.addEventListener("click", async function () {
    clearError();
    run.disabled = true;
    dlCsv.hidden = true;
    dlXlsx.hidden = true;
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
      const counts = {};
      for (const row of body.results || []) {
        const tr = document.createElement("tr");
        const ck = row.verdict?.concern || "unresolved";
        counts[ck] = (counts[ck] || 0) + 1;
        tr.setAttribute("data-concern", ck);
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
        c4.textContent = (row.flags || []).map(function (f) { return f.code; }).slice(0, 6).join(", ") || "—";

        const c5 = document.createElement("td");
        const top = (row.flags || []).slice(0, 2).map(function (f) {
          const ev = f.evidence && f.evidence[0];
          return ev ? f.code + " ← " + ev.source + (ev.field ? "." + ev.field : "") : f.code;
        });
        c5.textContent = top.join("; ") || "—";

        tr.append(c1, c2, c3, c4, c5);
        tbody.append(tr);
      }
      renderDist(document.getElementById("dist"), counts, tbody);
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
