# UK Company Intelligence: what changed and why

## 1.2.0 (Wave 1 follow-up — documentation, reliability, SEO, metrics)

Callers can notice:

| Addition | Why |
|---|---|
| `accounts` object on `GET /v1/company/risk` (and the printable assessment and home result): availability, accounts type, latest accounts date and age, next due and overdue days, dormant indicator, filing timing against the standard statutory deadline for recent accounts filings, `unavailable` reasons and ready-to-render `display` rows. Derived from the already-loaded profile and filing history (no extra upstream calls); descriptive only, does not change `verdict` | Accounts metadata that separates "could not be determined" from negative findings |
| `/tools/changes` explains itself before a company is chosen: purpose, three steps, illustrative example table, period presets, example and recent companies, plain-language result line and honest zero-change message; no prefilled company | Understandable on first visit; the tool no longer loads Global Airlines by default |
| `/company/:number` is now a clean printable assessment (summary, findings with evidence and sources, 12-month timeline, coverage, verification links, print stylesheet and Print button); score line removed | Shareable, print-ready company assessment for onboarding files |
| Bulk, compare and watchlist tools show a concern distribution bar with counts and a click-to-filter legend (text first, colour second); button typography fixed | See portfolio risk at a glance |
| Mobile pass on homepage and tools: single-line scrollable nav, no horizontal overflow at 390px, 44px tap targets, larger small text, shorter hero, compact summary grid | Less scrolling and easier tapping; measured page height down about 9% in the demo result |
| Homepage keeps a browser-only history (localStorage, last 10 checks per company, 50 companies) and shows "concern increased/decreased", new and resolved flags, plus a Clear history button; privacy policy updated | Repeat-use comparison without accounts or server state |
| Homepage result shows a dated timeline of material changes (last 12 months) from the same risk call (`include_changes=1`) | Understand what moved without a second tool |
| Risk flags gain `why_it_matters` and `sources[]` (Companies House pages and filing documents); homepage flags show What happened / Why it matters / Date / Evidence / Source | Evidence a reader can verify; bulk rows stay unchanged |
| `summary.plain_verdict` and `summary.coverage.checks[]`; homepage shows coverage-aware wording and a segmented coverage bar (one segment per check) | Say what was found and what was not assessed, e.g. "No register red flags found. Financial position not assessed." |
| `summary` object on `/v1/company/risk` (company, status, concern, action, coverage, freshness); `action` on `/compare` and `/bulk` rows; `compliance` marked deprecated in OpenAPI (still returned) | Unified at-a-glance view without breaking integrations |
| Homepage demo, `/company/:n`, compare and watchlist UIs no longer show the legacy compliance score, risk or recommendation tiles | Score was a ratio of register checks passed and read as a credit-style score; replaced by concern, action, coverage and freshness |
| Glama listing backlink + score badge in README / `mcp/README.md` | awesome-mcp CONTRIBUTING backlink; Glama listing approved |
| `marketing/DAY1_DIRECTORY_SUBMISSIONS.md` + `AWESOME_MCP_PR_READY.md` + positioning freeze | Owner Day 1 dirs + external awesome-mcp PR pack; SEO landers still parked |
| `AWESOME_MCP_PR_READY.md` updated for open PR #22064 fix (`missing-glama` / `missing-emoji`) | Owner can correct Finance & Fintech entry without Auto fork access |
| `marketing/API_DIRECTORY_PASTE.md` | Exact freepublicapis + public-apis Owner paste fields |
| Draft UTMs in Hashnode/Social/BRAND_URLS → `launch_w1` | Align remaining paste drafts with active campaign |
| `marketing/DAY2_OWNER_ACTIONS.md` + PulseMCP pause on Day1 dirs | Exact Day 2 LinkedIn/DM/SideProject paste; skip paused MCP dirs |
| `POST\|GET /v1/company/risk/bulk` (+ `.csv` / `.xlsx`) and `/tools/bulk-screen` | Full-evidence bulk counterparty gates (max 10); CSV/XLSX download; noindex tool UI |
| Homepage `#features` + `/tools/*` UIs (bulk/changes/compare/watchlist/report/agents) + Explain-this-result | Features usable without docs-first; bulk lander primary CTA → tool; Excel column-A upload in bulk UI |
| Homepage visual verdict examples + trust section; Explain “which evidence”; `/status.commercial.*` flags (all false) | Clarity in &lt;5s; monitoring tool severity summary; no payments/x402 activated |
| Excel `.xlsx` column-A upload (API + UI); product bulk limit **10** vs legacy **20** clarified; llms/OpenAPI hosts stable for agents | Fixes broken inlineStr Excel parse; removes host/limit ambiguity |
| MCP `uk_company_search`; `/tools/search`; curl/JS/Python examples; report UI → HTML; GitHub Issues contact + challenge process; `/status.companies_house_key_configured` | Name→number→risk DX; trust contact was a dead-end; probes cover search |
| Per-isolate client rate limits; CH `Retry-After` pass-through; `/metrics` latency + last upstream error; scheduled `probes.yml`; changes truncation honesty; OpenAPI Search schema; hosted-MCP/webhook investigation notes | Production-grade reliability / abuse protection without billing |
| Rate-limit numbers documented (OpenAPI/README/MCP/llms/status); `/status.companies_house`; changes `why_material` + digest ETag/304; admin/receivership events; clearer upstream errors; probes alert summary + endpoint contract tests | Hardening: harder to break, clearer failures, better poll efficiency |
| `X-UKCI-Latency-Ms`; CH isolate circuit + `/status.companies_house.degraded`; `prior_concern`→`concern_delta`; probe SLO + watchlist/v1-bulk; webhook/hosted-MCP feasibility notes; rate-limit design sync | Resilience/trust: observability truth, outage fail-fast, poll-first monitoring honesty |
| Risk `snapshot` + enriched `concern_delta.direction/why` + optional `include_changes`; changes `category`/`recommended_follow_up` + liquidation/dissolved status; watchlist light-depth honesty + flags/insights/CSV actions | Retention: weekly re-poll value without accounts/billing |
| MCP npm package `uk-company-risk-mcp` (4 tools incl. `uk_company_risk_bulk`, annotations, `--help`/`--version`, client identification headers); `mcp/server.json` registry metadata; `glama.json`; public-facing README; `/tools/agents` + llms.txt `npx` install line; publish workflow; hosted-MCP feasibility rewrite | Install in under 60 seconds without cloning; registry and Glama readiness; honest remote-MCP assessment |
| `marketing/LAUNCH_OWNER_PACK.md` + refreshed paste packs (`launch_w1`) | Owner-ready acquisition pack; SEO lander Auto parked post-audit |
| `GET /privacy` | Privacy Policy HTML for ads/policy readiness |
| `GET /terms` | Terms of Service HTML for ads/policy readiness |
| Homepage + lander footers link Privacy and Terms | Ads/policy discoverability sitewide |
| Optional `GOOGLE_ADS_ID` (+ label) → gtag + `/marketing-tags.js` + CSP hosts | Paid Google Ads conversion support without inline scripts |
| Optional `LINKEDIN_PARTNER_ID` → Insight loader + `/marketing-tags.js` + CSP hosts | Paid LinkedIn Ads measurement support without inline scripts |
| `GET /status` reports `measurement.*_configured` booleans (no secret values) | Owner can verify WA / Ads / LinkedIn secrets without view-source |
| `GET /metrics` | Privacy-safe per-isolate route counters (pathnames only; no company numbers) |
| More SEO landers under `/use-cases/*`, `/guides/*`, `/compare/*` + sitemap entries | Host-agnostic discoverability while domain is deferred |
| `/guides/uk-gazette-notice-company-check` + `/guides/agent-uk-company-onboarding` + `/guides/free-companies-house-risk-layer` + `/compare/bulk-screening-vs-verdict` + `/guides/uk-psc-check-limits` + `/guides/openapi-uk-company-intelligence` + `/compare/uk-company-risk-api` + `/compare/companies-house-mcp-vs-risk-api` + `/guides/uk-company-filing-changes-api` + `/guides/uk-company-intelligence-api` + `/guides/uk-counterparty-risk-api` + `/guides/uk-kyb-register-checks-api` + `/guides/uk-counterparty-monitoring-api` + `/guides/uk-invoice-risk-check-api` + `/guides/ai-agent-uk-company-check` + `/guides/uk-company-dissolved-check` + `/guides/uk-company-director-changes-api` + `/compare/companies-house-webhook-alternative` + `/guides/uk-company-charges-api` + `/guides/uk-registered-office-change-api` + `/guides/uk-company-name-change-api` + `/use-cases/uk-due-diligence-api` + `/guides/uk-company-administration-check` + `/guides/uk-company-receivership-check` + `/guides/uk-voluntary-strike-off-check` + `/guides/uk-company-status-check-api` + `/compare/creditsafe-alternative` + `/guides/uk-company-insolvency-check` + `/compare/dun-bradstreet-alternative` + `/compare/experian-alternative` + `/guides/free-uk-company-api` + `/use-cases/uk-bulk-company-screening` + `/compare/opencorporates-alternative` + `/guides/uk-compulsory-strike-off-check` + `/guides/companies-house-api-for-agents` + `/guides/uk-company-search-api` + `/guides/uk-psc-change-monitoring` + `/guides/uk-officer-appointment-api` + `/guides/liquidation-never-low-risk` + `/compare/companies-house-raw-vs-verdict` + `/guides/uk-company-incorporation-check` + `/guides/uk-company-not-active-check` + `/guides/uk-company-watchlist-api` + `/guides/uk-company-compare-api` + `/guides/uk-company-red-flags-api` + `/guides/uk-company-dormant-check` + `/guides/uk-company-decision-api` + `/guides/uk-company-alerts-api` + `/guides/uk-company-filing-history-api` + `/guides/uk-company-health-api` + `/guides/uk-company-report-api` + `/guides/uk-company-officers-api` + `/guides/uk-company-timeline-api` + `/guides/uk-company-summary-api` + `/guides/uk-company-analysis-api` + `/guides/uk-company-strengths-api` + `/guides/uk-company-active-check` + `/guides/uk-company-bulk-csv-api` + `/guides/uk-company-psc-api` + `/guides/uk-company-directors-api` + `/guides/uk-company-watchlist-csv-api` + `/guides/uk-company-watchlist-report-api` + `/guides/uk-company-page-api` + `/guides/uk-company-changes-api` + `/use-cases/fintech-kyb-onboarding` + `/use-cases/marketplace-seller-vetting` + `/use-cases/procurement-vendor-screening` + `/use-cases/insurance-underwriting-screen` + `/use-cases/property-landlord-company-check` + `/use-cases/legal-entity-verification` + `/use-cases/bank-account-opening-kyb` + `/compare/kompany-alternative` + `/use-cases/lending-counterparty-screen` + `/use-cases/construction-subcontractor-screen` + `/use-cases/logistics-carrier-vetting` + `/use-cases/trade-credit-screen` + `/use-cases/saas-vendor-risk` + `/use-cases/recruitment-agency-vetting` + `/use-cases/ecommerce-merchant-vetting` + `/use-cases/franchisee-company-check` + `/use-cases/hospitality-supplier-screen` + `/use-cases/facilities-management-vendor` + `/use-cases/healthcare-supplier-screen` + `/use-cases/education-supplier-screen` + `/use-cases/energy-supplier-screen` + `/use-cases/cleaning-contractor-screen` + `/use-cases/manufacturing-supplier-screen` + `/use-cases/charity-grantee-screen` + `/use-cases/waste-management-contractor` + `/use-cases/it-msp-vendor` + `/use-cases/accounting-practice-screen` + `/use-cases/legal-practice-screen` + `/use-cases/security-guarding-contractor` + `/use-cases/catering-supplier-screen` + `/use-cases/pest-control-contractor` + `/use-cases/electrical-contractor-screen` + `/use-cases/plumbing-contractor-screen` + `/use-cases/scaffolding-contractor-screen` + `/use-cases/roofing-contractor-screen` + `/use-cases/fire-protection-contractor-screen` + `/use-cases/painting-decorating-contractor-screen` + `/use-cases/glazing-contractor-screen` + `/use-cases/hvac-contractor-screen` + `/use-cases/landscaping-contractor-screen` + `/use-cases/groundworks-contractor-screen` + `/use-cases/joinery-contractor-screen` + `/use-cases/plastering-contractor-screen` + `/use-cases/tiling-contractor-screen` + `/use-cases/bricklaying-contractor-screen` + `/use-cases/floor-fitting-contractor-screen + drylining-contractor-screen + carpentry-contractor-screen` | P0 / post-launch keyword coverage |
| Homepage `#verdict` nav target unique; demo panel `id="demo-result"` | Fix dead “How it decides” primary-nav jump |
| Absolute canonicals (apex) on home + landers; `/favicon.svg` + `/favicon.ico` | SEO + stop favicon 404 noise |
| HTML CSP always allows Cloudflare Insights hosts | Zone-injected or Worker beacon can load for paid-traffic measurement |
| Changes-guide secondary CTA → filing-changes (not monitoring ping-pong) | Stop monitoring ↔ changes CTA loop |
| Demo post-verdict links tightened (JSON, changes, monitor, OpenAPI, free/agent guides) | Clearer next actions after demo |
| Demo verdict links: Compare API + Watchlist API | Post-demo conversion to batch/portfolio guides |
| Lander related-nav prioritises insolvency + DD + agents | Conversion internal links |
| Homepage workflows curated to 9 cards + sitemap overflow links | Reduce conversion clutter |
| Hero “Agent tools” CTA | Faster path from brand homepage to agent use-case |
| Demo verdict “Agent guide” link | Post-demo conversion to AI agent lander |
| Demo verdict “Insolvency guide” link + stricter live-probe sitemap/lander checks | Post-demo conversion + launch verification |
| Homepage Workflows section (internal links to landers) | Conversion + crawl path for growth |
| Related-page nav on every SEO lander | Internal linking for SEO + conversion |
| Demo verdict links: changes JSON + OpenAPI + monitor guide | Post-demo conversion to integrate/monitor |
| Lander dual CTAs (risk + changes monitoring) | Clearer conversion path on SEO pages |
| Monitoring lander secondary CTA → changes guide (not self) | Fix no-op “Monitor with changes” on `/use-cases/uk-company-monitoring-api`; related chrome skips current path |
| Host-aware OpenAPI / llms / sitemap / homepage curl | Request `Host` becomes the advertised base |
| Documented production server | `https://api.ukcompanyintelligence.com` (custom domain live) |
| Optional `CF_WEB_ANALYTICS_TOKEN` HTML beacon (CSP always Insights-ready) | Worker beacon when secret set; zone WA no longer CSP-blocked |
| `www.ukcompanyintelligence.com` → 301 apex | Canonical brand host when www is routed to the Worker |
| Homepage / `llms.txt` demote raw proxy-style routes | Product wedge is `/v1/company/risk` + `/v1/company/changes` |
| CI honesty lint | Block forbidden payment / affiliation / credit-score overclaims |

Existing URLs keep their shapes. OpenAPI `info.version` is **1.2.0**.

---

Oliver, this is a local rebuild of the live `company-api` Worker. It started from the exact production source, recovered from live version c2013e45 (`src/index.ts`, SHA-256 `1009d9b2…`). **Nothing has been deployed.** The live site is unchanged until you deploy it yourself (see "How to deploy" below).

## The short version
- **`GET /status`** liveness JSON (`ok`, `payments_enabled: false`). SEO lander HTML cache `max-age` raised to 3600s.
- **Homepage demo JS shrunk** (same textContent-only behaviour; smaller `/app.js` payload).
- **Batch ↔ `/v1/company/risk` contract tests** lock concern/risk agreement (and document that batch omits filing-history-only flags).
- **MCP stdio scaffold** (`mcp/server.mjs`): tools `uk_company_risk` + `uk_company_changes` only; no payment tools.
- **Changelog discipline** on contract PRs: `npm run changelog-check` + CI job (see `engineering/CHANGELOG_DISCIPLINE.md`).
- **Watchlist token prototype** (library only): HMAC-signed poll tokens; no public mint/poll routes until a Worker secret exists.
- **Rate-limit stub header:** every response includes `X-UKCI-Client-RateLimit: not_enforced` (per-client limits still deferred; upstream CH 429 still uses `Retry-After`).
- **`/metrics` upstream budget:** pathname-only `upstream.total_calls` / `calls_by_route` (and cache hits) for CH subrequest observability — still no company numbers.
- **Static ETag / 304:** cacheable static pages (`/`, landers, `/llms.txt`, OpenAPI, `/app.js`, …) send weak `ETag` and honour `If-None-Match`.
- **`/llms.txt` marketing pass:** clearer “why / start here” for agents; still no payment claims.
- **Homepage a11y smoke:** skip link, `<main>`, labelled form control, live regions; lander footers link OGL URL.
- **Honest payment 404s:** `/.well-known/x402` and `/pricing` return code `payments_not_available` (still 404; no payment challenge).


- **It can no longer tell an agent to trust a company in liquidation.** Before this change, `/compare` rated GLOBAL AIRLINES LTD (13508008, in liquidation) "Low" or "Proceed" on some routes, because three different scoring rubrics disagreed. Now there is one assessment function behind every route. A company that is not active is never Low or Proceed anywhere. A dissolved company is "Not assessed" with a `null` score, rather than shown as a failed score.
- **There is now a new product endpoint, `GET /v1/company/risk?number=…`.** It returns one verdict an agent can act on: `concern` (low / elevated / high / severe / not_trading), `action` (standard_checks / review / escalate), and flags. Each flag is linked to the Companies House field or filing it came from, with its date. It also states plainly what was *not* checked. This is the thing worth paying for: it is not on the free Companies House API, and an agent calls it again for every counterparty. It uses only 2 to 4 Companies House lookups.
- **`GET /v1/company/changes?number=…&since=YYYY-MM-DD` is the monitoring digest.** Ranked material changes (insolvency steps, Gazette/strike-off, director/address/name/control changes, new charges, overdue filing signals). Defaults to the last 90 days if `since` is omitted; max lookback 730 days. No webhooks — agents poll. OpenAPI, `llms.txt`, tests and live probes cover it.
- **Host-agnostic SEO landers** at `/use-cases/*`, `/guides/*`, plus `/sitemap.xml`. Final domain remains an Owner decision; paths do not hard-code a brand domain.
- **There is a new homepage with a live demo.** It explains what the API decides and what it doesn't. It shows curl and response examples, an agent tool definition, and how the verdict works. The demo calls `/v1/company/risk`. Everything rendered from data uses `textContent` and the CSP blocks inline script, so a hostile company name cannot inject code (this is tested).
- **Quota and security fixes.**
  - Company numbers must match `^[A-Z0-9]{8}$`. Short numbers such as `445790` are zero-padded. This closes the path-injection hole.
  - Each route fetches only what it needs. For example, insolvency is skipped when the profile says there is no history, and `/summary` makes 1 call.
  - Every Companies House call has a 10 second timeout and a per-request budget.
  - A Companies House 429 is passed back as a 429 with `Retry-After` rather than turned into empty data. A 5xx becomes a 502.
  - A Companies House 401/403 is shown to callers as `upstream_unavailable`, without "API key" wording.
- **HTTP hygiene.**
  - Unknown paths return a JSON 404 instead of the API index.
  - OPTIONS returns 204 with CORS headers. HEAD is accepted only on static pages. POST, PUT and other methods return 405 and never trigger a Companies House lookup.
  - Every response carries CORS and security headers.
  - `/.well-known/x402` now honestly says payments are not available. It no longer looks like the API index.
- **Docs.** `/openapi.json` is OpenAPI 3.1 and matches the real routes. `/llms.txt` gives agents a short description of the API.

## Changes callers could notice (contract)

Every existing URL still works and keeps its response shape. New fields were only added. The deliberate changes are:

| Before | Now | Why |
|---|---|---|
| A missing or invalid `number` returned the 200 API index (or hit CH with junk) | 400 `invalid_company_number` | Fails loudly instead of returning wrong data or burning quota |
| An unknown path returned the 200 API index | 404 JSON | Agents can tell a typo from success |
| A batch (`/bulk`, `/watchlist`, `/compare`, CSVs) had no size cap | Max 20 unique numbers, de-duplicated, 4 at a time. More than 20 returns 400. Invalid numbers are listed in `invalid`. | One request could exhaust the shared 600-per-5-minutes CH quota |
| Batch routes used a different scoring rubric (80/60) from `/health` | All routes use the same rubric: 90 or above is Low, 70 or above is Medium, below is High, and any critical flag forces High | One answer per company |
| POST / HEAD on data routes ran a CH query | 405 | Quota protection |
| `/report` had generic "insights" text | The insights now come from the actual assessment | No claims that aren't backed by data |

## Caching: one honest limitation

The code uses the Cloudflare Cache API, but **the Cache API does nothing on `*.workers.dev`**, per Cloudflare's documentation. So the Worker also keeps an in-memory cache (500 entries, a 1 hour TTL, and 10 minutes for search results and 404s). That cache helps when traffic is repeated, but it is not shared between Cloudflare data centres. To get the full benefit, put the Worker on a custom domain or route. That costs nothing extra on the free plan if you own a domain.

## How to run the tests

```bash
cd ukci-product
npm install
npm test            # vitest: 42 tests, mock Companies House, no key needed
npm run typecheck   # TypeScript strict check
npm run demo        # local site with MOCK data at http://127.0.0.1:8788
```

The tests cover these cases:

- 13508008 is never Low or Proceed on any route.
- Tesco 00445790 and Google UK 03977902 get a real score.
- Dissolved 06481087 is "not assessed".
- Strike-off and Gazette notices are flagged.
- Path-injection attempts return 400.
- A CH 429 maps to a 429 and a CH 5xx to a 502, never to `{}`.
- Timeouts are handled.
- Batches are de-duplicated, capped, and report invalid numbers.
- A 404 JSON is returned for unknown paths.
- OPTIONS, POST and HEAD do not reach Companies House.
- CORS and security headers are present.
- No "API key" wording leaks on a CH 401.
- The XSS-safe page passes and the OpenAPI matches the routes.

## How to deploy (you do this; I have not)

```bash
npx wrangler login        # opens a browser, sign in to your Cloudflare account
npm test                  # must be green first
npx wrangler deploy       # deploys as worker "company-api"
```

- The existing `CH_API_KEY` secret on the `company-api` Worker is kept, and you don't need to set it again. If you ever need to, run `npx wrangler secret put CH_API_KEY` and paste the key at the prompt. Never put the key in a file.
- To roll back, open Cloudflare dashboard → Workers → company-api → Deployments → roll back to version c2013e45.
- Afterwards, spot-check:
  - `/`
  - `/v1/company/risk?number=13508008`, which should give concern `severe` and action `escalate`
  - `/health?number=00445790`
  - `/openapi.json`

## Secrets

The repo contains no secret. `wrangler.toml` names the `CH_API_KEY` binding only. The tests use the dummy string `test-key-not-real`. The recovered production source contained no hardcoded keys.

## Not done yet (deliberately)

- **x402 / payments are not implemented.** Nothing claims they work. `/.well-known/x402` says so. Building them needs your decisions on price, wallet and facilitator, plus a full verified payment test.
- No per-client rate limiting beyond the per-request budget. Cloudflare's free rate-limiting rules on a custom domain are the cheap way to add it.
- Not deployed, and not pushed to GitHub. Push it from this folder when you're happy with it.

## Screenshots (mock data, not live Companies House)

See `screenshots/`:

- the homepage hero
- the full page with a liquidation verdict
- Tesco
- a mock strike-off company
- the company page
