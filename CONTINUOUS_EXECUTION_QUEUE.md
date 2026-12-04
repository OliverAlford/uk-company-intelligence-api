# Continuous execution queue

**Issued:** 3 December 2026 (Europe/London)  
**Rule:** Execute everything with Auto=Yes under [`AUTONOMOUS_EXECUTION_POLICY.md`](./AUTONOMOUS_EXECUTION_POLICY.md). Do not wait for Owner unless §3 gated.  
**Sources:** [`ROADMAP.md`](./ROADMAP.md) · [`BACKLOG_100.md`](./BACKLOG_100.md) · dept folders  

## Hard stop (Owner / review)

| Item | Why |
|---|---|
| Merge open green PRs (#15–#22+) into `main` | Human/reviewer merge (agents cannot merge) |
| Production `wrangler deploy` | Promote after merge |
| Pricing, x402, DNS purchase/bind, secrets, billing, WA token value | Owner §3 |
| Live brand directory submit | After DNS bind (`ukcompanyintelligence.com` purchased) |
| Automerge token + Allow auto-merge | Owner settings (workflow no-ops without) |

## Active queue (Auto) — ordered by ROI then dept

| Q# | ID | Dept | Assignee | Task | Status |
|---|---|---|---|---|---|
| 1 | T073 | Product | Engineering | `/status` uptime JSON endpoint | Done (this PR) |
| 2 | T044 | Product | Engineering | Cache-Control: longer HTML landers, API stays short/no-store | Done (this PR) |
| 3 | SEO | Product+Mkt | Engineering | Ship next SEO briefs as landers (confirmation statement, monitoring) | Done (this PR) |
| 4 | T031 | Product | Engineering | Durable counters design (no PII) | Done (this PR) |
| 5 | T041 | Marketing | Marketing | Show HN honest-beta narrative | Done (this PR) |
| 6 | T043 | Marketing | Marketing | Programmatic `/company/{n}` SEO policy | Done (this PR) |
| 7 | T056 | Marketing | Marketing | Product Hunt draft (hold publish) | Done (this PR) |
| 8 | T068 | Marketing | Marketing | Competitor claim rebuttal snippets | Done (this PR) |
| 9 | T038 | Research | Research | SERP spot-check P0 keywords | Done (this PR) |
| 10 | T052 | Research | Research | Accounts filing coverage for financials SKU | Done (this PR) |
| 11 | T065 | Research | Research | Competitor MCP feature matrix | Done (this PR) |
| 12 | T066 | Research | Research | UK KYB buyer interview script | Done (this PR) |
| 13 | T067 | Research | Research | x402 ecosystem maturity watch | Done (this PR) |
| 14 | T063 | QA | QA | Payment E2E design (prep only) | Done (this PR) |
| 15 | T064 | QA | QA | Probe flakiness budget / retries | Done (this PR) |
| 16 | T076 | QA | QA | Preview vs prod probe matrix | Done (this PR) |
| 17 | T074 | QA | QA | Expand honesty lint to marketing/ + research/ | Done (this PR) |
| 18 | T045 | Product | Engineering | MCP server wrapper | Done (scaffold `mcp/server.mjs` + test) |
| 19 | T060 | Product | Engineering | Shrink demo JS | Done (~6.4KB → ~5.3KB source) |
| 20 | T058 | Product | Engineering | Batch risk contract tests | Done (`tests/batch-risk-contract.test.ts`) |
| 21 | T059 | Product | Engineering | Changelog discipline on contract PRs | Done (`changelog-check` + CI job) |
| 22 | T071 | Product | Engineering | KV shared cache spike (free tier) design | Done (`engineering/KV_SHARED_CACHE_DESIGN.md`) |
| 23 | T072 | Product | Engineering | Signed poll watchlist token prototype | Done (lib + tests; no HTTP route) |
| 24 | T046 | Product | Engineering | Rate-limit headers stub | Done (`X-UKCI-Client-RateLimit: not_enforced`) |
| 25 | T082 | Product | Engineering | Financials accounts-distress spike plan | Done (`engineering/FINANCIALS_SPIKE_PLAN.md`) |
| 26 | T084 | Product | Engineering | Ownership PSC chain spike plan | Done (`engineering/OWNERSHIP_SPIKE_PLAN.md`) |
| 27 | T091 | Product | Engineering | TypeScript strictness / dead route audit | Done (stricter tsconfig + audit doc) |
| 28 | T030 | Product | Engineering | Upstream call budget via /metrics | Done (`upstream` block on /metrics) |
| 29 | T097 | Product | Engineering | Demo server parity with new routes | Done (parity test + doc) |
| 30 | T098 | Product | Engineering | ETag / conditional request support for static pages | Done (weak ETag + 304) |
| 31 | T093 | Product | Engineering | npm audit cleanup for devDependencies | Done (vitest 5 + wrangler; 0 vulns) |
| 32 | T070 | Marketing | Marketing | llms.txt human-readable marketing pass | Done |
| 33 | T085 | QA | QA | Accessibility smoke on homepage | Done (fixes + `tests/a11y-home.test.ts`) |
| 34 | T057 | Marketing | Marketing | Screenshot/GIF demo storyboard | Done (`marketing/DEMO_STORYBOARD.md`) |
| 35 | T078 | Research | Research | Legal disclaimer review vs OGL | Done (`research/OGL_DISCLAIMER_REVIEW.md`) |
| 36 | T069 | Marketing | Marketing | Partner embed one-pager | Done (`marketing/PARTNER_EMBED.md`) |
| 37 | T090 | Marketing | Marketing | Brand voice guide (short) | Done (`marketing/BRAND_VOICE.md`) |
| 38 | T088 | Research | Research | Browser vs agent traffic hypothesis | Done (`research/BROWSER_VS_AGENT_TRAFFIC.md`) |
| 39 | T080 | Marketing | Marketing | Case-study template (synthetic) | Done (`marketing/CASE_STUDY_TEMPLATE.md`) |
| 40 | T081 | Marketing | Marketing | Social thread drafts (no payment claims) | Done (`marketing/SOCIAL_THREAD_DRAFTS.md`) |
| 41 | T087 | Research | Research | Academic/open datasets for distress signals | Done (`research/DISTRESS_DATASETS.md`) |
| 42 | T089 | Marketing | Marketing | 404/pricing honest microcopy review | Done (`payments_not_available` + doc) |
| 43 | T075 | QA | QA | Load/chaos under CH 429 simulation | Done (`tests/chaos-429.test.ts`) |
| 44 | T092 | Product | Engineering | Wrangler preview environment docs in CI | Done (`preview:dry` + WRANGLER_PREVIEW.md) |
| 45 | T049 | QA | QA | OpenAPI↔router drift keep failing closed | Done (`qa/OPENAPI_ROUTER_DRIFT.md`) |
| 46 | T050 | QA | QA | Upstream 429/502/504 mapping tests | Done (mapping doc + changes 429 case) |
| 47 | T079 | Research | Research | OpenCorporates overlap analysis | Done (`research/OPENCORPORATES_OVERLAP.md`) |
| 48 | T051 | QA | QA | XSS / CSV formula injection suites keep green | Done (PR #19) |
| 49 | T094 | QA | QA | Visual regression screenshots refresh | Done (PR #19; live shots after deploy) |
| 50 | T028 | Product | Engineering | WA beacon hook (token placeholder only) | Next / soft-block on Owner token |
| 51 | DOM | Research+CEO | Research | Domain strategy + cutover pack (DNS/CF/WA/GSC/migration) | Done; retargeted to `.com` purchased |
| 52 | AUTO | Engineering | Engineering | Automerge policy + workflow (no-op without token) | Done (this PR) |
| 53 | MKT | Marketing | Marketing | Brand URL templates for `ukcompanyintelligence.com` | Done (purchased; bind pending) |
| 53b | DOM | CEO | Research | CF / Analytics / GSC checklists + priority matrix | Done (this commit) |
| 54 | SEO | Product | Engineering | Lander dual CTA (risk + changes) | Done (this PR) |
| 55 | T095 | Product | Engineering | Absolute sitemap locs when brand host live | Blocked (§3 cutover) |
| 56 | T096 | Marketing | Marketing | Switch live UTM base post-cutover | Blocked (§3) |
| 57 | T099 | Product | Engineering | OpenAPI/llms base URL swap on migration day | Blocked (§3) |
| 58 | SEO | Marketing+Eng | Engineering | Next SEO lander from KEYWORDS_P0 gap | Next |
| 59 | QA | QA | QA | Expand lander a11y smoke (CTA group) | Next |
| 60 | Research | Research | Research | Post-cutover SERP spot-check plan (brand host) | Next |

## Loop

1. Pick next `Todo`/`Doing` Auto row  
2. Implement on branch → CI → push PR  
3. Update `BACKLOG_100` + this queue  
4. Stop only at Hard stop table  

## Blocked for Owner (not in active queue)

Live WA beacon token, domain bind, payment enablement, merge/deploy of Wave stack.
