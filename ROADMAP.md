# UK Company Intelligence — Roadmap

**Document type:** Company operating system (sequencing)  
**Updated:** 4 December 2026 (Europe/London) — domain cutover planning  
**Rule:** Every task has an owning department: Engineering, Marketing, Quality, or Research.  
**Detail backlog:** [`BACKLOG_100.md`](./BACKLOG_100.md) · **Queue:** [`CONTINUOUS_EXECUTION_QUEUE.md`](./CONTINUOUS_EXECUTION_QUEUE.md)  
**CEO priority lock:** Product quality → traffic/SEO → analytics → automation (pricing/x402 still deferred; primary **`ukcompanyintelligence.com` purchased**, DNS/bind still Owner §3).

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
| W1-05 | Host-agnostic SEO landers (10+) + sitemap | Engineering + Marketing | In PR (#9/#11; expanding) |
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
| W2-01 | Custom-domain Worker route + Cache API (`ukcompanyintelligence.com`) | Engineering | Blocked (Owner DNS/bind) — domain purchased; checklists ready |
| W2-02 | Per-client rate limiting | Engineering | Later → after domain/auth |
| W2-03 | x402 preview on risk + changes | Engineering | Blocked (price/wallet/facilitator) |
| W2-04 | Full payment E2E pack (success/fail/replay) | Quality | Blocked (payments) |
| W2-05 | Publish approved directory / MCP listings | Marketing | Blocked (domain/brand) |
| W2-06 | First 10 SEO pages → CTA to risk/changes | Marketing | Landers shipped host-agnostic; copy polish Next |
| W2-07 | Comparison pages (CH / Endole / CompanyStack) | Marketing + Research | CH + Endole landers In PR; CompanyStack Next |
| W2-08 | MCP server wrapping risk (+ changes) | Engineering | Later |
| W2-09 | Demote raw CH-proxy routes in homepage/docs | Engineering + Marketing | In PR (follow-up) |
| W2-10 | OpenAPI↔router drift check in CI | Quality | Done in test suite / keep green |
| W2-11 | Live strike-off / Gazette verification pack | Quality | Notes in RELEASE_CHECKLIST; live sample Next |
| W2-12 | Domain strategy + DNS/CF/WA/GSC/migration plans | Research + CEO | Done (planning); exec Owner §3 |
| W2-13 | Low-risk automerge policy + workflow | Engineering | Done (no-op until Owner token/settings) |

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

## Immediate CEO coordination focus

1. Land Wave 1 on `main` and production.
2. Keep Marketing/Research producing drafts and intel where public URL is unsettled.
3. Do not start x402 implementation until Owner supplies price, wallet, and facilitator choice.
