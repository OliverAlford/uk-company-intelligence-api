# UK Company Intelligence — Roadmap

**Document type:** Company operating system (sequencing)  
**Updated:** 4 December 2026 (Europe/London) — post-PR #14 Wave tip on `main`  
**Rule:** Every task has an owning department: Engineering, Marketing, Quality, or Research.  
**Detail backlog:** [`BACKLOG_100.md`](./BACKLOG_100.md) · **Queue:** [`CONTINUOUS_EXECUTION_QUEUE.md`](./CONTINUOUS_EXECUTION_QUEUE.md)  
**Autonomy:** [`AUTONOMOUS_EXECUTION_POLICY.md`](./AUTONOMOUS_EXECUTION_POLICY.md) · Phase 2 plan: PR #15  
**CEO priority lock (while pricing/x402/domain deferred):** Quality → SEO → Docs → CI/CD → Acquisition prep.

Status legend: `Done` · `On main` · `In PR` · `Next` · `Blocked (Owner)` · `Later`

---

## Current state (4 Dec 2026)

| Layer | State |
|---|---|
| `main` tip | `27ed33e` — PR **#14** landed Wave #7+#9+#11 SoT |
| On git `main` | `/v1/company/risk`, `/v1/company/changes`, `/metrics`, `/status`, honesty CI, SEO landers (15), Auto OS docs |
| Production Worker | **Still needs Owner deploy** — prod lags `main` until promote + `probes --strict` |
| Soft merge trap | Cleared for Wave tip; **do not** final-merge onto feature bases again |
| Next product PR | **#13** traffic monitoring (retarget → `main` first) |
| Next docs PR | **#15** Phase 2 Automation Plan (ready on `main`) |

---

## Wave 0 — Foundation (complete)

| ID | Task | Owner | Status |
|---|---|---|---|
| W0-01 | Single `assess()`; liquidation never Low/Proceed | Engineering / Quality | Done (live) |
| W0-02 | `GET /v1/company/risk` | Engineering | Done (live) |
| W0-03 | Honest x402/pricing 404 | Engineering | Done (live + reinforced on `main`) |
| W0-04 | OpenAPI 3.1 + `llms.txt` + homepage demo | Engineering | Done (live; demos shrunk on `main`) |

---

## Wave 1 — Unblocked execution

Ship without Owner pricing/x402/domain decisions. **Git merge complete via #14**; production promote remains Owner.

| ID | Task | Owner | Status |
|---|---|---|---|
| W1-01 | `GET /v1/company/changes` (+ tests, OpenAPI, llms) | Engineering | On main (#7/#14) — **deploy Next** |
| W1-02 | GitHub Actions CI (typecheck + test + honesty + dry-run + changelog) | Engineering | On main |
| W1-03 | Live probes + release checklist | Quality | On main — run `--strict` post-deploy |
| W1-04 | Flag coverage (charges, churn, strike-off) | Quality | On main / expand Next |
| W1-05 | Host-agnostic SEO landers (15) + sitemap | Engineering + Marketing | On main |
| W1-06 | Product README + CHANGES contract notes | Engineering | On main |
| W1-07 | Directory / MCP listing drafts + UTM + tool snippets | Marketing | On main (drafts; live submit Blocked) |
| W1-08 | Company OS docs (autonomy, queue, backlog-100) | CEO | On main (core); fold #8 leftovers Next |
| W1-09 | Weekly competitor delta (CompanyStack first) | Research + Marketing | Done week-0 (refresh weekly) |
| W1-10 | Merge Wave tip → **deploy** → probes --strict | Owner / Quality | Merge **Done (#14)**; **deploy Next** |
| W1-11 | Privacy-safe `GET /metrics` (+ upstream budget) | Engineering | On main — deploy Next; v2 in #13 |
| W1-12 | Honesty crawler / lint for payment/affiliation claims | Quality + Eng | On main (CI gate) |
| W1-13 | Positioning + ICP freeze (payment-honest) | Marketing | Done |
| W1-14 | Facilitator landscape + GDPR note for network | Research | Done drafts |
| W1-15 | Agent tool snippets + changes agent guide | Marketing + Eng | On main |
| W1-16 | Domain fork A/B + MCP marketplace + CH quota digests | Research | On main (advice) |
| W1-17 | Deploy runbook + rate-limit stub + nightly probe docs | Eng + QA | On main |
| W1-18 | Continuous queue + `/status` + Auto dept pack | CEO + Eng | On main; queue Q48+ Next |
| W1-19 | Traffic monitoring (WA beacon placeholder + `/metrics` v2) | Engineering | In PR (**#13**) — merge after retarget |

---

## Wave 2 — High priority (after Wave 1 live in production)

| ID | Task | Owner | Status |
|---|---|---|---|
| W2-01 | Custom-domain Worker route + Cache API | Engineering | Blocked (Owner DNS) |
| W2-02 | Per-client rate limiting | Engineering | Later → after domain/auth |
| W2-03 | x402 preview on risk + changes | Engineering | Blocked (price/wallet/facilitator) |
| W2-04 | Full payment E2E pack (success/fail/replay) | Quality | Blocked (payments) |
| W2-05 | Publish approved directory / MCP listings | Marketing | Blocked (domain/brand) |
| W2-06 | SEO landers → stronger CTA to risk/changes | Marketing | Next (copy polish; pages On main) |
| W2-07 | Comparison pages (CH / Endole / CompanyStack) | Marketing + Research | CH + Endole On main; CompanyStack polish Next |
| W2-08 | MCP server wrapping risk (+ changes) | Engineering | Scaffold On main; deepen Next |
| W2-09 | Demote raw CH-proxy routes in homepage/docs | Engineering + Marketing | On main |
| W2-10 | OpenAPI↔router drift check in CI | Quality | On main / keep green |
| W2-11 | Live strike-off / Gazette verification pack | Quality | Notes On main; live sample Next |
| W2-12 | Domain fork A/B recommendation pack | Research | Next (advice only) |
| W2-13 | GitHub Allow auto-merge + `CI` ruleset (Phase 2) | Owner / CEO | Next (settings; see PR #15) |
| W2-14 | Fold remaining #8 OS docs; close superseded #2–#4/#10 | CEO | Next |

---

## Wave 3 — Intelligence expansion (post-monetisation basics)

Each item must re-pass the decision framework before build.

| ID | Task | Owner | Status |
|---|---|---|---|
| W3-01 | `/v1/company/network` (company facts; GDPR-checked) | Engineering + Research | Later (spike docs On main) |
| W3-02 | `/v1/company/financials` (accounts distress) | Engineering + Research | Later (spike docs On main) |
| W3-03 | `/v1/company/ownership` (PSC control chain) | Engineering | Later (spike docs On main) |
| W3-04 | Stripe/API-key meter path (if chosen) | Engineering | Blocked (Owner) |
| W3-05 | Public status page + uptime badge | Engineering | Later (`/status` JSON On main) |
| W3-06 | Signed poll watchlist HTTP route | Engineering | Later (lib On main; no route yet) |
| W3-07 | Launch campaigns (PH/HN) once paid path exists | Marketing | Drafts On main; publish Later |
| W3-08 | Load/chaos under CH 429s | Quality | Chaos tests On main; live load Later |
| W3-09 | International expansion research (IE/FR) | Research | Later — only after UK SaaS works |

---

## Sequencing rules

1. Ship changes before payments. Repeat-use product precedes meter.
2. No payment claims until Quality E2E Go.
3. Marketing landers may ship host-agnostic; live directory submit waits on domain.
4. Research briefs before Engineering builds network/financials.
5. CEO may re-lock priorities; Owner hard gates never move to departments.
6. **Final merges always target `main`** — never leave a mergeable PR based only on a feature branch.

## Immediate CEO coordination focus

1. **Owner deploy** `company-api` from current `main` + Quality `probes --strict`.
2. Merge **#13** (retarget → `main`) then **#15** (Phase 2 plan); enable GitHub auto-merge settings.
3. Marketing: CTA polish + comparison copy; hold live directory/PH/HN publish.
4. Auto queue: Q48+ (XSS/CSV verify, visual refresh, WA placeholder via #13).
5. Do not start x402 implementation until Owner supplies price, wallet, and facilitator choice.
