# UK Company Intelligence — 100-task backlog

**Updated:** 4 December 2026 (Europe/London) — growth objective; maintain via Continuous queue beyond T100  
**Rank:** ROI `1` = highest expected return  
**Owners:** Product → Engineering · Marketing · Research · QA  
**Auto:** Yes = proceed without Owner approval under [`AUTONOMOUS_EXECUTION_POLICY.md`](./AUTONOMOUS_EXECUTION_POLICY.md)  
**Companion:** [`BACKLOG.md`](./BACKLOG.md) (wave inventory) · [`CONTINUOUS_OPERATING_CYCLE.md`](./CONTINUOUS_OPERATING_CYCLE.md)

## Summary counts

| Department | Tasks |
|---|---|
| Product | 30 |
| Marketing | 25 |
| Research | 20 |
| QA | 25 |
| **Total** | **100** |

## Master list (ROI-ranked)

| ID | ROI | Dept | Task | Owner | Auto | Status | Notes |
|---|---|---|---|---|---|---|---|
| T001 | 1 | Marketing | Maintain payment-honest ICP freeze | Marketing | Yes | Done | Done POSITIONING_ICP |
| T002 | 1 | Marketing | Ship host-agnostic SEO landers to production (CTA to risk/changes) | Marketing | Yes | Done | Tip live; PR #26 adds more landers pending merge+redeploy |
| T003 | 1 | Product | Keep /v1/company/risk liquidation invariant rock-solid | Engineering | Yes | Done | Live |
| T004 | 1 | Product | Merge & deploy Wave 1 changes + metrics + SEO landers | Engineering | Yes | Done | Tip live; #26 expands landers |
| T005 | 1 | QA | CI green gate on every PR | QA | Yes | In PR | In PR #5/#7/#9 |
| T006 | 1 | QA | Honesty lint in CI | QA | Yes | Done | CI honesty job |
| T007 | 1 | QA | Liquidation never Proceed regression pack | QA | Yes | Done | Live tests |
| T008 | 1 | Research | Weekly CompanyStack competitor delta | Research | Yes | Done | Done week-0 |
| T009 | 2 | Marketing | Comparison pages: CH vs UKCI, Endole / Creditsafe / D&B alternatives | Marketing | Yes | In PR | Tip + #26 compare set |
| T010 | 2 | Marketing | Directory listing paste-packs (RapidAPI, awesome-lists, MCP indexes) | Marketing | Yes | Done | marketing/ACQUISITION_PASTE_PACKS.md |
| T011 | 2 | Marketing | Live directory submit — wait for domain | Marketing | No | Blocked | Owner domain |
| T012 | 2 | Marketing | UTM conventions for all listing/outbound links | Marketing | Yes | Done | marketing/UTM_CONVENTIONS.md |
| T013 | 2 | Product | Demote raw CH-proxy routes in homepage/docs | Engineering | Yes | Done | Tip homepage |
| T014 | 2 | Product | Deploy runbook one-pager for Owner promote | Engineering | Yes | Done | engineering/DEPLOY_RUNBOOK.md |
| T015 | 2 | Product | OpenAPI + llms.txt always match router | Engineering | Yes | Done | CI sync tests  |
| T016 | 2 | Product | Production /metrics path counters live + documented | Engineering | Yes | Done | Tip /metrics live |
| T017 | 2 | QA | Add /metrics to live probes | QA | Yes | Done | scripts/live-probes.mjs |
| T018 | 2 | QA | Block merge on honesty lint failure | QA | Yes | Done | CI honesty job |
| T019 | 2 | QA | Live probes + --strict post-deploy | QA | Yes | Done | scripts/live-probes.mjs |
| T020 | 2 | QA | Release checklist Go/No-Go discipline | QA | Yes | Done | Done doc |
| T021 | 2 | Research | Facilitator options memo refresh | Research | Yes | Done | Done v0 |
| T022 | 2 | Research | GDPR network checklist maintain Pass/Fail | Research | Yes | Done | research/GDPR_NETWORK_CHECKLIST.md (Fail until Owner) |
| T023 | 2 | Research | P0 keyword list with clusters for SEO | Research | Yes | Done | research/KEYWORDS_P0.md |
| T024 | 3 | Marketing | Acquisition listings UTM-tagged URL examples | Marketing | Yes | Done | marketing/ACQUISITION_LISTINGS.md |
| T025 | 3 | Marketing | Agent tool-definition snippet pack for READMEs | Marketing | Yes | Done | marketing/AGENT_TOOL_SNIPPETS.md  |
| T026 | 3 | Marketing | Dev.to / Hashnode technical article draft | Marketing | Yes | Done | marketing/DEVTO_ARTICLE_DRAFT.md (publish after tip deploy) |
| T027 | 3 | Marketing | Homepage message hierarchy audit vs ICP | Marketing | Yes | Done | marketing/HOMEPAGE_ICP_AUDIT.md  |
| T028 | 3 | Product | CSP-safe Cloudflare Web Analytics beacon hook (token placeholder) | Engineering | Yes | In PR | Code in #25; zone WA collecting; Worker secret still Owner |
| T029 | 3 | Product | Feature-flag scaffold for future payments (off by default) | Engineering | Yes | Done | engineering/PAYMENTS_FLAG.md |
| T030 | 3 | Product | Per-request upstream call budget dashboards via /metrics | Engineering | Yes | Done | /metrics upstream.* by pathname |
| T031 | 3 | Product | Usage analytics: durable counters design (no PII) | Engineering | Yes | Done | engineering/DURABLE_COUNTERS_DESIGN.md |
| T032 | 3 | QA | Changes endpoint contract tests maintain | QA | Yes | Done | Tip + tests |
| T033 | 3 | QA | Document known unverified live cases from handover | QA | Yes | Done | qa/UNVERIFIED_LIVE_CASES.md |
| T034 | 3 | QA | Flag coverage: churn, charges, name change | QA | Yes | Done | Tip + tests |
| T035 | 3 | QA | Strike-off / Gazette live verification pack | QA | Yes | Done | qa/STRIKE_OFF_VERIFICATION.md |
| T036 | 3 | Research | Domain fork A/B recommendation pack | Research | Yes | Done | research/DOMAIN_FORK_AB.md  |
| T037 | 3 | Research | MCP marketplace landscape note | Research | Yes | Done | research/MCP_MARKETPLACE.md  |
| T038 | 3 | Research | SERP spot-check P0 keywords (manual) | Research | Yes | Done | research/SERP_SPOTCHECK.md  |
| T039 | 3 | Research | Search Console setup checklist (post-domain) | Research | Yes | Blocked | Blocked domain |
| T040 | 4 | Marketing | Guide: how agents should call changes endpoint | Marketing | Yes | Done | marketing/CHANGES_AGENT_GUIDE.md + lander  |
| T041 | 4 | Marketing | Launch narrative for Show HN (honest beta) | Marketing | Yes | Done | marketing/SHOW_HN_NARRATIVE.md  |
| T042 | 4 | Marketing | Next 10 SEO briefs from P0 keywords | Marketing | Yes | Done | marketing/SEO_BRIEFS_NEXT10.md  |
| T043 | 4 | Marketing | Programmatic /company/{n} SEO policy draft | Marketing | Yes | Done | marketing/PROGRAMMATIC_COMPANY_SEO.md  |
| T044 | 4 | Product | Cache-Control tuning for HTML landers vs API JSON | Engineering | Yes | Done | landers max-age 3600  |
| T045 | 4 | Product | MCP server wrapper for risk + changes | Engineering | Yes | Done | mcp/server.mjs + README + test |
| T046 | 4 | Product | Rate-limit design doc + stub headers (implement after domain) | Engineering | Yes | Done | design + X-UKCI-Client-RateLimit stub |
| T047 | 4 | Product | Robots/sitemap keep host-agnostic as landers grow | Engineering | Yes | Done | Tip; grows with #26 |
| T048 | 4 | QA | Metrics disclaimer test (no PII in /metrics) | QA | Yes | Done | tests/metrics.test.ts  |
| T049 | 4 | QA | OpenAPI↔router drift test keep failing closed | QA | Yes | Done | qa/OPENAPI_ROUTER_DRIFT.md |
| T050 | 4 | QA | Upstream 429/502/504 mapping tests | QA | Yes | Done | qa/UPSTREAM_ERROR_MAPPING.md |
| T051 | 4 | QA | XSS / CSV formula injection suites keep green | QA | Yes | Done | tests/http.test.ts |
| T052 | 4 | Research | Accounts filing coverage research for financials SKU | Research | Yes | Done | research/FINANCIALS_COVERAGE.md  |
| T053 | 4 | Research | CH API quota / rate-limit public docs digest | Research | Yes | Done | research/CH_QUOTA_DIGEST.md  |
| T054 | 4 | Research | Pricing hypothesis sensitivity table | Research | Yes | Done | research/PRICING_HYPOTHESES.md |
| T055 | 5 | Marketing | Email waitlist copy — reject until domain/email stack | Marketing | Yes | Parked | Park |
| T056 | 5 | Marketing | Product Hunt draft (hold publish) | Marketing | Yes | Done | marketing/PRODUCT_HUNT_DRAFT.md  |
| T057 | 5 | Marketing | Screenshot/GIF demo storyboard | Marketing | Yes | Done | marketing/DEMO_STORYBOARD.md |
| T058 | 5 | Product | Batch /v1 risk semantics contract tests | Engineering | Yes | Done | tests/batch-risk-contract.test.ts |
| T059 | 5 | Product | Changelog discipline on every contract PR | Engineering | Yes | Done | changelog-check + CI |
| T060 | 5 | Product | Homepage performance: shrink demo JS | Engineering | Yes | Done | Compact APP_JS (textContent-only) |
| T061 | 5 | Product | Improve error messages for invalid since= on changes | Engineering | Yes | Done | Done on Wave 1 |
| T062 | 5 | QA | Nightly probe schedule docs | QA | Yes | Done | qa/NIGHTLY_PROBES.md  |
| T063 | 5 | QA | Payment E2E design (execute when unlocked) | QA | Yes | Done | qa/PAYMENT_E2E_DESIGN.md |
| T064 | 5 | QA | Probe flakiness budget / retries | QA | Yes | Done | qa/PROBE_FLAKINESS.md  |
| T065 | 5 | Research | Competitor MCP feature matrix update | Research | Yes | Done | research/MCP_FEATURE_MATRIX.md  |
| T066 | 5 | Research | UK KYB buyer interview script | Research | Yes | Done | research/KYB_INTERVIEW_SCRIPT.md  |
| T067 | 5 | Research | x402 ecosystem maturity watch | Research | Yes | Done | research/X402_WATCH.md  |
| T068 | 6 | Marketing | Competitor claim rebuttal snippets | Marketing | Yes | Done | marketing/CLAIM_REBUTTALS.md  |
| T069 | 6 | Marketing | Partner embed one-pager | Marketing | Yes | Done | marketing/PARTNER_EMBED.md |
| T070 | 6 | Marketing | llms.txt human-readable marketing pass | Marketing | Yes | Done | Why/start-here sections |
| T071 | 6 | Product | KV shared cache spike (free tier) design | Engineering | Yes | Done | engineering/KV_SHARED_CACHE_DESIGN.md |
| T072 | 6 | Product | Signed poll watchlist token prototype (no webhooks) | Engineering | Yes | Done | src/lib/watchlist-token.ts + tests |
| T073 | 6 | Product | Status JSON endpoint for uptime badges | Engineering | Yes | Done | GET /status  |
| T074 | 6 | QA | Honesty crawl of landers after each SEO PR | QA | Yes | Done | honesty-lint scans marketing/research/qa  |
| T075 | 6 | QA | Load/chaos under CH 429 simulation | QA | Yes | Done | tests/chaos-429.test.ts |
| T076 | 6 | QA | Preview vs prod probe matrix | QA | Yes | Done | qa/PREVIEW_PROD_MATRIX.md  |
| T077 | 6 | Research | IE/FR expansion feasibility — after UK works | Research | Yes | Parked | Park |
| T078 | 6 | Research | Legal disclaimer review vs OGL | Research | Yes | Done | research/OGL_DISCLAIMER_REVIEW.md |
| T079 | 6 | Research | OpenCorporates overlap analysis | Research | Yes | Done | research/OPENCORPORATES_OVERLAP.md |
| T080 | 7 | Marketing | Case-study template (synthetic) | Marketing | Yes | Done | marketing/CASE_STUDY_TEMPLATE.md |
| T081 | 7 | Marketing | Social thread drafts (X/LinkedIn) without payment claims | Marketing | Yes | Done | marketing/SOCIAL_THREAD_DRAFTS.md |
| T082 | 7 | Product | /v1/company/financials accounts-distress spike plan | Engineering | Yes | Done | engineering/FINANCIALS_SPIKE_PLAN.md |
| T083 | 7 | Product | /v1/company/network design after GDPR pass | Engineering | Yes | Todo | Blocked — checklist Fail until Owner Pass |
| T084 | 7 | Product | /v1/company/ownership PSC chain spike plan | Engineering | Yes | Done | engineering/OWNERSHIP_SPIKE_PLAN.md |
| T085 | 7 | QA | Accessibility smoke on homepage | QA | Yes | Done | tests/a11y-home.test.ts + home fixes |
| T086 | 7 | QA | PR template requires Quality evidence | QA | Yes | Done | .github PR template |
| T087 | 7 | Research | Academic/open datasets for distress signals | Research | Yes | Done | research/DISTRESS_DATASETS.md |
| T088 | 7 | Research | Browser vs agent traffic hypothesis note | Research | Yes | Done | research/BROWSER_VS_AGENT_TRAFFIC.md |
| T089 | 8 | Marketing | 404/pricing honest microcopy review | Marketing | Yes | Done | payments_not_available code |
| T090 | 8 | Marketing | Brand voice guide (short) | Marketing | Yes | Done | marketing/BRAND_VOICE.md |
| T091 | 8 | Product | TypeScript strictness / dead route audit | Engineering | Yes | Done | stricter tsconfig + TS_DEAD_ROUTE_AUDIT |
| T092 | 8 | Product | Wrangler preview environment docs in CI | Engineering | Yes | Done | preview:dry + WRANGLER_PREVIEW.md |
| T093 | 8 | Product | npm audit cleanup for devDependencies | Engineering | Yes | Done | vitest 5; npm audit 0 |
| T094 | 8 | QA | Visual regression screenshots refresh | QA | Yes | Done | PR #19; refresh after #26 deploy |
| T095 | 8 | Research | Patent/trademark watch — low priority | Research | Yes | Parked | Park |
| T096 | 9 | Marketing | Paid ads tests | Marketing | No | Blocked | Owner billing |
| T097 | 9 | Product | Demo server parity with new routes | Engineering | Yes | Done | tests/demo-parity.test.ts |
| T098 | 9 | Product | ETag / conditional request support for static pages | Engineering | Yes | Done | weak ETag + If-None-Match |
| T099 | 9 | QA | Pen-test vendor — Owner billing if ever | QA | No | Blocked | Owner billing |
| T100 | 10 | Product | Internationalisation stubs — reject (non-goal) | Engineering | Yes | Parked | Park |

### Growth maintenance (beyond T100 — Continuous queue)

| Queue # | Task | Owner | Auto | Status |
|---|---|---|---|---|
| 65+ | Filing-changes + product-overview landers; related nav | Eng+Mkt | Yes | Merged #25 |
| 66+ | WA weekly read SOP | Eng+Mkt | Yes | Done `engineering/WA_WEEKLY_READ.md` |
| 67+ | Roadmap Growth wave G-01…G-08 | CEO | Yes | Active — deploy soft-block |
| 71–73 | Counterparty + KYB landers; Hashnode draft | Eng+Mkt | Yes | In PR #26 |
| 75+ | Monitoring + invoice SEO guides; LinkedIn launch draft | Eng+Mkt | Yes | In PR #26 |
| — | Live directory / HN / PH submit | Marketing | No | After tip deploy (+ prefer apex) |
| — | Strict probes + `/metrics` on api. | QA | Yes | Blocked (Owner deploy) |

## By department

### Product

| ID | ROI | Task | Owner | Auto | Status |
|---|---|---|---|---|---|
| T003 | 1 | Keep /v1/company/risk liquidation invariant rock-solid | Engineering | Yes | Done |
| T004 | 1 | Merge & deploy Wave 1 changes + metrics + SEO landers | Engineering | Yes | In PR |
| T013 | 2 | Demote raw CH-proxy routes in homepage/docs | Engineering | Yes | In PR |
| T014 | 2 | Deploy runbook one-pager for Owner promote | Engineering | Yes | Done |
| T015 | 2 | OpenAPI + llms.txt always match router | Engineering | Yes | Done | CI sync tests
| T016 | 2 | Production /metrics path counters live + documented | Engineering | Yes | In PR |
| T028 | 3 | CSP-safe Cloudflare Web Analytics beacon hook (token placeholder) | Engineering | Yes | Done | Code shipped; Owner secret optional |
| T029 | 3 | Feature-flag scaffold for future payments (off by default) | Engineering | Yes | Done |
| T030 | 3 | Per-request upstream call budget dashboards via /metrics | Engineering | Yes | Done | /metrics upstream block |
| T031 | 3 | Usage analytics: durable counters design (no PII) | Engineering | Yes | Done | engineering/DURABLE_COUNTERS_DESIGN.md |
| T044 | 4 | Cache-Control tuning for HTML landers vs API JSON | Engineering | Yes | Done | landers max-age 3600
| T045 | 4 | MCP server wrapper for risk + changes | Engineering | Yes | Done | mcp/server.mjs
| T046 | 4 | Rate-limit design doc + stub headers (implement after domain) | Engineering | Yes | Done | design + stub header |
| T047 | 4 | Robots/sitemap keep host-agnostic as landers grow | Engineering | Yes | In PR |
| T058 | 5 | Batch /v1 risk semantics contract tests | Engineering | Yes | Done | tests/batch-risk-contract.test.ts |
| T059 | 5 | Changelog discipline on every contract PR | Engineering | Yes | Done | changelog-check + CI |
| T060 | 5 | Homepage performance: shrink demo JS | Engineering | Yes | Done | Compact APP_JS |
| T061 | 5 | Improve error messages for invalid since= on changes | Engineering | Yes | Done |
| T071 | 6 | KV shared cache spike (free tier) design | Engineering | Yes | Done | engineering/KV_SHARED_CACHE_DESIGN.md |
| T072 | 6 | Signed poll watchlist token prototype (no webhooks) | Engineering | Yes | Done | src/lib/watchlist-token.ts |
| T073 | 6 | Status JSON endpoint for uptime badges | Engineering | Yes | Done | GET /status
| T082 | 7 | /v1/company/financials accounts-distress spike plan | Engineering | Yes | Done | engineering/FINANCIALS_SPIKE_PLAN.md |
| T083 | 7 | /v1/company/network design after GDPR pass | Engineering | Yes | Todo |
| T084 | 7 | /v1/company/ownership PSC chain spike plan | Engineering | Yes | Done | engineering/OWNERSHIP_SPIKE_PLAN.md |
| T091 | 8 | TypeScript strictness / dead route audit | Engineering | Yes | Done | stricter tsconfig + audit doc |
| T092 | 8 | Wrangler preview environment docs in CI | Engineering | Yes | Done | preview:dry + WRANGLER_PREVIEW.md |
| T093 | 8 | npm audit cleanup for devDependencies | Engineering | Yes | Done | vitest 5; audit 0 |
| T097 | 9 | Demo server parity with new routes | Engineering | Yes | Done | tests/demo-parity.test.ts |
| T098 | 9 | ETag / conditional request support for static pages | Engineering | Yes | Done | weak ETag + 304 |
| T100 | 10 | Internationalisation stubs — reject (non-goal) | Engineering | Yes | Parked |

### Marketing

| ID | ROI | Task | Owner | Auto | Status |
|---|---|---|---|---|---|
| T001 | 1 | Maintain payment-honest ICP freeze | Marketing | Yes | Done |
| T002 | 1 | Ship host-agnostic SEO landers to production (CTA to risk/changes) | Marketing | Yes | Done |
| T009 | 2 | Comparison pages: CH vs UKCI, Endole alternative copy refresh | Marketing | Yes | In PR |
| T010 | 2 | Directory listing paste-packs (RapidAPI, awesome-lists, MCP indexes) | Marketing | Yes | Done |
| T011 | 2 | Live directory submit — wait for domain | Marketing | No | Blocked |
| T012 | 2 | UTM conventions for all listing/outbound links | Marketing | Yes | Done |
| T024 | 3 | Acquisition listings UTM-tagged URL examples | Marketing | Yes | Done |
| T025 | 3 | Agent tool-definition snippet pack for READMEs | Marketing | Yes | Done | marketing/AGENT_TOOL_SNIPPETS.md
| T026 | 3 | Dev.to / Hashnode technical article draft | Marketing | Yes | Done |
| T027 | 3 | Homepage message hierarchy audit vs ICP | Marketing | Yes | Done | marketing/HOMEPAGE_ICP_AUDIT.md
| T040 | 4 | Guide: how agents should call changes endpoint | Marketing | Yes | Done | marketing/CHANGES_AGENT_GUIDE.md + lander
| T041 | 4 | Launch narrative for Show HN (honest beta) | Marketing | Yes | Done | marketing/SHOW_HN_NARRATIVE.md
| T042 | 4 | Next 10 SEO briefs from P0 keywords | Marketing | Yes | Done | marketing/SEO_BRIEFS_NEXT10.md
| T043 | 4 | Programmatic /company/{n} SEO policy draft | Marketing | Yes | Done | marketing/PROGRAMMATIC_COMPANY_SEO.md
| T055 | 5 | Email waitlist copy — reject until domain/email stack | Marketing | Yes | Parked |
| T056 | 5 | Product Hunt draft (hold publish) | Marketing | Yes | Done | marketing/PRODUCT_HUNT_DRAFT.md
| T057 | 5 | Screenshot/GIF demo storyboard | Marketing | Yes | Done | marketing/DEMO_STORYBOARD.md |
| T068 | 6 | Competitor claim rebuttal snippets | Marketing | Yes | Done | marketing/CLAIM_REBUTTALS.md
| T069 | 6 | Partner embed one-pager | Marketing | Yes | Done | marketing/PARTNER_EMBED.md |
| T070 | 6 | llms.txt human-readable marketing pass | Marketing | Yes | Done | Why/start-here sections |
| T080 | 7 | Case-study template (synthetic) | Marketing | Yes | Done | marketing/CASE_STUDY_TEMPLATE.md |
| T081 | 7 | Social thread drafts (X/LinkedIn) without payment claims | Marketing | Yes | Done | marketing/SOCIAL_THREAD_DRAFTS.md |
| T089 | 8 | 404/pricing honest microcopy review | Marketing | Yes | Done | payments_not_available |
| T090 | 8 | Brand voice guide (short) | Marketing | Yes | Done | marketing/BRAND_VOICE.md |
| T096 | 9 | Paid ads tests | Marketing | No | Blocked |

### Research

| ID | ROI | Task | Owner | Auto | Status |
|---|---|---|---|---|---|
| T008 | 1 | Weekly CompanyStack competitor delta | Research | Yes | Done |
| T021 | 2 | Facilitator options memo refresh | Research | Yes | Done |
| T022 | 2 | GDPR network checklist maintain Pass/Fail | Research | Yes | Done |
| T023 | 2 | P0 keyword list with clusters for SEO | Research | Yes | Done |
| T036 | 3 | Domain fork A/B recommendation pack | Research | Yes | Done | research/DOMAIN_FORK_AB.md
| T037 | 3 | MCP marketplace landscape note | Research | Yes | Done | research/MCP_MARKETPLACE.md
| T038 | 3 | SERP spot-check P0 keywords (manual) | Research | Yes | Done | research/SERP_SPOTCHECK.md
| T039 | 3 | Search Console setup checklist (post-domain) | Research | Yes | Blocked |
| T052 | 4 | Accounts filing coverage research for financials SKU | Research | Yes | Done | research/FINANCIALS_COVERAGE.md
| T053 | 4 | CH API quota / rate-limit public docs digest | Research | Yes | Done | research/CH_QUOTA_DIGEST.md
| T054 | 4 | Pricing hypothesis sensitivity table | Research | Yes | Done |
| T065 | 5 | Competitor MCP feature matrix update | Research | Yes | Done | research/MCP_FEATURE_MATRIX.md
| T066 | 5 | UK KYB buyer interview script | Research | Yes | Done | research/KYB_INTERVIEW_SCRIPT.md
| T067 | 5 | x402 ecosystem maturity watch | Research | Yes | Done | research/X402_WATCH.md
| T077 | 6 | IE/FR expansion feasibility — after UK works | Research | Yes | Parked |
| T078 | 6 | Legal disclaimer review vs OGL | Research | Yes | Done | research/OGL_DISCLAIMER_REVIEW.md |
| T079 | 6 | OpenCorporates overlap analysis | Research | Yes | Done | research/OPENCORPORATES_OVERLAP.md |
| T087 | 7 | Academic/open datasets for distress signals | Research | Yes | Done | research/DISTRESS_DATASETS.md |
| T088 | 7 | Browser vs agent traffic hypothesis note | Research | Yes | Done | research/BROWSER_VS_AGENT_TRAFFIC.md |
| T095 | 8 | Patent/trademark watch — low priority | Research | Yes | Parked |

### QA

| ID | ROI | Task | Owner | Auto | Status |
|---|---|---|---|---|---|
| T005 | 1 | CI green gate on every PR | QA | Yes | In PR |
| T006 | 1 | Honesty lint in CI | QA | Yes | In PR |
| T007 | 1 | Liquidation never Proceed regression pack | QA | Yes | Done |
| T017 | 2 | Add /metrics to live probes | QA | Yes | Done |
| T018 | 2 | Block merge on honesty lint failure | QA | Yes | In PR |
| T019 | 2 | Live probes + --strict post-deploy | QA | Yes | In PR |
| T020 | 2 | Release checklist Go/No-Go discipline | QA | Yes | Done |
| T032 | 3 | Changes endpoint contract tests maintain | QA | Yes | In PR |
| T033 | 3 | Document known unverified live cases from handover | QA | Yes | Done |
| T034 | 3 | Flag coverage: churn, charges, name change | QA | Yes | In PR |
| T035 | 3 | Strike-off / Gazette live verification pack | QA | Yes | Done |
| T048 | 4 | Metrics disclaimer test (no PII in /metrics) | QA | Yes | Done | tests/metrics.test.ts
| T049 | 4 | OpenAPI↔router drift test keep failing closed | QA | Yes | Done | qa/OPENAPI_ROUTER_DRIFT.md |
| T050 | 4 | Upstream 429/502/504 mapping tests | QA | Yes | Done | qa/UPSTREAM_ERROR_MAPPING.md |
| T051 | 4 | XSS / CSV formula injection suites keep green | QA | Yes | Done | tests/http.test.ts |
| T062 | 5 | Nightly probe schedule docs | QA | Yes | Done | qa/NIGHTLY_PROBES.md
| T063 | 5 | Payment E2E design (execute when unlocked) | QA | Yes | Todo |
| T064 | 5 | Probe flakiness budget / retries | QA | Yes | Done | qa/PROBE_FLAKINESS.md
| T074 | 6 | Honesty crawl of landers after each SEO PR | QA | Yes | Done | honesty-lint scans marketing/research/qa
| T075 | 6 | Load/chaos under CH 429 simulation | QA | Yes | Done | tests/chaos-429.test.ts |
| T076 | 6 | Preview vs prod probe matrix | QA | Yes | Done | qa/PREVIEW_PROD_MATRIX.md
| T085 | 7 | Accessibility smoke on homepage | QA | Yes | Done | tests/a11y-home.test.ts |
| T086 | 7 | PR template requires Quality evidence | QA | Yes | In PR |
| T094 | 8 | Visual regression screenshots refresh | QA | Yes | Done | PR #19; refresh after #26 deploy |
| T099 | 9 | Pen-test vendor — Owner billing if ever | QA | No | Blocked |

## Autonomous progress queue (Auto=Yes, Status≠Blocked/Parked)

CEO works top ROI first. Owner-gated rows are skipped.

| Order | ID | ROI | Dept | Task |
|---|---|---|---|---|
| 1 | T010 | 2 | Marketing | Directory listing paste-packs (RapidAPI, awesome-lists, MCP indexes) |
| 2 | T012 | 2 | Marketing | UTM conventions for all listing/outbound links |
| 3 | T014 | 2 | Product | Deploy runbook one-pager for Owner promote |
| 4 | T015 | 2 | Product | OpenAPI + llms.txt always match router |
| 5 | T017 | 2 | QA | Add /metrics to live probes |
| 6 | T023 | 2 | Research | P0 keyword list with clusters for SEO |
| 7 | T024 | 3 | Marketing | Acquisition listings UTM-tagged URL examples |
| 8 | T025 | 3 | Marketing | Agent tool-definition snippet pack for READMEs |
| 9 | T026 | 3 | Marketing | Dev.to / Hashnode technical article draft |
| 10 | T027 | 3 | Marketing | Homepage message hierarchy audit vs ICP |
| 11 | T028 | 3 | Product | CSP-safe Cloudflare Web Analytics beacon hook (token placeholder) |
| 12 | T029 | 3 | Product | Feature-flag scaffold for future payments (off by default) |
| 13 | T030 | 3 | Product | Per-request upstream call budget dashboards via /metrics |
| 14 | T031 | 3 | Product | Usage analytics: durable counters design (no PII) |
| 15 | T033 | 3 | QA | Document known unverified live cases from handover |
| 16 | T035 | 3 | QA | Strike-off / Gazette live verification pack |
| 17 | T036 | 3 | Research | Domain fork A/B recommendation pack |
| 18 | T037 | 3 | Research | MCP marketplace landscape note |
| 19 | T038 | 3 | Research | SERP spot-check P0 keywords (manual) |
| 20 | T040 | 4 | Marketing | Guide: how agents should call changes endpoint |
| 21 | T041 | 4 | Marketing | Launch narrative for Show HN (honest beta) |
| 22 | T042 | 4 | Marketing | Next 10 SEO briefs from P0 keywords |
| 23 | T043 | 4 | Marketing | Programmatic /company/{n} SEO policy draft |
| 24 | T044 | 4 | Product | Cache-Control tuning for HTML landers vs API JSON |
| 25 | T045 | 4 | Product | MCP server wrapper for risk + changes |
