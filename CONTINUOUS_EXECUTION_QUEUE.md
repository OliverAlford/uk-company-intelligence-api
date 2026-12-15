# Continuous execution queue

**Issued:** 3 December 2026 (Europe/London)  
**Rule:** Execute everything with Auto=Yes under [`AUTONOMOUS_EXECUTION_POLICY.md`](./AUTONOMOUS_EXECUTION_POLICY.md). Do not wait for Owner unless §3 gated.  
**Sources:** [`ROADMAP.md`](./ROADMAP.md) · [`BACKLOG_100.md`](./BACKLOG_100.md) · dept folders  

## Hard stop (Owner / review)

| Item | Why |
|---|---|
| Search Console verify + sitemap | Owner Google — post-launch #1 now (apex live) |
| `CF_WEB_ANALYTICS_TOKEN` + redeploy | HTML beacon — post-launch #2 |
| Live Dev.to / directory / HN / PH publish | Owner accounts — post-launch #3 (prefer apex URLs) |
| Pricing, x402 | Owner §3 |
| Allow auto-merge + AUTOMERGE_TOKEN | Owner settings |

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
| 50 | T028 | Product | Engineering | WA beacon via `CF_WEB_ANALYTICS_TOKEN` | Done code; Owner secret optional |
| 51 | SEO | Marketing+Eng | Engineering | Gazette + agent-onboarding + free risk-layer landers + dual CTAs | Done (this PR) |
| 52 | QA | QA | QA | Lander a11y smoke (CTA group) | Done (this PR) |
| 53 | Research | Research | Research | Post-cutover SERP spot-check plan (`.com`) | Done (this PR) |
| 54 | T095 | Product | Engineering | Absolute sitemap locs (host-aware) | Done (this PR) |
| 55 | DOM | CEO | Research | Domain cutover ready (zone Active; host-aware Worker) | Done |
| 56 | AUTO | Engineering | Engineering | www→apex redirect + automerge no-op | Done |
| 57 | DOM | CEO | Research | Exact Active-zone implementation plan (bind/WA/GSC/refs) | Done (this commit) |
| 58 | SEO | Marketing+Eng | Engineering | Bulk vs verdict compare lander | Done |
| 59 | MKT | Marketing | Marketing | Flip live API base to api.ukcompanyintelligence.com | Done (this commit) |
| 60 | CEO | CEO | Research | Post-bind exec plan + top-10 ROI briefing | Done (this commit) |
| 61 | Eng | Engineering | Engineering | Measurement stack docs + api. probe guide | Done (this wake) |
| 62 | SEO | Marketing+Eng | Engineering | PSC limits + OpenAPI SEO landers | Done (this wake) |
| 63 | SEO | Marketing+Eng | Engineering | Beyond first-10: risk-API + MCP compare landers | Done |
| 64 | QA | QA | QA | Strict probes on api. after Owner deploy | Done (strict PASS post-deploy) |
| 65 | Growth | CEO | Research | Growth exec briefing + funnel (WA collecting) | Done |
| 66 | SEO | Marketing+Eng | Engineering | Filing-changes + product-overview landers + related nav | Done (this commit) |
| 67 | Analytics | Engineering | Engineering | WA weekly read SOP | Done |
| 68 | Product | Eng+Mkt | Engineering | Homepage workflows expand (8 entry points) | Done |
| 69 | QA | QA | QA | Lander a11y invariants across all SEO pages | Done |
| 70 | Mkt | Marketing | Marketing | Acquisition paste packs + Dev.to draft | Done (Owner publish) |
| 71 | SEO | Marketing+Eng | Engineering | Next SERP-gap lander (post WA weekly) | Done (counterparty + KYB guides) |
| 72 | QA | QA | QA | Strict probes + beacon grep after Owner deploy | Probes Done; beacon grep Blocked (secret) |
| 73 | Mkt | Marketing | Marketing | Hashnode article draft (hold publish) | Done (this PR) |
| 74 | CEO | Research | Research | Hard-stop: #25 merged; deploy is bottleneck | Done (this PR) |
| 75 | SEO | Marketing+Eng | Engineering | Next SERP-gap lander after deploy + WA weekly | Done (monitoring + invoice guides) |
| 76 | CEO | Research | Research | Post-launch execution plan (Owner priority order) | Done (this PR) |
| 77 | Product | Eng+Mkt | Engineering | Demo → convert: changes + OpenAPI + monitor links | Done (this PR) |
| 78 | Mkt | Marketing | Marketing | Acquisition packs: tip-live; Owner publish checklist | Done (this PR) |
| 79 | SEO | Marketing+Eng | Engineering | Next organic lander (post-GSC) | Done (AI agent check guide; GSC still Owner) |
| 80 | Research | Research | Research | Weekly competitor delta (post-launch) | Done (this wake) |
| 81 | Product | Eng+Mkt | Engineering | Homepage workflows + monitoring/agent guides | Done (this wake) |
| 82 | SEO | Marketing+Eng | Engineering | Next organic lander after Owner GSC/apex | Done (apex live; Show HN tip-ready) |
| 83 | DOM | Eng+Research | Research | Verify apex/www live; flip post-launch hard-stops | Done (this wake) |
| 84 | Mkt | Marketing | Marketing | Brand/UTM/Show HN prefer apex host | Done (this wake) |
| 85 | SEO | Marketing+Eng | Engineering | Next organic lander / conversion after GSC | Done (related-nav + X draft + GSC checklist) |
| 86 | Research | Research | Research | GSC apex-ready checklist | Done (this wake) |
| 87 | Mkt | Marketing | Marketing | X launch post + UTM apex conventions | Done (this wake) |
| 88 | SEO | Marketing+Eng | Engineering | Next conversion/organic after Owner GSC/publish | Done (dissolved + director + webhook landers) |
| 89 | Mkt | Marketing | Marketing | Wave-3 SEO briefs recorded | Done (this wake) |
| 90 | Product | Eng+Mkt | Engineering | Homepage workflows → wave-3 landers | Done (this wake) |
| 91 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (charges + office landers + demo agent link) |
| 92 | QA | QA | QA | Live probes: sample lander + strict sitemap wave-3 | Done (this wake) |
| 93 | Research | Research | Research | SERP post-cutover refresh (apex live + wave-3) | Done (this wake) |
| 94 | Mkt | Marketing | Marketing | IndieHackers/Reddit paste pack | Done (this wake) |
| 95 | SEO | Marketing+Eng | Engineering | Next organic/conversion after Owner GSC/WA/publish | Done (name-change + due-diligence landers) |
| 96 | Mkt | Marketing | Marketing | Growth funnel refresh (apex+tip live) | Done (this wake) |
| 97 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (administration lander + demo conversion test) |
| 98 | Mkt | Marketing | Marketing | Owner publish one-pager | Done (OWNER_PUBLISH_NOW.md) |
| 99 | Research | Research | Research | Competitor delta + ROADMAP Wave1 sync | Done (this wake) |
| 100 | SEO | Marketing+Eng | Engineering | Next organic/conversion after Owner GSC/WA/publish | Done (insolvency conversion links + launch verify checks) |
| 101 | QA | QA | QA | Strict probes: admin lander + sitemap checks | Done (this wake) |
| 102 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (receivership + related-nav refresh) |
| 103 | Research | Research | Research | PR #26 lander inventory for Owner merge | Done (this wake) |
| 104 | QA | QA | QA | Backlog T051/T094 status sync | Done (this wake) |
| 105 | SEO | Marketing+Eng | Engineering | Next organic/conversion after Owner GSC/WA/publish | Done (homepage curated + voluntary strike-off) |
| 106 | Mkt | Marketing | Marketing | Social threads apex UTM refresh | Done (this wake) |
| 107 | QA | QA | QA | Strict probes: receivership sitemap + samples | Done (this wake) |
| 108 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (status lander + hero agent CTA) |
| 109 | Research | Research | Research | GDPR network checklist file (Fail until Owner) | Done (this wake) |
| 110 | QA | QA | QA | Homepage curated-workflow a11y assertion | Done (this wake) |
| 111 | SEO | Marketing+Eng | Engineering | Next organic/conversion after Owner GSC/WA/publish | Done (Creditsafe compare + Wave2 sync) |
| 112 | Research | Research | Research | Domain fork A/B refresh (apex live) | Done (this wake) |
| 113 | QA | QA | QA | Strict probes: status-check sample + sitemap | Done (this wake) |
| 114 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (insolvency + D&B landers + related-nav) |
| 115 | Product | Eng+Mkt | Engineering | Demo insolvency CTA → dedicated guide; homepage compare links | Done (this wake) |
| 116 | QA | QA | QA | Strict probes: insolvency sample + sitemap | Done (this wake) |
| 117 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (Experian + free API + bulk screening) |
| 118 | Mkt | Marketing | Marketing | Owner publish verify curls for newest landers | Done (this wake) |
| 119 | QA | QA | QA | Strict probes: free API + Experian samples | Done (this wake) |
| 120 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (OC + compulsory SO + CH-for-agents) |
| 121 | Research | Research | Research | SERP post-cutover inventory refresh (wave-4) | Done (this wake) |
| 122 | QA | QA | QA | Strict probes: compulsory SO + CH-for-agents samples | Done (this wake) |
| 123 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (search lander + related-nav/demo CTAs) |
| 124 | Mkt | Marketing | Marketing | Acquisition paste packs refresh (wave-4 deep links) | Done (this wake) |
| 125 | Research | Research | Research | Weekly competitor delta (bureau + OC rows) | Done (this wake) |
| 126 | QA | QA | QA | Lander↔OpenAPI path parity test | Done (this wake) |
| 127 | Product | Eng+Mkt | Engineering | Homepage hero Free API CTA + llms search guide | Done (this wake) |
| 128 | Mkt | Marketing | Marketing | Social threads D/E (free API + search→verdict) | Done (this wake) |
| 129 | QA | QA | QA | Backlog T017 /metrics probes → Done; post-launch tip note | Done (this wake) |
| 130 | Eng | Engineering | Engineering | README: apex live + changes/metrics quickstart | Done (this wake) |
| 131 | SEO | Marketing+Eng | Engineering | PSC change monitoring lander | Done (this wake) |
| 132 | Research | Research | Research | PR #26 inventory merge-ready note | Done (this wake) |
| 133 | Eng | Engineering | Engineering | MCP default base → live api. host | Done (this wake) |
| 134 | Mkt | Marketing | Marketing | Agent tool snippets + growth funnel refresh | Done (this wake) |
| 135 | Eng | Engineering | Engineering | WA weekly read: #26 + apex beacon checks | Done (this wake) |
| 136 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (officer appointment lander) |
| 137 | Research | Research | Research | Refresh GROWTH/DOMAIN/EXEC briefings (apex live) | Done (this wake) |
| 138 | QA | QA | QA | Strict probes: officer appointment sample | Done (this wake) |
| 139 | Product | Eng+Mkt | Engineering | Homepage hero monitoring/free-API microcopy | Done (this wake) |
| 140 | Mkt | Marketing | Marketing | Dev.to + Show HN drafts tip-ready refresh | Done (this wake) |
| 141 | Research | Research | Research | Immediate vs Owner top-10 post-launch rewrite | Done (this wake) |
| 142 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (liquidation-never-low lander) |
| 143 | Eng | Engineering | Engineering | Deploy runbook post-launch refresh | Done (this wake) |
| 144 | Product | Eng+QA | Engineering | Backlog tip-Done status sync (T004/T013/T016/…) | Done (this wake) |
| 145 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (CH raw vs verdict + demo Never Low link) |
| 146 | Product | Eng+QA | Engineering | Backlog secondary tables tip-Done sync | Done (this wake) |
| 147 | QA | QA | QA | Strict probes: CH raw-vs-verdict sample | Done (this wake) |
| 148 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (incorporation lander + related-nav) |
| 149 | QA | QA | QA | Release checklist post-#26 verify + lander floor ≥50 | Done (this wake) |
| 150 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (not-active lander + llms high-intent) |
| 151 | Eng | Engineering | Engineering | Traffic measurement stack post-launch refresh | Done (this wake) |
| 152 | Research | Research | Research | POST_BIND plan superseded → post-launch pointer | Done (this wake) |
| 153 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (watchlist lander + homepage link) |
| 154 | QA | QA | QA | a11y + live-probe sample for watchlist lander | Done (this wake) |
| 155 | Research | Research | Research | Keywords + SEO briefs + PR #26 inventory for watchlist | Done (this wake) |
| 156 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (compare lander + demo CTAs) |
| 157 | QA | QA | QA | a11y + live-probe sample for compare lander | Done (this wake) |
| 158 | Research | Research | Research | Keywords + SEO briefs + inventory for compare | Done (this wake) |
| 159 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (red-flags lander + homepage link) |
| 160 | QA | QA | QA | a11y + live-probe sample for red-flags lander | Done (this wake) |
| 161 | Research | Research | Research | Keywords + SEO briefs + inventory for red-flags | Done (this wake) |
| 162 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (dormant lander + llms) |
| 163 | QA | QA | QA | a11y + live-probe sample for dormant lander | Done (this wake) |
| 164 | Research | Research | Research | Keywords + SEO briefs + inventory for dormant | Done (this wake) |
| 165 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (decision lander + llms) |
| 166 | QA | QA | QA | a11y + live-probe sample for decision lander | Done (this wake) |
| 167 | Research | Research | Research | Keywords + SEO briefs + inventory for decision | Done (this wake) |
| 168 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (alerts lander + llms) |
| 169 | QA | QA | QA | a11y + live-probe sample for alerts lander | Done (this wake) |
| 170 | Research | Research | Research | Keywords + SEO briefs + inventory for alerts | Done (this wake) |
| 171 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (filing-history lander + llms) |
| 172 | QA | QA | QA | a11y + live-probe sample for filing-history lander | Done (this wake) |
| 173 | Research | Research | Research | Keywords + SEO briefs + inventory for filing-history | Done (this wake) |
| 174 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (health lander + llms) |
| 175 | QA | QA | QA | a11y + live-probe sample for health lander | Done (this wake) |
| 176 | Research | Research | Research | Keywords + SEO briefs + inventory for health | Done (this wake) |
| 177 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (report lander + llms) |
| 178 | QA | QA | QA | a11y + live-probe sample for report lander | Done (this wake) |
| 179 | Research | Research | Research | Keywords + SEO briefs + inventory for report | Done (this wake) |
| 180 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (officers lander + llms) |
| 181 | QA | QA | QA | a11y + live-probe sample for officers lander | Done (this wake) |
| 182 | Research | Research | Research | Keywords + SEO briefs + inventory for officers | Done (this wake) |
| 183 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (timeline lander + llms) |
| 184 | QA | QA | QA | a11y + live-probe sample for timeline lander | Done (this wake) |
| 185 | Research | Research | Research | Keywords + SEO briefs + inventory for timeline | Done (this wake) |
| 186 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (summary lander + llms) |
| 187 | QA | QA | QA | a11y + live-probe sample for summary lander | Done (this wake) |
| 188 | Research | Research | Research | Keywords + SEO briefs + inventory for summary | Done (this wake) |
| 189 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (analysis lander + llms) |
| 190 | QA | QA | QA | a11y + live-probe sample for analysis lander | Done (this wake) |
| 191 | Research | Research | Research | Keywords + SEO briefs + inventory for analysis | Done (this wake) |
| 192 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (strengths lander + llms) |
| 193 | QA | QA | QA | a11y + live-probe sample for strengths lander | Done (this wake) |
| 194 | Research | Research | Research | Keywords + SEO briefs + inventory for strengths | Done (this wake) |
| 195 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (active-check lander + llms) |
| 196 | QA | QA | QA | a11y + live-probe sample for active-check lander | Done (this wake) |
| 197 | Research | Research | Research | Keywords + SEO briefs + inventory for active-check | Done (this wake) |
| 198 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (bulk-csv lander + llms) |
| 199 | QA | QA | QA | a11y + live-probe sample for bulk-csv lander | Done (this wake) |
| 200 | Research | Research | Research | Keywords + SEO briefs + inventory for bulk-csv | Done (this wake) |
| 201 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (psc lander + llms) |
| 202 | QA | QA | QA | a11y + live-probe sample for psc lander | Done (this wake) |
| 203 | Research | Research | Research | Keywords + SEO briefs + inventory for psc | Done (this wake) |
| 204 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (directors lander + llms) |
| 205 | QA | QA | QA | a11y + live-probe sample for directors lander | Done (this wake) |
| 206 | Research | Research | Research | Keywords + SEO briefs + inventory for directors | Done (this wake) |
| 207 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (watchlist-csv lander + llms) |
| 208 | QA | QA | QA | a11y + live-probe sample for watchlist-csv lander | Done (this wake) |
| 209 | Research | Research | Research | Keywords + SEO briefs + inventory for watchlist-csv | Done (this wake) |
| 210 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (watchlist-report lander + llms) |
| 211 | QA | QA | QA | a11y + live-probe sample for watchlist-report lander | Done (this wake) |
| 212 | Research | Research | Research | Keywords + SEO briefs + inventory for watchlist-report | Done (this wake) |
| 213 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (company-page lander + llms) |
| 214 | QA | QA | QA | a11y + live-probe sample for company-page lander | Done (this wake) |
| 215 | Research | Research | Research | Keywords + SEO briefs + inventory for company-page | Done (this wake) |
| 216 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (changes lander + llms) |
| 217 | QA | QA | QA | a11y + live-probe sample for changes lander | Done (this wake) |
| 218 | Research | Research | Research | Keywords + SEO briefs + inventory for changes | Done (this wake) |
| 219 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (fintech-kyb use-case + llms) |
| 220 | QA | QA | QA | a11y + live-probe sample for fintech-kyb use-case | Done (this wake) |
| 221 | Research | Research | Research | Keywords + SEO briefs + inventory for fintech-kyb | Done (this wake) |
| 222 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (marketplace-seller use-case + llms) |
| 223 | QA | QA | QA | a11y + live-probe sample for marketplace-seller use-case | Done (this wake) |
| 224 | Research | Research | Research | Keywords + SEO briefs + inventory for marketplace-seller | Done (this wake) |
| 225 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (procurement-vendor use-case + llms) |
| 226 | QA | QA | QA | a11y + live-probe sample for procurement-vendor use-case | Done (this wake) |
| 227 | Research | Research | Research | Keywords + SEO briefs + inventory for procurement-vendor | Done (this wake) |
| 228 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (insurance-underwriting use-case + llms) |
| 229 | QA | QA | QA | a11y + live-probe sample for insurance-underwriting use-case | Done (this wake) |
| 230 | Research | Research | Research | Keywords + SEO briefs + inventory for insurance-underwriting | Done (this wake) |
| 231 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (property-landlord use-case + llms) |
| 232 | QA | QA | QA | a11y + live-probe sample for property-landlord use-case | Done (this wake) |
| 233 | Research | Research | Research | Keywords + SEO briefs + inventory for property-landlord | Done (this wake) |
| 234 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (legal-entity-verification use-case + llms) |
| 235 | QA | QA | QA | a11y + live-probe sample for legal-entity-verification use-case | Done (this wake) |
| 236 | Research | Research | Research | Keywords + SEO briefs + inventory for legal-entity-verification | Done (this wake) |
| 237 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (bank-account-opening-kyb use-case + llms) |
| 238 | QA | QA | QA | a11y + live-probe sample for bank-account-opening-kyb use-case | Done (this wake) |
| 239 | Research | Research | Research | Keywords + SEO briefs + inventory for bank-account-opening-kyb | Done (this wake) |
| 240 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (kompany-alternative compare + llms) |
| 241 | QA | QA | QA | a11y + live-probe sample for kompany-alternative compare | Done (this wake) |
| 242 | Research | Research | Research | Keywords + SEO briefs + inventory for kompany-alternative | Done (this wake) |
| 243 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (lending-counterparty use-case + llms; new growth PR) |
| 244 | QA | QA | QA | a11y + live-probe sample for lending-counterparty use-case | Done (this wake) |
| 245 | Research | Research | Research | Keywords + SEO briefs + inventory for lending-counterparty | Done (this wake) |
| 246 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (construction-subcontractor use-case + llms; restack on #28) |
| 247 | QA | QA | QA | a11y + live-probe sample for construction-subcontractor use-case | Done (this wake) |
| 248 | Research | Research | Research | Keywords + SEO briefs + inventory for construction-subcontractor | Done (this wake) |
| 249 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (logistics-carrier-vetting use-case + llms) |
| 250 | QA | QA | QA | a11y + live-probe sample for logistics-carrier-vetting use-case | Done (this wake) |
| 251 | Research | Research | Research | Keywords + SEO briefs + inventory for logistics-carrier-vetting | Done (this wake) |
| 252 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (trade-credit-screen use-case + llms; new growth PR) |
| 253 | QA | QA | QA | a11y + live-probe sample for trade-credit-screen use-case | Done (this wake) |
| 254 | Research | Research | Research | Keywords + SEO briefs + inventory for trade-credit-screen | Done (this wake) |
| 255 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (saas-vendor-risk use-case + llms; new growth PR) |
| 256 | QA | QA | QA | a11y + live-probe sample for saas-vendor-risk use-case | Done (this wake) |
| 257 | Research | Research | Research | Keywords + SEO briefs + inventory for saas-vendor-risk | Done (this wake) |
| 258 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (recruitment-agency-vetting use-case + llms; new growth PR) |
| 259 | QA | QA | QA | a11y + live-probe sample for recruitment-agency-vetting use-case | Done (this wake) |
| 260 | Research | Research | Research | Keywords + SEO briefs + inventory for recruitment-agency-vetting | Done (this wake) |
| 261 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (ecommerce-merchant-vetting use-case + llms; new growth PR) |
| 262 | QA | QA | QA | a11y + live-probe sample for ecommerce-merchant-vetting use-case | Done (this wake) |
| 263 | Research | Research | Research | Keywords + SEO briefs + inventory for ecommerce-merchant-vetting | Done (this wake) |
| 264 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (franchisee-company-check use-case + llms; new growth PR) |
| 265 | QA | QA | QA | a11y + live-probe sample for franchisee-company-check use-case | Done (this wake) |
| 266 | Research | Research | Research | Keywords + SEO briefs + inventory for franchisee-company-check | Done (this wake) |
| 267 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (hospitality-supplier-screen use-case + llms; new growth PR) |
| 268 | QA | QA | QA | a11y + live-probe sample for hospitality-supplier-screen use-case | Done (this wake) |
| 269 | Research | Research | Research | Keywords + SEO briefs + inventory for hospitality-supplier-screen | Done (this wake) |
| 270 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (facilities-management-vendor use-case + llms; new growth PR) |
| 271 | QA | QA | QA | a11y + live-probe sample for facilities-management-vendor use-case | Done (this wake) |
| 272 | Research | Research | Research | Keywords + SEO briefs + inventory for facilities-management-vendor | Done (this wake) |
| 273 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (healthcare-supplier-screen use-case + llms; new growth PR) |
| 274 | QA | QA | QA | a11y + live-probe sample for healthcare-supplier-screen use-case | Done (this wake) |
| 275 | Research | Research | Research | Keywords + SEO briefs + inventory for healthcare-supplier-screen | Done (this wake) |
| 276 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (education-supplier-screen use-case + llms; new growth PR) |
| 277 | QA | QA | QA | a11y + live-probe sample for education-supplier-screen use-case | Done (this wake) |
| 278 | Research | Research | Research | Keywords + SEO briefs + inventory for education-supplier-screen | Done (this wake) |
| 279 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (energy-supplier-screen use-case + llms; new growth PR) |
| 280 | QA | QA | QA | a11y + live-probe sample for energy-supplier-screen use-case | Done (this wake) |
| 281 | Research | Research | Research | Keywords + SEO briefs + inventory for energy-supplier-screen | Done (this wake) |
| 282 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (cleaning-contractor-screen use-case + llms; new growth PR) |
| 283 | QA | QA | QA | a11y + live-probe sample for cleaning-contractor-screen use-case | Done (this wake) |
| 284 | Research | Research | Research | Keywords + SEO briefs + inventory for cleaning-contractor-screen | Done (this wake) |
| 285 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (manufacturing-supplier-screen use-case + llms; new growth PR) |
| 286 | QA | QA | QA | a11y + live-probe sample for manufacturing-supplier-screen use-case | Done (this wake) |
| 287 | Research | Research | Research | Keywords + SEO briefs + inventory for manufacturing-supplier-screen | Done (this wake) |
| 288 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (charity-grantee-screen use-case + llms; new growth PR) |
| 289 | QA | QA | QA | a11y + live-probe sample for charity-grantee-screen use-case | Done (this wake) |
| 290 | Research | Research | Research | Keywords + SEO briefs + inventory for charity-grantee-screen | Done (this wake) |
| 291 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (waste-management-contractor use-case + llms; new growth PR) |
| 292 | QA | QA | QA | a11y + live-probe sample for waste-management-contractor use-case | Done (this wake) |
| 293 | Research | Research | Research | Keywords + SEO briefs + inventory for waste-management-contractor | Done (this wake) |
| 294 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (it-msp-vendor use-case + llms; new growth PR) |
| 295 | QA | QA | QA | a11y + live-probe sample for it-msp-vendor use-case | Done (this wake) |
| 296 | Research | Research | Research | Keywords + SEO briefs + inventory for it-msp-vendor | Done (this wake) |
| 297 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (accounting-practice-screen use-case + llms; new growth PR) |
| 298 | QA | QA | QA | a11y + live-probe sample for accounting-practice-screen use-case | Done (this wake) |
| 299 | Research | Research | Research | Keywords + SEO briefs + inventory for accounting-practice-screen | Done (this wake) |
| 300 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (legal-practice-screen use-case + llms; new growth PR) |
| 301 | QA | QA | QA | a11y + live-probe sample for legal-practice-screen use-case | Done (this wake) |
| 302 | Research | Research | Research | Keywords + SEO briefs + inventory for legal-practice-screen | Done (this wake) |
| 303 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (security-guarding-contractor use-case + llms; new growth PR) |
| 304 | QA | QA | QA | a11y + live-probe sample for security-guarding-contractor use-case | Done (this wake) |
| 305 | Research | Research | Research | Keywords + SEO briefs + inventory for security-guarding-contractor | Done (this wake) |
| 306 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (catering-supplier-screen use-case + llms; new growth PR) |
| 307 | QA | QA | QA | a11y + live-probe sample for catering-supplier-screen use-case | Done (this wake) |
| 308 | Research | Research | Research | Keywords + SEO briefs + inventory for catering-supplier-screen | Done (this wake) |
| 309 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (pest-control-contractor use-case + llms; new growth PR) |
| 310 | QA | QA | QA | a11y + live-probe sample for pest-control-contractor use-case | Done (this wake) |
| 311 | Research | Research | Research | Keywords + SEO briefs + inventory for pest-control-contractor | Done (this wake) |
| 312 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (electrical-contractor-screen use-case + llms; new growth PR) |
| 313 | QA | QA | QA | a11y + live-probe sample for electrical-contractor-screen use-case | Done (this wake) |
| 314 | Research | Research | Research | Keywords + SEO briefs + inventory for electrical-contractor-screen | Done (this wake) |
| 315 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (plumbing-contractor-screen use-case + llms; new growth PR) |
| 316 | QA | QA | QA | a11y + live-probe sample for plumbing-contractor-screen use-case | Done (this wake) |
| 317 | Research | Research | Research | Keywords + SEO briefs + inventory for plumbing-contractor-screen | Done (this wake) |
| 318 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (scaffolding-contractor-screen use-case + llms; new growth PR) |
| 319 | QA | QA | QA | a11y + live-probe sample for scaffolding-contractor-screen use-case | Done (this wake) |
| 320 | Research | Research | Research | Keywords + SEO briefs + inventory for scaffolding-contractor-screen | Done (this wake) |
| 321 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (roofing-contractor-screen use-case + llms; new growth PR) |
| 322 | QA | QA | QA | a11y + live-probe sample for roofing-contractor-screen use-case | Done (this wake) |
| 323 | Research | Research | Research | Keywords + SEO briefs + inventory for roofing-contractor-screen | Done (this wake) |
| 324 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (fire-protection-contractor-screen use-case + llms; new growth PR) |
| 325 | QA | QA | QA | a11y + live-probe sample for fire-protection-contractor-screen use-case | Done (this wake) |
| 326 | Research | Research | Research | Keywords + SEO briefs + inventory for fire-protection-contractor-screen | Done (this wake) |
| 327 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (painting-decorating-contractor-screen use-case + llms; new growth PR) |
| 328 | QA | QA | QA | a11y + live-probe sample for painting-decorating-contractor-screen use-case | Done (this wake) |
| 329 | Research | Research | Research | Keywords + SEO briefs + inventory for painting-decorating-contractor-screen | Done (this wake) |
| 330 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (glazing-contractor-screen use-case + llms; new growth PR) |
| 331 | QA | QA | QA | a11y + live-probe sample for glazing-contractor-screen use-case | Done (this wake) |
| 332 | Research | Research | Research | Keywords + SEO briefs + inventory for glazing-contractor-screen | Done (this wake) |
| 333 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (hvac-contractor-screen use-case + llms; new growth PR) |
| 334 | QA | QA | QA | a11y + live-probe sample for hvac-contractor-screen use-case | Done (this wake) |
| 335 | Research | Research | Research | Keywords + SEO briefs + inventory for hvac-contractor-screen | Done (this wake) |
| 336 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (landscaping-contractor-screen use-case + llms; new growth PR) |
| 337 | QA | QA | QA | a11y + live-probe sample for landscaping-contractor-screen use-case | Done (this wake) |
| 338 | Research | Research | Research | Keywords + SEO briefs + inventory for landscaping-contractor-screen | Done (this wake) |
| 339 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (groundworks-contractor-screen use-case + llms; new growth PR) |
| 340 | QA | QA | QA | a11y + live-probe sample for groundworks-contractor-screen use-case | Done (this wake) |
| 341 | Research | Research | Research | Keywords + SEO briefs + inventory for groundworks-contractor-screen | Done (this wake) |
| 342 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (joinery-contractor-screen use-case + llms; new growth PR) |
| 343 | QA | QA | QA | a11y + live-probe sample for joinery-contractor-screen use-case | Done (this wake) |
| 344 | Research | Research | Research | Keywords + SEO briefs + inventory for joinery-contractor-screen | Done (this wake) |
| 345 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (plastering-contractor-screen use-case + llms; new growth PR) |
| 346 | QA | QA | QA | a11y + live-probe sample for plastering-contractor-screen use-case | Done (this wake) |
| 347 | Research | Research | Research | Keywords + SEO briefs + inventory for plastering-contractor-screen | Done (this wake) |
| 348 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (tiling-contractor-screen use-case + llms; new growth PR) |
| 349 | QA | QA | QA | a11y + live-probe sample for tiling-contractor-screen use-case | Done (this wake) |
| 350 | Research | Research | Research | Keywords + SEO briefs + inventory for tiling-contractor-screen | Done (this wake) |
| 351 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (bricklaying-contractor-screen use-case + llms; new growth PR) |
| 352 | QA | QA | QA | a11y + live-probe sample for bricklaying-contractor-screen use-case | Done (this wake) |
| 353 | Research | Research | Research | Keywords + SEO briefs + inventory for bricklaying-contractor-screen | Done (this wake) |
| 354 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (floor-fitting-contractor-screen use-case + llms; new growth PR) |
| 355 | QA | QA | QA | a11y + live-probe sample for floor-fitting-contractor-screen use-case | Done (this wake) |
| 356 | Research | Research | Research | Keywords + SEO briefs + inventory for floor-fitting-contractor-screen | Done (this wake) |
| 357 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (drylining-contractor-screen use-case + llms; new growth PR) |
| 358 | QA | QA | QA | a11y + live-probe sample for drylining-contractor-screen use-case | Done (this wake) |
| 359 | Research | Research | Research | Keywords + SEO briefs + inventory for drylining-contractor-screen | Done (this wake) |
| 360 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (carpentry-contractor-screen use-case + llms; new growth PR) |
| 361 | QA | QA | QA | a11y + live-probe sample for carpentry-contractor-screen use-case | Done (this wake) |
| 362 | Research | Research | Research | Keywords + SEO briefs + inventory for carpentry-contractor-screen | Done (this wake) |
| 363 | SEO | Marketing+Eng | Engineering | Next organic/conversion while Owner on GSC/WA/publish | Done (demolition lander on #76 — **parked**, not merged) |
| 364 | Mkt | Marketing | Marketing | Owner launch pack (PH/HN/LI/Reddit/dirs + UTMs + 7-day) | Done (`marketing/LAUNCH_OWNER_PACK.md`; hold publish) |
| 365 | Mkt | Marketing | Marketing | Refresh paste packs + funnel for tip-live + `launch_w1` | Done (this wake) |
| 366 | Ops | Engineering | Engineering | Park SEO lander Auto; acquisition focus while Owner offline | Done (this wake) |
| 367 | SEO | Marketing+Eng | Engineering | Resume landers only after CEO clears distribution review | Next (gated) |
| 368 | Mkt | Marketing | Marketing | Day 1 exact directory sheet + Glama approved status | Done (`marketing/DAY1_DIRECTORY_SUBMISSIONS.md`) |
| 369 | Mkt | Marketing | Marketing | CEO positioning freeze (UK company risk API) + ICP | Done (`marketing/POSITIONING_ICP.md`) |
| 370 | Mkt | Marketing | Marketing | awesome-mcp PR pack + Glama backlink in README/mcp | Done (`AWESOME_MCP_PR_READY.md`; Owner opens external PR) |
| 371 | Ops | Engineering | Engineering | Renew hourly timer; keep lander Auto parked | Done (this wake) |
| 372 | Mkt | Marketing | Marketing | Owner: freepublicapis + public-apis + Show HN (from packs) | Next (Owner publish) |
| 373 | QA | QA | QA | Tip health sample (home/status/risk/OpenAPI/Glama) | Done (wake: tip 200; severe verdict OK; Glama 200) |
| 374 | Mkt | Marketing | Marketing | Diagnose awesome-mcp #22064 bot fails; ship Owner fix pack | Done (PR open; missing-glama/emoji; fix line in `AWESOME_MCP_PR_READY.md`) |
| 375 | Mkt | Marketing | Marketing | Owner: fix patch-1 on awesome-mcp #22064 then freepublicapis/HN | Next (Owner) |
| 376 | Mkt | Marketing | Marketing | freepublicapis + public-apis exact Owner paste fields | Done (`marketing/API_DIRECTORY_PASTE.md`) |
| 377 | Ops | Engineering | Engineering | Wake: #22064 still missing-glama/emoji; landers parked | Done (blocked on Owner) |
| 378 | Mkt | Marketing | Marketing | Sync leftover draft UTMs `growth_wa` → `launch_w1` | Done (Hashnode/Social/BRAND_URLS/examples) |
| 379 | Mkt | Marketing | Marketing | Owner: fix awesome-mcp #22064 then API dirs + Show HN | Next (Owner) |
| 380 | QA | QA | QA | Wake tip pulse (home/status); #22064 unchanged; #76 parked | Done (blocked on Owner) |
| 381 | Mkt | Marketing | Marketing | Day 2 Owner paste pack (LI / DMs / SideProject) + PulseMCP pause note | Done (`DAY2_OWNER_ACTIONS.md`) |
| 382 | Mkt | Marketing | Marketing | Owner: Day1 publish then Day2 `DAY2_OWNER_ACTIONS.md` | Next (Owner) |
| 383 | Product | Engineering | Engineering | CEO feature eval → bulk risk MVP (`/v1/company/risk/bulk` + tool UI) | Done (PR) |

## Loop

1. Pick next `Todo`/`Doing` Auto row  
2. Implement on branch → CI → push PR  
3. Update `BACKLOG_100` + this queue  
4. Stop only at Hard stop table  

## Execution branch (post-audit)

- **Closed / do not push:** growth lander spray branches while CEO lock holds.  
- **Parked PR:** #76 demolition — CI green; **do not merge** until CEO unpauses.  
- **Active:** acquisition / Owner-publish support only (no landers). Latest: `cursor/auto-queue-day2-paste-11b4`.  
- **External:** awesome-mcp [#22064](https://github.com/punkpeye/awesome-mcp-servers/pull/22064) open — Owner must fix Glama badge + emojis. PulseMCP submissions paused.  
- **Prod tip:** Worker `company-api` · tip **200**; audit accepted; readiness ≥95; tip probe OK this wake.

## Blocked for Owner (not in active queue)

1. **GSC** confirm sitemap Success  
2. **WA** confirm Insights hits (optional Worker token)  
3. **Publish** fix awesome-mcp [#22064](https://github.com/punkpeye/awesome-mcp-servers/pull/22064) · freepublicapis/public-apis ([`API_DIRECTORY_PASTE.md`](./marketing/API_DIRECTORY_PASTE.md)) · Show HN  
4. **Ads secrets** optional — skip conversion label  
5. **CEO clear** before resume landers / merge #76  

Also: payment enablement · automerge settings.  
**Done:** merge #26–#32 + #34–#52 + #60–#75 + #78 (MIT) + launch #53–#59 + Worker redeploy. Glama listing approved. Apex + www live. Lander Auto parked.
