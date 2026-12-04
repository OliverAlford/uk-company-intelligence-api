#!/usr/bin/env node
/**
 * Live quality probes against a deployed Worker.
 * Usage: node scripts/live-probes.mjs [baseUrl] [--strict]
 * Default base: https://company-api.ukcompanyintel.workers.dev
 * Without --strict, endpoints not yet on production (404) are skipped with a warning.
 * With --strict (post-deploy), every probe must pass.
 */
const args = process.argv.slice(2).filter((a) => a !== "--strict");
const STRICT = process.argv.includes("--strict");
const BASE = (args[0] || "https://company-api.ukcompanyintel.workers.dev").replace(/\/$/, "");

const failures = [];
const skips = [];

async function get(path) {
  const url = `${BASE}${path}`;
  const res = await fetch(url, { headers: { Accept: "application/json, text/html, */*" } });
  const ct = res.headers.get("content-type") || "";
  let body = null;
  if (ct.includes("json")) {
    try {
      body = await res.json();
    } catch {
      body = null;
    }
  } else {
    body = await res.text();
  }
  return { url, res, body };
}

function check(name, ok, detail = "") {
  if (ok) {
    console.log(`PASS  ${name}`);
  } else {
    console.error(`FAIL  ${name}${detail ? ` — ${detail}` : ""}`);
    failures.push(name);
  }
}

const LIQ = "13508008";
const TESCO = "00445790";

async function main() {
  console.log(`Probing ${BASE}\n`);

  {
    const { res, body } = await get(`/v1/company/risk?number=${LIQ}`);
    check("liquidation risk is 200", res.status === 200, `status=${res.status}`);
    check("liquidation concern=severe", body?.verdict?.concern === "severe", `got ${body?.verdict?.concern}`);
    check("liquidation action=escalate", body?.verdict?.action === "escalate");
    check("liquidation never Low/Proceed", body?.compliance?.risk !== "Low" && body?.compliance?.recommendation !== "Proceed");
  }

  {
    const { res, body } = await get(`/v1/company/risk?number=${TESCO}`);
    check("tesco risk is 200", res.status === 200, `status=${res.status}`);
    check("tesco not severe", body?.verdict?.concern !== "severe", `got ${body?.verdict?.concern}`);
    check("tesco has score", typeof body?.compliance?.score === "number");
  }

  {
    const since = new Date(Date.now() - 365 * 86_400_000).toISOString().slice(0, 10);
    const { res, body } = await get(`/v1/company/changes?number=${LIQ}&since=${since}`);
    if (!STRICT && res.status === 404) {
      console.log("SKIP  changes endpoint not deployed yet (pass --strict after deploy)");
      skips.push("changes");
    } else {
      check("changes endpoint is 200", res.status === 200, `status=${res.status}`);
      check(
        "changes has insolvency_step",
        Array.isArray(body?.changes) && body.changes.some((c) => c.code === "insolvency_step")
      );
    }
  }

  {
    const { res, body } = await get(`/openapi.json`);
    check("openapi is 200", res.status === 200);
    if (!STRICT && body?.paths && !body.paths["/v1/company/changes"]) {
      console.log("SKIP  openapi changes path not deployed yet");
      skips.push("openapi-changes");
    } else {
      check("openapi documents changes", !!body?.paths?.["/v1/company/changes"]);
    }
  }

  {
    const { res, body } = await get(`/llms.txt`);
    check("llms.txt is 200", res.status === 200);
    if (!STRICT && typeof body === "string" && !body.includes("/v1/company/changes")) {
      console.log("SKIP  llms.txt changes mention not deployed yet");
      skips.push("llms-changes");
    } else {
      check("llms.txt mentions changes", typeof body === "string" && body.includes("/v1/company/changes"));
    }
  }

  {
    const { res, body } = await get(`/sitemap.xml`);
    if (!STRICT && res.status === 404) {
      console.log("SKIP  sitemap not deployed yet");
      skips.push("sitemap");
    } else {
      check("sitemap is 200", res.status === 200);
      check("sitemap lists landers", typeof body === "string" && body.includes("/use-cases/supplier-vetting"));
    }
  }

  {
    const { res, body } = await get(`/metrics`);
    if (!STRICT && res.status === 404) {
      console.log("SKIP  /metrics not deployed yet");
      skips.push("metrics");
    } else {
      check("metrics is 200", res.status === 200, `status=${res.status}`);
      check("metrics has routes object", !!body?.routes && typeof body.routes === "object");
      check(
        "metrics disclaimer present",
        typeof body?.disclaimer === "string" && /no query strings/i.test(body.disclaimer)
      );
      // Traffic visibility v2 (popular pages, sources, conversions) — required after traffic PR deploy.
      if (!STRICT && body?.api_version !== "2") {
        console.log("SKIP  /metrics traffic v2 fields not deployed yet");
        skips.push("metrics-v2");
      } else {
        check("metrics api_version=2", body?.api_version === "2", `got ${body?.api_version}`);
        check("metrics has popular_pages", !!body?.popular_pages && typeof body.popular_pages === "object");
        check("metrics has referrers", !!body?.referrers && typeof body.referrers === "object");
        check("metrics has utm_sources", !!body?.utm_sources && typeof body.utm_sources === "object");
        check("metrics has conversions", !!body?.conversions && typeof body.conversions === "object");
        check(
          "metrics search_traffic_hint present",
          typeof body?.search_traffic_hint === "string" && /search/i.test(body.search_traffic_hint)
        );
      }
    }
  }

  {
    const { res, body } = await get(`/status`);
    if (!STRICT && res.status === 404) {
      console.log("SKIP  /status not deployed yet");
      skips.push("status");
    } else {
      check("status is 200", res.status === 200, `status=${res.status}`);
      check("status ok=true", body?.ok === true);
      check("status payments_enabled=false", body?.payments_enabled === false);
    }
  }

  {
    const { res } = await get(`/pricing`);
    check("pricing still honest 404 (deferred)", res.status === 404);
  }

  if (failures.length) {
    console.error(`\n${failures.length} probe(s) failed`);
    process.exit(1);
  }
  if (skips.length) {
    console.log(`\nCore probes passed (${skips.length} new-route check(s) skipped until deploy)`);
  } else {
    console.log("\nAll probes passed");
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
