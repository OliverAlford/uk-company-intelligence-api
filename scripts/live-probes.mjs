#!/usr/bin/env node
/**
 * Live quality probes against a deployed Worker.
 * Usage:
 *   node scripts/live-probes.mjs [baseUrl] [--strict]
 *   node scripts/live-probes.mjs --base <baseUrl> [--strict]
 *   npm run probes -- --base https://api.ukcompanyintelligence.com
 * Default base: https://api.ukcompanyintelligence.com
 * Without --strict, endpoints not yet on production (404) are skipped with a warning.
 * With --strict (post-deploy), every probe must pass.
 */
const STRICT = process.argv.includes("--strict");
const rawArgs = process.argv.slice(2).filter((a) => a !== "--strict");
let BASE = "https://api.ukcompanyintelligence.com";
for (let i = 0; i < rawArgs.length; i++) {
  if (rawArgs[i] === "--base" && rawArgs[i + 1]) {
    BASE = rawArgs[i + 1];
    i++;
  } else if (!rawArgs[i].startsWith("--")) {
    BASE = rawArgs[i];
  }
}
BASE = BASE.replace(/\/$/, "");

const failures = [];
const skips = [];

/** Soft SLO for tip risk (ms). Strict mode fails above this. */
const RISK_LATENCY_MS = 8_000;

async function get(path) {
  const url = `${BASE}${path}`;
  const t0 = Date.now();
  const res = await fetch(url, { headers: { Accept: "application/json, text/html, */*" } });
  const elapsedMs = Date.now() - t0;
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
  return { url, res, body, elapsedMs };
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
    const { res, body, elapsedMs } = await get(`/v1/company/risk?number=${LIQ}`);
    check("liquidation risk is 200", res.status === 200, `status=${res.status}`);
    check("liquidation concern=severe", body?.verdict?.concern === "severe", `got ${body?.verdict?.concern}`);
    check("liquidation action=escalate", body?.verdict?.action === "escalate");
    check("liquidation never Low/Proceed", body?.compliance?.risk !== "Low" && body?.compliance?.recommendation !== "Proceed");
    const hdrMs = Number(res.headers.get("X-UKCI-Latency-Ms") || "");
    if (STRICT) {
      check(
        "liquidation risk latency under SLO",
        (Number.isFinite(hdrMs) ? hdrMs : elapsedMs) < RISK_LATENCY_MS,
        `latency=${Number.isFinite(hdrMs) ? hdrMs : elapsedMs}ms`
      );
    }
  }

  {
    const { res, body } = await get(`/v1/company/risk?number=${TESCO}&prior_concern=severe`);
    check("tesco risk is 200", res.status === 200, `status=${res.status}`);
    check("tesco not severe", body?.verdict?.concern !== "severe", `got ${body?.verdict?.concern}`);
    check("tesco has score", typeof body?.compliance?.score === "number");
    check(
      "tesco concern_delta when prior_concern set",
      body?.concern_delta?.prior === "severe" &&
        typeof body?.concern_delta?.current === "string" &&
        body?.concern_delta?.changed === true &&
        body?.concern_delta?.direction === "improved" &&
        typeof body?.snapshot?.concern === "string"
    );
  }

  {
    const { res, body } = await get(`/v1/company/risk?number=${LIQ}&include_changes=1&prior_concern=low`);
    check("risk include_changes is 200", res.status === 200, `status=${res.status}`);
    check(
      "risk material_changes present",
      Array.isArray(body?.material_changes) && body.material_changes.length > 0
    );
    check(
      "risk material_changes have follow-up",
      body.material_changes.some((c) => c.recommended_follow_up === "escalate")
    );
  }

  {
    const { res, body } = await get(`/v1/company/risk/bulk?numbers=${LIQ},${TESCO}`);
    check("v1 bulk is 200", res.status === 200, `status=${res.status}`);
    check("v1 bulk limits.numbers=10", body?.limits?.numbers === 10);
    const liq = (body?.results || []).find((r) => r.company_number === LIQ);
    check("v1 bulk liquidation severe", liq?.verdict?.concern === "severe");
  }

  {
    const { res, body } = await get(`/watchlist?numbers=${LIQ},${TESCO}&name=Probe`);
    check("watchlist is 200", res.status === 200, `status=${res.status}`);
    check("watchlist has companies", Array.isArray(body?.companies) && body.companies.length >= 1);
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
      if (STRICT && typeof body === "string") {
        check("sitemap lists wave-3 dissolved", body.includes("/guides/uk-company-dissolved-check"));
        check("sitemap lists charges guide", body.includes("/guides/uk-company-charges-api"));
        check("sitemap lists administration guide", body.includes("/guides/uk-company-administration-check"));
        check("sitemap lists receivership guide", body.includes("/guides/uk-company-receivership-check"));
        check("sitemap lists status guide", body.includes("/guides/uk-company-status-check-api"));
        check("sitemap lists insolvency guide", body.includes("/guides/uk-company-insolvency-check"));
        check("sitemap lists free UK company API guide", body.includes("/guides/free-uk-company-api"));
        check("sitemap lists compulsory strike-off guide", body.includes("/guides/uk-compulsory-strike-off-check"));
      }
    }
  }

  {
    const samples = [
      "/use-cases/agent-tools",
      "/guides/uk-company-administration-check",
      "/guides/uk-company-receivership-check",
      "/guides/uk-company-status-check-api",
      "/guides/uk-company-insolvency-check",
      "/guides/free-uk-company-api",
      "/compare/experian-alternative",
      "/guides/uk-compulsory-strike-off-check",
      "/guides/companies-house-api-for-agents",
      "/guides/uk-company-search-api",
      "/guides/uk-psc-change-monitoring",
      "/guides/uk-officer-appointment-api",
      "/guides/liquidation-never-low-risk",
      "/compare/companies-house-raw-vs-verdict",
      "/guides/uk-company-incorporation-check",
      "/guides/uk-company-not-active-check",
      "/guides/uk-company-watchlist-api",
      "/guides/uk-company-compare-api",
      "/guides/uk-company-red-flags-api",
      "/guides/uk-company-dormant-check",
      "/guides/uk-company-decision-api",
      "/guides/uk-company-alerts-api",
      "/guides/uk-company-filing-history-api",
      "/guides/uk-company-health-api",
      "/guides/uk-company-report-api",
      "/guides/uk-company-officers-api",
      "/guides/uk-company-timeline-api",
      "/guides/uk-company-summary-api",
      "/guides/uk-company-analysis-api",
      "/guides/uk-company-strengths-api",
      "/guides/uk-company-active-check",
      "/guides/uk-company-bulk-csv-api",
      "/guides/uk-company-psc-api",
      "/guides/uk-company-directors-api",
      "/guides/uk-company-watchlist-csv-api",
      "/guides/uk-company-watchlist-report-api",
      "/guides/uk-company-page-api",
      "/guides/uk-company-changes-api",
      "/use-cases/fintech-kyb-onboarding",
      "/use-cases/marketplace-seller-vetting",
      "/use-cases/procurement-vendor-screening",
      "/use-cases/insurance-underwriting-screen",
      "/use-cases/property-landlord-company-check",
      "/use-cases/legal-entity-verification",
      "/use-cases/bank-account-opening-kyb",
      "/compare/kompany-alternative",
      "/use-cases/lending-counterparty-screen",
      "/use-cases/construction-subcontractor-screen",
      "/use-cases/logistics-carrier-vetting",
      "/use-cases/trade-credit-screen",
      "/use-cases/saas-vendor-risk",
      "/use-cases/recruitment-agency-vetting",
      "/use-cases/ecommerce-merchant-vetting",
      "/use-cases/franchisee-company-check",
      "/use-cases/hospitality-supplier-screen",
      "/use-cases/facilities-management-vendor",
      "/use-cases/healthcare-supplier-screen",
      "/use-cases/education-supplier-screen",
      "/use-cases/energy-supplier-screen",
      "/use-cases/cleaning-contractor-screen",
      "/use-cases/manufacturing-supplier-screen",
      "/use-cases/charity-grantee-screen",
      "/use-cases/waste-management-contractor",
      "/use-cases/it-msp-vendor",
      "/use-cases/accounting-practice-screen",
      "/use-cases/legal-practice-screen",
      "/use-cases/security-guarding-contractor",
      "/use-cases/catering-supplier-screen",
      "/use-cases/pest-control-contractor",
      "/use-cases/electrical-contractor-screen",
      "/use-cases/plumbing-contractor-screen",
      "/use-cases/scaffolding-contractor-screen",
      "/use-cases/roofing-contractor-screen",
      "/use-cases/fire-protection-contractor-screen",
      "/use-cases/painting-decorating-contractor-screen",
      "/use-cases/glazing-contractor-screen",
      "/use-cases/hvac-contractor-screen",
      "/use-cases/landscaping-contractor-screen",
      "/use-cases/groundworks-contractor-screen",
      "/use-cases/joinery-contractor-screen",
      "/use-cases/plastering-contractor-screen",
      "/use-cases/tiling-contractor-screen",
      "/use-cases/bricklaying-contractor-screen",
      "/use-cases/floor-fitting-contractor-screen",
      "/use-cases/drylining-contractor-screen",
      "/use-cases/carpentry-contractor-screen",
      "/privacy",
      "/terms",
    ];
    for (const sample of samples) {
      const { res } = await get(sample);
      check(`lander ${sample} is 200`, res.status === 200);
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
      check("metrics latency map present", !!body?.latency_ms && typeof body.latency_ms === "object");
      check("metrics has last_upstream_error key", body && "last_upstream_error" in body);
      check(
        "metrics client rate-limit header",
        res.headers.get("X-UKCI-Client-RateLimit") === "not_applied" ||
          res.headers.get("X-UKCI-Client-RateLimit") === "enforced"
      );
    }
  }

  {
    const { res, body } = await get(`/search?q=Tesco`);
    check("search is 200", res.status === 200, `status=${res.status}`);
    check("search returns items", Array.isArray(body?.items) && body.items.length > 0);
    const first = body?.items?.[0]?.company_number;
    check("search first hit has number", typeof first === "string" && first.length >= 6);
  }

  {
    const { res } = await get(`/tools/search`);
    check("tools/search UI is 200", res.status === 200, `status=${res.status}`);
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
      if (body && "companies_house_key_configured" in body) {
        check("status exposes CH key flag", typeof body.companies_house_key_configured === "boolean");
      }
      if (body?.reliability) {
        check(
          "status reliability rate limit note",
          body.reliability.client_rate_limit === "per_isolate_sliding_window"
        );
        check(
          "status documents default rate limit",
          body.reliability.client_rate_limit_limits?.default_per_minute === 90
        );
      }
      if (body?.companies_house) {
        check("status companies_house key flag", typeof body.companies_house.key_configured === "boolean");
        check("status companies_house degraded boolean", typeof body.companies_house.degraded === "boolean");
        check("status companies_house circuit object", !!body.companies_house.circuit && typeof body.companies_house.circuit.open === "boolean");
      }
      if (body?.reliability) {
        check("status reliability webhooks flag", body.reliability.webhooks === "not_offered_poll_changes");
        check("status reliability latency header note", body.reliability.latency_header === "X-UKCI-Latency-Ms");
      }
    }
  }

  {
    const since = new Date(Date.now() - 90 * 86_400_000).toISOString().slice(0, 10);
    const { body } = await get(`/v1/company/changes?number=${TESCO}&since=${since}`);
    check("changes coverage truncation flag", typeof body?.coverage?.filings_window_truncated === "boolean");
    check("changes poll_hint present", typeof body?.coverage?.poll_hint === "string");
  }

  {
    const since = new Date(Date.now() - 365 * 86_400_000).toISOString().slice(0, 10);
    const { res, body } = await get(`/v1/company/changes?number=${LIQ}&since=${since}`);
    check("liq changes category field", typeof body?.changes?.[0]?.category === "string");
    check(
      "liq changes follow-up field",
      typeof body?.changes?.[0]?.recommended_follow_up === "string"
    );
    check(
      "liq changes include register liquidation or insolvency",
      Array.isArray(body?.changes) &&
        body.changes.some(
          (c) => c.code === "register_status_liquidation" || c.code === "insolvency_step"
        )
    );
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
