// Client script for "/". Renders API data with textContent only.
export const APP_JS = String.raw`(function () {
  "use strict";
  var form = document.getElementById("try-form");
  var input = document.getElementById("q");
  var button = document.getElementById("go");
  var message = document.getElementById("message");
  var results = document.getElementById("results");
  var list = document.getElementById("results-list");
  var verdict = document.getElementById("verdict");

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined && text !== null) e.textContent = String(text);
    return e;
  }
  function setText(id, v) { document.getElementById(id).textContent = v == null ? "" : String(v); }
  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }
  function say(text, isError) { message.textContent = text; message.className = isError ? "error" : ""; }
  function looksLikeNumber(q) { return /^[A-Za-z0-9]{8}$/.test(q) && /[0-9]/.test(q) || /^[0-9]{1,7}$/.test(q); }

  async function getJson(url) {
    var r = await fetch(url, { headers: { Accept: "application/json" } });
    var data = null;
    try { data = await r.json(); } catch (e) {}
    if (!r.ok) {
      var msg = (data && data.error) ? data.error : "Request failed (" + r.status + ")";
      throw new Error(msg);
    }
    return data;
  }

  async function searchByName(q) {
    say("Searching Companies House...");
    results.hidden = true; verdict.classList.remove("show");
    var data = await getJson("/search?q=" + encodeURIComponent(q));
    clear(list);
    (data.items || []).slice(0, 10).forEach(function (c) {
      var li = el("li");
      var a = el("a", "", c.company_name || "Unnamed company");
      a.href = "#try";
      a.addEventListener("click", function (ev) { ev.preventDefault(); check(c.company_number); });
      li.appendChild(a);
      li.appendChild(el("div", "meta", [c.company_number, c.company_status, c.address].filter(Boolean).join(" · ")));
      list.appendChild(li);
    });
    results.hidden = !(data.items && data.items.length);
    say(data.items && data.items.length ? "Pick a company to check." : "No matches found.");
  }

  function renderFlag(f) {
    var box = el("div", "flag s-" + f.severity);
    var t = el("div", "t");
    t.appendChild(el("span", "pill p-" + f.severity, f.severity));
    t.appendChild(document.createTextNode(f.title || f.code));
    box.appendChild(t);
    if (f.detail) box.appendChild(el("div", "d", f.detail));
    var ev = (f.evidence || []).map(function (e) {
      return [e.source, e.field, e.description, e.date].filter(Boolean).join(" · ");
    }).join(" | ");
    if (ev) box.appendChild(el("div", "ev", "Evidence: " + ev));
    return box;
  }

  function link(href, text) { var a = el("a", "", text); a.href = href; a.rel = "noopener"; return a; }

  async function check(number) {
    button.disabled = true; results.hidden = true;
    say("Checking " + number + "...");
    try {
      var d = await getJson("/v1/company/risk?number=" + encodeURIComponent(number));
      var c = d.company || {}, v = d.verdict || {}, k = d.compliance || {}, cov = d.coverage || {};
      setText("v-name", c.company_name);
      setText("v-meta", [c.company_number, c.company_status + (c.company_status_detail ? " (" + c.company_status_detail + ")" : ""),
        c.date_of_creation ? "incorporated " + c.date_of_creation : null].filter(Boolean).join(" · "));
      var badge = document.getElementById("v-badge");
      badge.textContent = (v.concern || "").replace("_", " ");
      badge.className = "badge c-" + v.concern;
      setText("v-headline", v.headline);
      setText("v-action", "Recommended action: " + (v.action || "").replace("_", " "));
      setText("k-score", k.score === null ? "not assessed" : k.score);
      setText("k-risk", k.risk); setText("k-rec", k.recommendation); setText("k-calls", (cov.upstream_calls || 0) + " live, " + (cov.cache_hits || 0) + " cached");
      var flags = document.getElementById("v-flags"); clear(flags);
      if (!d.flags || !d.flags.length) flags.appendChild(el("p", "meta", "No flags in the data examined."));
      (d.flags || []).forEach(function (f) { flags.appendChild(renderFlag(f)); });
      var ch = document.getElementById("v-checked"); clear(ch);
      (cov.checked || []).forEach(function (x) { ch.appendChild(el("li", "", x.replace(/_/g, " "))); });
      var nc = document.getElementById("v-notchecked"); clear(nc);
      (cov.not_checked || []).forEach(function (x) { nc.appendChild(el("li", "", x.check.replace(/_/g, " ") + ": " + x.reason)); });
      (cov.not_covered || []).forEach(function (x) { nc.appendChild(el("li", "", x)); });
      var links = document.getElementById("v-links"); clear(links);
      links.appendChild(link("/v1/company/risk?number=" + encodeURIComponent(c.company_number), "Raw JSON"));
      links.appendChild(link("/company/" + encodeURIComponent(c.company_number), "Company page"));
      links.appendChild(link("/report?number=" + encodeURIComponent(c.company_number), "Full report"));
      if (d.sources && /^https:\/\/find-and-update\.company-information\.service\.gov\.uk\//.test(d.sources.register_page)) {
        links.appendChild(link(d.sources.register_page, "Companies House register"));
      }
      verdict.classList.add("show");
      say("Checked " + (c.company_name || number) + ".");
      history.replaceState(null, "", "?number=" + encodeURIComponent(c.company_number) + "#try");
    } catch (e) {
      verdict.classList.remove("show");
      say(e.message || "Something went wrong. Please try again.", true);
    } finally {
      button.disabled = false;
    }
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var q = input.value.trim();
    if (q.length < 2) { say("Enter a company name or number.", true); return; }
    if (looksLikeNumber(q)) check(q.toUpperCase());
    else searchByName(q).catch(function (e) { say(e.message, true); });
  });
  Array.prototype.forEach.call(document.querySelectorAll(".samples button"), function (b) {
    b.addEventListener("click", function () { input.value = b.getAttribute("data-number"); check(b.getAttribute("data-number")); });
  });
  var initial = new URLSearchParams(location.search).get("number");
  if (initial) { input.value = initial; check(initial); }
})();`;
