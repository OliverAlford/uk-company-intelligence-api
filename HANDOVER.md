> **Note (3 Dec 2026):** Strategy source of truth is now [`PROJECT_VISION.md`](./PROJECT_VISION.md) plus [`BUSINESS_PLAN.md`](./BUSINESS_PLAN.md), [`ROADMAP.md`](./ROADMAP.md), and [`BACKLOG.md`](./BACKLOG.md). This file remains the detailed technical handover and verification record.

UK Company Intelligence: CEO Handover Document
Owner: Oliver Alford Date: 3 December 2026 (all times Europe/London, GMT) Purpose: let a successor (Grok Build or another coding assistant) continue the project without losing context. Contains no secrets. The Companies House API key exists only as the Cloudflare secret binding CH_API_KEY. Never print, read, commit or paste it.

How to read this document: verified vs not verified
Status	What it covers
Verified live (3 Dec 2026, real Companies House)	The homepage, /v1/company/risk for 13508008, 00445790, 03977902 and 06481087, /compare, /health, /search, 400 on bad numbers and on 00445790/officers, 404 on unknown paths, 405 on POST /health, CORS and security headers, /openapi.json (3.1), /llms.txt, and the honest 404 on /.well-known/x402 and /pricing. These checks were run at 21:16 after the deploy, and run again at about 21:30 while this document was written.
Verified in code and tests (mock Companies House only)	Timeouts (504), upstream 429 and 5xx mapping, 401 wording, batch caps and de-duplication, strike-off and Gazette-notice flags, director churn, registered-office churn, name change, CSV formula-injection neutralisation, XSS escaping, and per-route fetch counts. npm test passes 42 of 42 and npm run typecheck is clean. Both were re-run at 21:30 on 3 Dec.
Not verified anywhere	Behaviour with a live struck-off or strike-off-notice company. Behaviour under real Companies House rate limiting. Cache API behaviour on a custom domain, because there is no custom domain yet. Any payment flow, because none exists.
Not re-verified for this document	The Cloudflare version and deployment IDs below come from the deploy record of 3 Dec. They were not re-read from Cloudflare for this document, because Cloudflare was deliberately not touched. The public behaviour of the live site matches the deployed code.
A note on sources: sections 1, 2, 8 and 10 quote Oliver's two briefs of 3 December 2026 in his own words. The five paid endpoints and the rejected list in section 8 are the commercial proposal written back to him that day. He did not sign off a specification for each endpoint. Price bands in that proposal were labelled as guesses, not market data. Where something is not yet decided, or is only a hypothesis, this document says so.

1. Business mission
From Oliver's first brief (3 December 2026):

I want you to take over the development of my existing project, UK Company Intelligence.

The objective is to turn this into a profitable, self-service UK company intelligence API that AI agents and automated systems can access and pay for using the x402 payment protocol.

I have already created the initial project, GitHub repository and Cloudflare Worker. I want you to work with the existing codebase rather than starting from scratch.

Responsibilities he listed: audit the existing codebase; assess the API and identify more valuable UK company intelligence; develop endpoints AI agents would have a genuine reason to pay for; implement and thoroughly test x402 so agents can pay automatically; improve documentation, discoverability and onboarding; build infrastructure for reliable, repeated paid requests; improve security, error handling, performance and reliability; make the service as automated and low-maintenance as possible.

I want to generate revenue from repeated AI-agent API requests, not rely on manually finding individual customers.

The second brief restated the goal:

Build the smallest, simplest UK company intelligence platform capable of generating recurring revenue from AI agents, autonomous systems and automated workflows.

And the positioning:

I do not want a Companies House proxy.

I want a differentiated intelligence product.

Do not build generic Companies House lookup endpoints unless they contribute to a larger intelligence product.

2. Long-term vision
Oliver has not written a separate vision statement. What he has stated is the objective and the success metric.

From the first brief:

The objective is to turn this into a profitable, self-service UK company intelligence API that AI agents and automated systems can access and pay for using the x402 payment protocol.

From the second brief:

Your objective is to maximise recurring revenue from AI-agent API usage while keeping operating costs as close to zero as possible.

Your success metric is not lines of code.

Your success metric is creating a realistic path to recurring paid API usage and revenue.

Development priorities, highest to lowest, in his words:

Revenue generation
Product differentiation
Automated usage by AI agents
Reliability
Low operating cost
Scale
Feature completeness
He has not stated a revenue target, customer segment, pricing level or timeline. Those are not yet decided.

How this was applied on the project: AI agents should be able to call a differentiated verdict (and later, other intelligence endpoints) automatically and repeatedly, and eventually pay per request with no human in the loop. Running costs stay near zero. x402 is the intended payment mechanism, but it must not be built or claimed until valuable paid endpoints exist and a complete payment flow has been verified.

3. Current architecture
Item	Value
Runtime	One Cloudflare Worker, written in TypeScript, bundled by Wrangler
Worker name	company-api
Cloudflare account	1cec0a9d41f2052a9dd82b54ca386727
Public URL	https://company-api.ukcompanyintel.workers.dev
Live version	a7789090-4a75-4f6d-95d3-f725a5280c0d (v236), deployment 8d482d96-00c9-42cb-a98c-22b174938107, deployed 3 Dec 2026 at 21:16 GMT
Bindings	CH_API_KEY, type secret_text. This is the only binding.
Compatibility date	2026-11-10
Observability	Logs on, traces off. Usage model standard.
Data source	Companies House REST API https://api.company-information.service.gov.uk. Public evidence links point to https://find-and-update.company-information.service.gov.uk.
Storage	None: no KV, D1, R2 or database. Caching is in-memory, plus the Cache API (see below).
Paid services	None
Other Worker on the account	wild-glade-df70. Never touch it.
Code layout (/workspace/ukci-product, commit 2bb5b60)
Path	Role
src/index.ts	Entry point and router. Handles methods, OPTIONS/CORS, unknown-path 404, the honest x402 and pricing 404, and wraps every response with standard headers. Route tables are COMPANY_ROUTES (take ?number=), LIST_ROUTES (take ?numbers= or ?q=) and STATIC_ROUTES, plus /company/{number}.
src/lib/assess.ts	The single assessment function assess(). Every score, risk, recommendation, verdict, flag, red flag, strength and alert comes from here. Do not add scoring anywhere else.
src/lib/companies-house.ts	Typed Companies House client. It builds URLs only from validated numbers, memoises within a request, enforces a 10 s timeout per fetch and a budget of 45 upstream calls per request, and caches in memory (500 entries) and through the Cache API. Failures are typed, never {}.
src/lib/load.ts	Loaders that turn Companies House results into facts. A Companies House 429 anywhere fails the request with a 429. A failed secondary resource becomes null, meaning "not checked", never empty data. Insolvency is skipped when has_insolvency_history === false, and charges are skipped when has_charges === false. mapLimit provides capped concurrency.
src/lib/numbers.ts	Company-number validation ^[A-Z0-9]{8}$. All-digit inputs of 1 to 7 characters are zero-padded. Also batch list parsing: de-duplication, invalid list.
src/lib/http.ts	JSON and error helpers, CORS headers, security headers and CSP.
src/routes/v1.ts	GET /v1/company/risk, the product endpoint
src/routes/company.ts	Single-company routes kept from the original product
src/routes/batch.ts	/compare, /bulk, /watchlist, the CSVs and /watchlist-report. BATCH_LIMIT = 20, concurrency 4.
src/routes/search.ts	/search?q=, 2 to 160 characters
src/pages/home.ts, src/pages/app-js.ts	Product page at / and its script at /app.js. The script renders data with textContent only, and the CSP is script-src 'self'.
src/pages/llms.ts	/llms.txt
src/openapi.ts	OpenAPI 3.1 document, info.version 1.1.0
tests/http.test.ts (26), tests/scoring.test.ts (16), tests/mock-ch.ts, tests/fixtures.ts	Vitest suite with a mock Companies House and the dummy key test-key-not-real
scripts/demo-server.ts	Local demo server with mock data, npm run demo (http://127.0.0.1:8788)
CHANGES.md	Business-language changelog and the list of contract changes
screenshots/	Five screenshots made with mock data
wrangler.toml	name = "company-api", main = "src/index.ts", compatibility_date = "2026-11-10", observability enabled. No secrets.
Request flow
The router normalises the path, which strips trailing slashes.
An unknown path returns a 404 JSON response.
OPTIONS returns 204 with CORS headers.
HEAD is allowed on static pages only.
Any method other than GET returns 405 and makes no upstream call.
Static routes return without any Companies House call.
List routes parse numbers or q.
Company routes validate number. An invalid number returns 400 invalid_company_number.
The handler fetches only what it needs, calls assess() and renders the response.
Every response passes through withStandardHeaders.
Caching
In-memory LRU (500 entries) inside each Worker instance. TTL is 3600 s for profile, insolvency, filings, officers, PSC and charges, and 600 s for search results and 404s. It is not shared between Cloudflare data centres or instances.
Cache API (caches.default). According to Cloudflare's documentation it does nothing on *.workers.dev. It only helps once the Worker is on a custom domain or route. It is best-effort, and its errors are swallowed.
4. Current features
One assessment for every route (assess())
Scored checks. These use only the profile and insolvency data. Each check is passed: true | false | null, and null means not checked:

Check id	Fails when
status	Register status is not active
strike_off_proposal	company_status_detail is active-proposal-to-strike-off
insolvency	Insolvency cases exist (null if they could not be checked)
liquidation	The company is in an insolvency process, or has_been_liquidated is true
accounts	accounts.overdue is true
confirmation_statement	confirmation_statement.overdue is true
Score, risk and recommendation

Rule	Value
Score	passed / checked × 100, rounded. The score is null (not assessed) unless the company is active.
Risk	Low if the score is 90 or above, Medium if 70 or above, otherwise High (THRESHOLDS = { low: 90, medium: 70 })
Critical flag	Forces High
Recommendation	Low → Proceed, Medium → Review, High → Investigate, not assessed → Not applicable
Confidence	Low if the score is null, High if every check was made, otherwise Medium
Traffic light	Green / Amber / Red / Grey
Concern and action

Concern	When	Action
low	Active, with no medium-or-worse flag	standard_checks. It drops to review if any check or resource was not checked, or if risk is not Low.
elevated	A medium flag	review
high	A high flag	escalate
severe	In liquidation, receivership, administration, a voluntary arrangement or insolvency proceedings, or any critical flag	escalate
not_trading	Dissolved, closed, converted-closed or removed	escalate
not_assessed	Any other non-active status	review
Flags. Each flag carries code, severity, title, detail, observed_on and evidence[]. The evidence names the Companies House resource, the field or filing, the value, the date and the transaction id.

Code	Severity	Source
in_insolvency_process	critical	profile company_status. The latest insolvency filings are attached when filings were fetched.
register_closed	critical	profile company_status
register_status_unusual	high	profile
proposal_to_strike_off	critical	profile company_status_detail
insolvency_cases	high if the company is active, otherwise critical	insolvency endpoint, or profile flag
historic_liquidation	medium	profile has_been_liquidated
accounts_overdue	high	profile
confirmation_statement_overdue	medium	profile
newly_incorporated	medium	profile date_of_creation, under 12 months old
compulsory_strike_off_notice	critical	filing whose description starts with gazette-notice-compulsory, within the last 365 days, and not later discontinued
compulsory_strike_off_discontinued	info	the same filing, followed by a later discontinuance filing
voluntary_strike_off_application	high	gazette-notice-voluntary* or dissolution-application-strike-off-company, within 365 days
recent_insolvency_filings	high	insolvency-category or liquidation-* filings within 365 days, active companies only
director_churn	medium	3 or more termination-director* filings within 365 days
registered_office_churn	medium	2 or more change-registered-office-address* filings within 365 days
recent_name_change	medium	a change-of-name filing within 365 days
outstanding_charges	info	charges with status outstanding or part-satisfied: "Common and not adverse on its own"
new_charge_recent	info	a charge created or delivered within 365 days
high_director_turnover	medium	officers list where former directors outnumber current directors by more than 3 to 1
Filing-derived and officer-derived flags only appear on routes that fetch filings or officers. /v1/company/risk fetches filings and charges, but not officers.

Other features
Reliability. Each Companies House fetch has a 10 s timeout, and each request has a budget of 45 calls. Errors are typed: upstream 429 → 429 with Retry-After: 60, 5xx or a bad body → 502 upstream_unavailable, timeout → 504 upstream_timeout, 401/403 → 502 with no "API key" wording, key missing → 503 not_configured, budget exceeded → 503 request_too_large, company not found → 404.
Batches. At most 20 unique numbers per request, de-duplicated, run 4 at a time. Invalid inputs are reported in invalid. More than 20 returns 400 too_many_numbers.
Security.
Strict number validation closes the path-injection hole.
Every response carries Access-Control-Allow-Origin: *, X-Content-Type-Options: nosniff, Referrer-Policy: no-referrer, Strict-Transport-Security and a CSP. The CSP is default-src 'none'; frame-ancestors 'none' on JSON.
HTML escapes company names.
CSVs neutralise formula injection.
Error logs strip query strings from Companies House paths and never include the key.
5. Current API capabilities
The base URL is https://company-api.ukcompanyintel.workers.dev. Only GET is accepted, there is no authentication, and every endpoint is free today. Errors are JSON in the form {"error": "...", "code": "..."}.

Endpoint	Purpose	Companies House calls (from code)
GET /v1/company/risk?number=	The product endpoint. Returns api_version, company, verdict (concern, action, headline, reasons), compliance (score, risk, recommendation, confidence, checks), flags, positives, coverage (checked, not_checked, filings_examined, not_covered, upstream_calls, cache_hits), sources (register, filing history, insolvency and charges URLs) and disclaimer.	Profile, plus insolvency (skipped if the profile says there is no history), filings, and charges (skipped if the profile says there are none): 2 to 4
GET /health?number=	Compliance score in the legacy health shape	Profile and insolvency
GET /analysis, /decision, /redflags, /strengths, /alerts ?number=	Views of the same assessment	Profile and insolvency. /alerts also fetches filings. /redflags and /decision also fetch filings and officers. /analysis and /strengths use profile and insolvency only.
GET /report?number=	Everything in one response, including directors and PSCs	Profile, insolvency, filings, officers, PSC
GET /summary?number=	Profile summary	1 (profile)
GET /filings?number=	Filing history, last 100	Filings, plus the profile only when the list is empty, to tell a 404 apart
GET /officers?number=&page=&items_per_page=	Officers, paginated	Officers (fetched once)
GET /directors?number=	Current and former directors	Officers
GET /psc?number=	Persons with significant control	PSC
GET /timeline?number=	Event timeline	Profile, filings, PSC, officers
GET /company/{number}, GET /company-page?number=	HTML company page	As for the report
GET /search?q=	Find a company number by name, 20 results	1 (search)
GET /compare?numbers=a,b	Compare 2 to 20 companies	Profile and insolvency per company
GET /bulk?numbers=, /watchlist?numbers=	Screen 1 to 20 companies	Profile and insolvency per company
GET /bulk-csv, /watchlist-csv	CSV versions	The same
GET /watchlist-report?numbers=	Links to the watchlist and CSV URLs	0
GET /, /app.js, /openapi.json, /openapi, /llms.txt, /robots.txt	Static content. HEAD is allowed.	0
GET /.well-known/x402, GET /pricing	404: "Payments are not available. This API does not implement x402 or any payment protocol yet; all endpoints are currently free."	0
Live results on 3 Dec 2026 (real Companies House)
Company	/v1/company/risk result
13508008 Global Airlines Ltd (liquidation)	concern severe, action escalate, score null, risk "Not assessed", recommendation "Not applicable". Flags: in_insolvency_process (critical) and insolvency_cases (critical). /compare also returns "Not assessed", not Low.
00445790 Tesco PLC	concern low, action standard_checks, score 100, Low, Proceed. flags is empty. /health also returns 100, Low, Proceed.
03977902 Google UK Limited	concern low, action standard_checks, score 100, Low, Proceed
06481087 ABC Ltd (dissolved)	concern not_trading, action escalate, score null, flag register_closed
Open observation, not investigated. Tesco's flags array is empty, although charges appears in coverage.checked. One possibility is that Tesco has no outstanding, part-satisfied or recent charges. Another is that the profile reports has_charges: false, in which case the charges call is skipped and the loader records an empty list from the profile flag. This is a hypothesis. Check it against the Tesco charges page before relying on charge flags.

The repeat run at 21:30 reported upstream_calls: 0 for all four companies, so those responses came from cache.

6. Existing website functionality
The homepage at / is served by the Worker, with no separate hosting. It was verified live on 3 Dec and contains:

Title: "UK Company Intelligence: counterparty risk verdicts for AI agents"
Hero: "Check a UK counterparty in one API call before your agent commits."
Chips: "No API key", "Free during beta", "JSON + OpenAPI 3.1", "Companies House data, OGL v3.0"
Live demo. You enter a company name or an 8-character number, and the demo calls /v1/company/risk. Sample buttons: "Tesco PLC", "Google UK Ltd", "Global Airlines (in liquidation)", "A dissolved company". It shows the compliance score, risk, recommendation, the number of Companies House lookups, the flags, and what was checked or not checked.
"What it decides, and what it doesn't". It does not claim a credit score or solvency opinion, analysis of accounts figures, director or ownership networks, CCJs, sanctions or adverse media, financial advice, or any affiliation with Companies House.
"Call it": "No sign-up and no key. One GET request, about 2 to 4 Companies House lookups behind it." It shows a curl example and a trimmed response.
Endpoints table, an agent tool definition (uk_company_risk), and a "How the verdict works" table.
Footer: "Contains public sector information from Companies House licensed under the Open Government Licence v3.0. Not affiliated with Companies House. Register and filing-compliance signals only; not a credit assessment and not financial advice." and "All endpoints are free during beta. No payment protocol is implemented yet."
/company/{number} renders an HTML company page. /llms.txt says "Cost: free today. No payment protocol (x402 or otherwise) is implemented; do not send payment headers. Auth: none." /openapi.json is OpenAPI 3.1.0, info.version 1.1.0.

Keep these on every page: the OGL v3.0 attribution, "Not affiliated with Companies House", and "not financial advice". If pricing is introduced, the "No API key" and "Free during beta" wording must change at the same time.

7. Known limitations
There are no payments. x402 is not built, and nothing claims that it works. Revenue today is zero.
Only one of the five proposed paid endpoints exists (/v1/company/risk). Changes, network, financials and ownership are not built.
Caching is weak on *.workers.dev. The Cache API is a no-op there, so caching is per-instance memory only until a custom domain or route is used.
There is no per-client rate limiting. Only the per-request budget (45 calls) and the batch cap (20) protect the shared Companies House quota. The working assumption is about 600 calls per 5 minutes per key. That figure was the working constraint used, not a re-verified quota.
The live run is narrow. It covered the four companies and the routes in the table above. Strike-off and Gazette-notice slug matching, churn flags and the error paths have been tested only with mocks.
The Tesco empty-flags observation (section 5) has not been investigated.
/v1/company/risk does not use officers, so high_director_turnover never appears there. director_churn from filings does.
Filing analysis covers the last 100 filings only. The officer analysis on /redflags, /decision and /report uses the first page only, up to 100 officers.
Coverage limits the product states openly: no accounts figures, no cross-company director or PSC networks, no CCJs, sanctions or adverse media, no credit score.
There is no custom domain. Whether ukcompanyintel.co.uk belongs to Oliver is unconfirmed (section 13).
Unverified platform limits in the code. A comment in src/lib/companies-house.ts says "Cloudflare Workers free plan allows 50 subrequests per invocation". That is the reason the budget is 45. It has not been verified against Cloudflare's current documentation for this account's plan. Treat it as an assumption. Do not quote Workers free-tier request, CPU, subrequest or KV limits as fact without checking current Cloudflare docs.
A small documentation mismatch. A comment in src/openapi.ts refers to tests/openapi.test.ts, which does not exist. The OpenAPI-versus-routes test lives in tests/http.test.ts.
package.json has "deploy": "wrangler deploy". That is not the method that was actually used (section 11).
PR #1 is not merged. main on GitHub is still a one-line README.
8. Current roadmap
These are Oliver's required stages, from the second brief:

Stage	Definition (Oliver's brief)	Status on 3 Dec 2026
1. Audit	Audit the existing product	Done. The production source was recovered and the bugs were catalogued (section 12).
2. Pick 5 endpoints	Before significant code, identify the 5 highest-value endpoints agents would pay for	Done as a proposal, shown below
3. Build intelligence endpoints	Build intelligence-derived endpoints	Partly done. The foundation and /v1/company/risk are live.
4. x402	Only after valuable paid endpoints exist, with verified payment, enforcement, recovery, failed payments, and proof of testing	Not started. It is blocked on Oliver's decisions (section 13).
5. Docs and discovery	Docs, discovery, OpenAPI, examples, agent integrations	Partly done: homepage, OpenAPI 3.1, /llms.txt, a tool definition
Oliver's decision framework, quoted:

For every feature ask:

Would an AI agent pay for this?
Would an AI agent repeatedly use this?
Can the same result be obtained easily elsewhere for free?
Does this increase recurring revenue potential?
Does this increase operational complexity?
If the answer is no, do not build it.

How that was applied, because questions 3 and 5 are not yes/no in the same direction as 1, 2 and 4: do not build if question 1, 2 or 4 is no, if question 3 is yes, or if question 5 is a material increase in operational complexity. Do not apply "if the answer is no, do not build it" literally to question 3. That would allow building something agents can already get for free.

Stage 3 examples Oliver listed as intelligence-derived endpoints to prioritise: company risk scoring, director risk scoring, director network analysis, company health scoring, financial distress indicators, corporate relationship intelligence, monitoring and alert endpoints, and AI-ready decision-support outputs. The commercial review that followed did not treat that list as a build list. It proposed five endpoints and explicitly rejected a standalone health percentage, a risk score on an individual director, and webhook watchlists. Director network analysis was kept only as facts about the company (/v1/company/network), not as a score on a named person, and was flagged for a UK GDPR check before shipping.

The five proposed paid endpoints (commercial review, 3 December 2026). User-facing order: risk, changes, network, financials, ownership. Oliver did not sign off a specification. Prices were labelled as guesses to test, not market data. x402 demand was described as unproven.

Endpoint	What it would do	Why it might be paid	Effort, as proposed	Price guess (not market data)	Status
/v1/company/risk	One counterparty verdict, ranked flags, evidence, what could not be checked	Onboarding, supplier-vetting and invoice-risk agents, used on every check. Data is free, so it is only differentiated if the rubric and evidence are clearly better than a few flags.	Medium. Built first.	$0.02–0.10 per call	Live
/v1/company/changes?since=	Material changes since a date, ranked: new charges, insolvency steps, gazette notices, director/address/name/control changes, late filings	Monitoring agents would poll it. This is the proposed repeat-use engine. No webhooks.	Small-to-medium once shared signals exist	$0.01–0.05 per company	Not built. Name and shape not decided.
/v1/company/network	Other appointments, how many of those companies failed, serial-director and phoenix patterns, disqualifications	Fraud and AML agents struggle to assemble this. One Companies House call per director plus analysis. Facts about the company, not a person risk score. UK GDPR check before shipping.	Medium-to-large	$0.10–0.25, with a cap on directors walked and caching per officer	Not built
/v1/company/financials	Distress indicators from filed accounts (iXBRL/PDF): net assets, creditors, cash, turnover where disclosed, year-on-year change; negative equity, shrinking equity, late or qualified accounts	Strongest thing an agent cannot easily do itself. Coverage must stay honest: micro-entity filings often have no profit and loss.	Large. After the digest.	$0.10–0.30	Not built
/v1/company/ownership	Short control chain through corporate PSCs; overseas holders, circular ownership, missing controllers, recent changes	KYB and AML	Medium. Last of the five.	$0.05–0.20	Not built
Rejected in that review, as failing the decision framework: a standalone health percentage, a risk score on individual directors, webhook watchlists, AI-written summaries (they add cost), and a live Companies House firehose.

Build order from that review: foundation with no payments (validate numbers, HTTP methods and 404s, cache, one scoring path, honest upstream errors; test that Global Airlines Ltd is never "Proceed" anywhere) → ship the verdict, free → change digest → isolated x402 testnet attempt, not called working until success and failure paths are proven, needing Oliver's receiving wallet and a facilitator (check the facilitator's free tier first) → network, financials, ownership.

What is done of that order: the foundation and /v1/company/risk are live. Next is the changes endpoint, then an x402 spike only after Oliver's price, wallet and facilitator, then network, financials and ownership.

9. Future roadmap
These are candidates only. Each one must pass Oliver's decision framework before it is built, and none has been approved.

Item	Why it might matter	Status
network: connected companies through shared directors and PSCs	Hard to get free in one call; differentiating	Proposed, not designed
financials: signals from filed accounts	Agents value it; the free API does not interpret it	Proposed, not designed. Data access cost and complexity have not been assessed.
ownership: PSC and control chain	Needed for KYB and compliance	Proposed, not designed
x402 paid access on the paid endpoints	The revenue mechanism in Oliver's goal	Waiting on price, wallet and facilitator
Custom domain or route	Makes the Cache API work; enables cheap Cloudflare rate-limiting rules	Waiting on domain confirmation
Per-client rate limiting	Protects the shared Companies House quota	Not built
Agent directory and marketplace listings, more examples	Discoverability (Stage 5)	Not started. No specific directories have been chosen.
10. Development standards
These are Oliver's rules, then the practice on this project.

From the first brief:

Prioritise features with genuine commercial value.
Keep running costs as close to zero as reasonably possible.
Do not introduce unnecessary paid services.
Do not expose secrets or API credentials.
Do not overwrite working functionality without a reason.
Test changes before deploying them.
Never claim a payment integration works without verifying the complete payment flow.
Work with the existing codebase rather than starting from scratch.
Ask only when access, credentials or a decision that genuinely requires his input is needed.
From the second brief:

Do not build generic Companies House lookup endpoints unless they contribute to a larger intelligence product.
Do not add features simply because they are technically interesting.
Do not introduce paid infrastructure when a free alternative is sufficient.
Do not replace working code without a clear reason.
Do not claim a feature works without testing it.
Do not claim x402 payment support works until a complete payment flow has been verified.
Do not expose secrets, credentials or sensitive information.
Commit changes incrementally and explain the business justification for each major change.
Apply the five-question decision framework. Ask only for access, credentials, permissions or business decisions.
Also given on 3 December, after the rebuild:

May commit and open PRs on OliverAlford/uk-company-intelligence-api.
May rewrite the code.
May deploy only Worker company-api, and only after tests pass.
Never commit CH_API_KEY or any other secret.
Never touch Worker wild-glade-df70.
x402 and payments still need his price, wallet and facilitator, plus a verified payment flow.
Merging PR #1 was not authorised.
Practice on this project:

Every change must pass the decision framework. Do not build a generic Companies House proxy.
Keep existing URLs and response shapes. Only add fields. List any deliberate contract change in CHANGES.md, with the reason.
CH_API_KEY is only a secret_text binding. Never commit it, log it or print it. Tests use test-key-not-real. .dev.vars is gitignored.
npm test and npm run typecheck must pass. Spot-check a preview version against real Companies House before moving traffic.
Code rules:
All scoring lives in assess().
Missing data is never a pass (null).
A company that is not active is never Low or Proceed.
Upstream failures are typed errors, never {}.
Every Companies House URL is built from a validated number.
Every new route goes in OpenAPI; a test enforces this.
Render HTML with escaping or textContent only.
Honest product copy. Do not claim coverage or payment features that do not exist.
Where code work happens. The default for code changes is a Cursor cloud agent working on the GitHub repo, not a local clone. The local /workspace/ukci-product exists because the cloud agent could not see the empty repo earlier. The box gh CLI is not logged in.
11. Deployment process
Permissions Oliver gave on 3 Dec 2026
Oliver gave these permissions:

Commit and open PRs on OliverAlford/uk-company-intelligence-api.
Rewrite code.
Deploy only company-api, after tests pass.
These limits still apply:

Never commit CH_API_KEY or any secret.
Never touch wild-glade-df70.
Payments still need Oliver's price, wallet and facilitator, plus a verified full payment flow.
Merging PR #1 was not explicitly authorised. Do not merge it without asking Oliver.
Method actually used on 3 Dec (keeps the secret, previews before going live)
Tests: cd /workspace/ukci-product && npm test && npm run typecheck.

Bundle without deploying: npx wrangler deploy --dry-run --outdir <dir>. This produced index.js and index.js.map, which are kept in /workspace/ukci-dryrun.

Upload a version, not a deployment, with POST /accounts/{account_id}/workers/scripts/company-api/versions, using:

bindings_inherit=strict
keep_bindings: ["secret_text"]
bindings: [{ "type": "inherit", "name": "CH_API_KEY" }]
compatibility_date: "2026-11-10", logs on, traces off, usage_model standard
The script used was /workspace/ukci-version-upload.js. Do not put it in the repo, because it embeds the bundle.

Spot-check the version preview, which takes no production traffic, against real Companies House: https://a7789090-company-api.ukcompanyintel.workers.dev. Each version has its own preview prefix.

Promote only after the spot-checks pass: POST /accounts/{account_id}/workers/scripts/company-api/deployments with strategy percentage and the new version at 100%.

Run the post-deploy spot-checks (section 14).

The CHANGES.md route, npx wrangler login, npm test and then npx wrangler deploy, is the simpler path for Oliver to run by hand. Deploying through the version endpoint with an explicit inherit is how the secret was guaranteed to be kept, and how the new code was previewed before any traffic moved to it.

Rollback
Redeploy the previous version at 100%. That version is c2013e45-836b-4100-80e4-8308a63f5f21, deployed 19 Nov 2026 at 22:27 GMT; its previous deployment was 99b9d7f5-351e-49a5-983e-e3df746a5c06. You can do this in the Cloudflare dashboard (Workers → company-api → Deployments → roll back to c2013e45…), or with POST .../deployments setting that version to 100%. Rolling back brings back the old scoring bugs listed in section 12, so use it only for an outage.

12. Everything learned from working on this project
First live audit (before the rebuild), still relevant:

The live product was a free Companies House wrapper. There was no payment system, and much of what it returned was already free from Companies House.
/compare rated Global Airlines Ltd (in liquidation) as Low / Proceed. /bulk gave it 80 / Medium / Review. /health correctly said not assessed.
Anyone could drain the shared Companies House quota. The working assumption used was about 600 calls per 5 minutes per key.
Watchlist was only bulk with a hardcoded name. Officers ignored page and returned the first 20. Bulk silently capped at 50 and dropped invalid numbers. Those behaviours were changed in the rebuild (pagination now exists; batches of more than 20 return 400).
"Proceed" / high confidence overclaimed: the data was register status and overdue filings, not solvency or credit.
Recommendation at that time: keep using free official sources; do not buy a data vendor.
The commercial review that followed is section 8. Oliver was asked whether ukcompanyintel.co.uk / Rapid Agentic Development Ltd was his, and whether CH_API_KEY had ever been pasted into email or chat. Neither has been answered. If the key was ever pasted into email or chat, it should be rotated. This document does not know whether that happened.
The file Oliver first sent was not production. In the attached Worker source (/workspace/ukci-audit/worker-source.ts), /search would have returned 502, while live search worked. Do not implement against that file.

Production source was recovered with GET requests only from live version c2013e45. The SHA-256 of the recovered src/index.ts is 1009d9b27de79a1b5bc803bd17d52015dd96a41764dbd8b583b5da7d8820048b, re-checked against commit 2c82070 for this document. Commit 2c82070 is that baseline.

Production bugs found in the 19 Nov version, all fixed in the rebuild:

Three scoring rubrics disagreed, so /compare could rate 13508008 (in liquidation) as Low or Proceed.
/bulk, /watchlist and the CSVs ignored company status and insolvency.
Path injection: /summary?number=00445790/officers reached a different Companies House path.
Every request fetched profile, insolvency, filings, officers and PSC before dispatch, which wasted quota.
/officers fetched the officer list twice.
Helpers turned Companies House failures into {}, which looked like clean data.
Unknown paths returned the 200 API index.
Data routes had no method checks, CORS or security headers.
OpenAPI left out several routes.
Strike-off matching used words in the description and probably missed Gazette slugs such as gazette-notice-compulsory. The rebuild matches slugs instead. That has been tested with mocks, but not yet with a live struck-off company.
Contract changes made on purpose (see CHANGES.md):

An invalid or missing number returns 400.
An unknown path returns 404.
Batches are capped at 20.
Batch routes now use the same 90/70 rubric. They used to use 80/60.
POST and HEAD on data routes return 405.
/report insights now come from the assessment.
Other lessons:

Outstanding charges are info, not adverse. Secured lending is normal, so Tesco can still be Low and Proceed.
Cloudflare's Cache API does nothing on *.workers.dev, which is why the in-memory cache was added.
Tests had never run against real Companies House until the preview and live spot-check on 3 Dec. Mocks prove the logic but not the data shapes.
GitHub history. The repo was empty until a Cursor cloud agent added a one-line README (1732016) and opened PR #1 on top of it, instead of force-pushing.
Merging PR #1. If it is merged, use a merge commit, not squash, so the original commit history survives.
ukcompanyintel.co.uk and "Rapid Agentic Development Ltd" (company number 17458231) appeared during research. Do not assume they belong to Oliver, and do not copy or claim them.
13. Open decisions waiting on Oliver
Decision	Why it blocks	Current default
x402 price per endpoint	Required before building payments. Audit price bands were hypotheses.	Not decided. Everything is free.
x402 receiving wallet	Required for payments	Not decided
x402 facilitator	Required for payment verification and settlement	Not decided
Merge PR #1?	Makes GitHub main match production	Not merged. Merging was not authorised.
Custom domain (and whether ukcompanyintel.co.uk is his)	Needed before the Cache API helps and before cheap rate-limiting rules can be used	Not confirmed. Do not claim the domain.
Per-client rate limiting	Protects the shared Companies House quota	Not built. Approach not decided.
Next endpoint to build (the plan says "changes")	Stage 3 continuation	The plan's order stands unless Oliver changes it
Revenue target, customer segment, timeline	Prioritisation	Not stated
14. How to pick the work back up
Where everything is
Thing	Location
Local repo (tested source)	/workspace/ukci-product, HEAD 2bb5b60. There is no git remote configured locally.
GitHub repo	https://github.com/OliverAlford/uk-company-intelligence-api
PR #1	https://github.com/OliverAlford/uk-company-intelligence-api/pull/1, branch cursor/import-ukci-product-123b, head 9d3019f, 8 commits, open, not merged, mergeable (state "clean" when checked for this document). Its tree matches 2bb5b60 except for the README.
GitHub main	1732016, one-line README only
Cursor cloud agent that imported the code	https://cursor.com/agents/bc-8a07895c-0be3-563c-933b-961dc3e2123b
Bundle that was deployed	/workspace/ukci-dryrun/index.js and index.js.map
Version upload script (never commit)	/workspace/ukci-version-upload.js
Source archive	/workspace/ukci-product.tgz
Original audit material (the attached file is not production)	/workspace/ukci-audit/, including deployed/FINDINGS.md and the recovered production deployed/src/index.ts
This handover	/workspace/ukci-handover/CEO-HANDOVER.md and CEO-HANDOVER.docx
Live site	https://company-api.ukcompanyintel.workers.dev
Identifiers

Cloudflare account     1cec0a9d41f2052a9dd82b54ca386727
Worker                 company-api          (never touch: wild-glade-df70)
Live version           a7789090-4a75-4f6d-95d3-f725a5280c0d  (v236)
Live deployment        8d482d96-00c9-42cb-a98c-22b174938107  (3 Dec 2026 21:16 GMT)
Rollback version       c2013e45-836b-4100-80e4-8308a63f5f21  (19 Nov 2026 22:27 GMT)
Previous deployment    99b9d7f5-351e-49a5-983e-e3df746a5c06
Secret binding         CH_API_KEY (secret_text; never read or print)
Run locally

cd /workspace/ukci-product
npm install
npm test            # 42 tests, mock Companies House, no key needed
npm run typecheck
npm run demo        # mock-data site at http://127.0.0.1:8788
Spot-check the live site (read-only)

B=https://company-api.ukcompanyintel.workers.dev
curl -s "$B/v1/company/risk?number=13508008" | jq '.verdict, .compliance.score'   # severe / escalate / null
curl -s "$B/v1/company/risk?number=00445790" | jq '.verdict.concern, .compliance' # low, 100, Low, Proceed
curl -s "$B/v1/company/risk?number=06481087" | jq '.verdict.concern'              # not_trading
curl -s "$B/compare?numbers=13508008,00445790" | jq '.companies[] | {company_number, risk}'
curl -s -o /dev/null -w '%{http_code}\n' "$B/summary?number=00445790/officers"   # 400
curl -s -o /dev/null -w '%{http_code}\n' "$B/nope"                               # 404
curl -s -o /dev/null -w '%{http_code}\n' -X POST "$B/health?number=00445790"     # 405
curl -s "$B/.well-known/x402"                                                      # honest 404
Next steps, in order
Ask Oliver whether to merge PR #1, using a merge commit.
Investigate the Tesco empty-flags observation, and test strike-off detection against a live company that has a recent gazette-notice-compulsory filing.
Build the "changes" endpoint through a Cursor cloud agent on the GitHub repo. Add tests, update OpenAPI and /llms.txt, open a PR, then deploy using the section 11 method.
Get Oliver's price, wallet and facilitator before starting the x402 spike. Run it on a preview version only, and verify the complete payment flow before any claim is made.
Once a domain is confirmed, move the Worker to a custom domain, then add rate limiting.
Rollback, if the live site breaks
Cloudflare dashboard → Workers & Pages → company-api → Deployments → choose version c2013e45-836b-4100-80e4-8308a63f5f21 → Deploy at 100%. Then re-run the spot-checks above, expecting the old behaviour.

