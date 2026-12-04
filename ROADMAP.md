# UK Company Intelligence — Roadmap

**Document type:** Company operating system (sequencing)  
**Updated:** 4 December 2026 (Europe/London) — growth objective (WA collecting)  
**Rule:** Every task has an owning department: Engineering, Marketing, Quality, or Research.  
**Detail backlog:** [`BACKLOG_100.md`](./BACKLOG_100.md) · queue [`CONTINUOUS_EXECUTION_QUEUE.md`](./CONTINUOUS_EXECUTION_QUEUE.md)  
**CEO priority lock:** **Growth** — traffic → analytics → SEO/landers → acquisition → conversion → product quality. (Pricing/x402 still deferred; apex/GSC/merge remain Owner.)

Status legend: `Done` · `In PR` · `Next` · `Blocked (Owner)` · `Later`

---

## Wave 0 — Foundation (complete)

| ID | Task | Owner | Status |
|---|---|---|---|
| W0-01 | Single `assess()`; liquidation never Low/Proceed | Engineering / Quality | Done (live) |
| W0-02 | `GET /v1/company/risk` | Engineering | Done (live) |
| W0-03 | Honest x402/pricing 404 | Engineering | Done (live) |
| W0-04 | OpenAPI 3.1 + `llms.txt` + homepage demo | Engineering | Done (live) |

---

## Wave 1 — Unblocked execution (now)

Ship without Owner pricing/x402/domain decisions.

| ID | Task | Owner | Status |
|---|---|---|---|
| W1-01 | `GET /v1/company/changes` (+ tests, OpenAPI, llms) | Engineering | In PR (#7 / follow-up) |
| W1-02 | GitHub Actions CI (typecheck + test + honesty + dry-run) | Engineering | In PR (#5/#7 / follow-up) |
| W1-03 | Live probes + release checklist | Quality | In PR (#7) |
| W1-04 | Flag coverage (charges, churn, strike-off) | Quality | In PR / expand |
| W1-05 | Host-agnostic SEO landers (20+) + sitemap + related links | Engineering + Marketing | In PR (#25; expanding) |
| W1-06 | Product README + CHANGES contract notes | Engineering | In PR |
| W1-07 | Directory / MCP listing drafts + UTM + tool snippets | Marketing | In PR (#7/#11) |
| W1-08 | Company OS docs (vision, plan, roadmap, backlog-100) | CEO | In PR (#8) |
| W1-09 | Weekly competitor delta (CompanyStack first) | Research + Marketing | Done week-0 (refresh weekly) |
| W1-10 | Merge execution PR → deploy → probes --strict | CEO / Quality | Next (merge stack) |
| W1-11 | Usage analytics hooks (privacy-safe `/metrics`) | Engineering | In PR (#9/#11 probes) |
| W1-12 | Honesty crawler / lint for payment/affiliation claims | Quality + Eng | In PR (#9) |
| W1-13 | Positioning + ICP freeze (payment-honest) | Marketing | Done (POSITIONING_ICP) |
| W1-14 | Facilitator landscape + GDPR note for network | Research | Done drafts |
| W1-15 | Agent tool snippets + changes agent guide | Marketing + Eng | In PR (#11) |
| W1-16 | Domain fork A/B + MCP marketplace + CH quota digests | Research | In PR (#11) |
| W1-17 | Deploy runbook + rate-limit design + nightly probe docs | Eng + QA | In PR (#11) |
| W1-18 | Continuous execution queue + /status + more SEO landers | CEO + Eng | In PR (#11) |

---

## Wave 2 — High priority (after Wave 1 live)

| ID | Task | Owner | Status |
|---|---|---|---|
| W2-01 | Apex (+ www) on Worker (end 521) | Engineering | Blocked (Owner DNS) — `api.` already live |
| W2-02 | Per-client rate limiting | Engineering | Later → after domain/auth |
| W2-03 | x402 preview on risk + changes | Engineering | Blocked (price/wallet/facilitator) |
| W2-04 | Full payment E2E pack (success/fail/replay) | Quality | Blocked (payments) |
| W2-05 | Publish approved directory / MCP listings | Marketing | Paste packs ready; live submit after tip deploy |
| W2-06 | SEO landers → CTA to risk/changes + related nav | Marketing | In PR #25 (20+ pages) |
| W2-07 | Comparison pages (CH / Endole / CompanyStack / risk / MCP) | Marketing + Research | In PR #25 |
| W2-08 | MCP server wrapping risk (+ changes) | Engineering | Later |
| W2-09 | Demote raw CH-proxy routes in homepage/docs | Engineering + Marketing | In PR (follow-up) |
| W2-10 | OpenAPI↔router drift check in CI | Quality | Done in test suite / keep green |
| W2-11 | Live strike-off / Gazette verification pack | Quality | Notes in RELEASE_CHECKLIST; live sample Next |
| W2-12 | Domain fork A/B recommendation pack | Research | Next (advice only) |

---

## Wave 3 — Intelligence expansion (post-monetisation basics)

Each item must re-pass the decision framework before build.

| ID | Task | Owner | Status |
|---|---|---|---|
| W3-01 | `/v1/company/network` (company facts; GDPR-checked) | Engineering + Research | Later |
| W3-02 | `/v1/company/financials` (accounts distress) | Engineering + Research | Later |
| W3-03 | `/v1/company/ownership` (PSC control chain) | Engineering | Later |
| W3-04 | Stripe/API-key meter path (if chosen) | Engineering | Blocked (Owner) |
| W3-05 | Status page + uptime badge | Engineering | Later |
| W3-06 | Signed poll watchlist tokens (no webhooks) | Engineering | Later |
| W3-07 | Launch campaigns (PH/HN) once paid path exists | Marketing | Later |
| W3-08 | Load/chaos under CH 429s | Quality | Later |
| W3-09 | International expansion research (IE/FR) | Research | Later — only after UK SaaS works |

---

## Sequencing rules

1. Ship changes before payments. Repeat-use product precedes meter.
2. No payment claims until Quality E2E Go.
3. Marketing landers may ship host-agnostic; live directory submit waits on domain.
4. Research briefs before Engineering builds network/financials.
5. CEO may re-lock priorities; Owner hard gates never move to departments.

## Growth wave (active)

| ID | Task | Owner | Status |
|---|---|---|---|
| G-01 | Merge PR #25 + deploy tip to api. | Owner / Eng | **Done** (OpenAPI 1.2.0 live) |
| G-02 | WA Worker beacon secret + redeploy | Owner / Eng | Blocked (credential) — zone WA collecting |
| G-03 | Apex attach + GSC verify | Owner | Blocked (§3 / Google) — post-launch #1–2 |
| G-04 | Weekly WA read → one growth fix | Mkt+Eng+Research | Auto — [`engineering/WA_WEEKLY_READ.md`](./engineering/WA_WEEKLY_READ.md) |
| G-05 | Expand SEO landers from SERP gaps | Mkt+Eng | Auto / PR #26 |
| G-06 | Acquisition paste packs + Dev.to draft | Marketing | **Ready to publish** (Owner go) |
| G-07 | Homepage workflows + conversion CTAs | Eng+Mkt | Live + further Auto polish |
| G-08 | `/metrics` + strict probes post-deploy | Eng+QA | **Done** (strict PASS) |

Post-launch plan: [`research/POST_LAUNCH_EXECUTION_PLAN.md`](./research/POST_LAUNCH_EXECUTION_PLAN.md)

## Immediate CEO coordination focus

1. Merge+deploy PR #25 (unlocks landers, `/metrics`, changes, host-aware tip).
2. Optional: WA token on Worker; apex + GSC for brand SEO.
3. Keep Auto compounding SEO/acquisition/conversion; no x402 until Owner price/wallet/facilitator.
