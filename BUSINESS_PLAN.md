# UK Company Intelligence — Business Plan

**Document type:** Company operating system (commercial)  
**Effective:** 3 December 2026 (Europe/London)  
**Owner:** Oliver Alford  
**CEO:** UKCI · CEO  
**Status of monetisation:** **Deferred** — pricing, x402, and domain finalisation await Owner decisions

---

## 1. Business summary

UK Company Intelligence (UKCI) is a Cloudflare Worker API that turns Companies House public data into **agent-ready counterparty decisions**.

| | |
|---|---|
| **Offer** | Concern + action + evidence-linked flags + coverage honesty |
| **Primary buyer** | AI agent / MCP builders and automated KYB / AP / procurement workflows |
| **Distribution** | Self-serve HTTP API; OpenAPI + `llms.txt`; later directories / MCP |
| **Cost base** | Near-zero (Workers + Companies House key); no paid data vendor today |
| **Revenue today** | £0 (beta free; payments not implemented) |
| **Intended revenue** | Recurring per-request (x402 micropayments and/or API keys) once Owner unlocks monetisation |

## 2. Market position

**Wedge:** Decision layer on the UK register — not a credit score, not Endole/Creditsafe parity, not a CH proxy.

**Closest substitute for agents:** CompanyStack (API + MCP packaging). Win on sharper decision semantics, evidence, coverage honesty, then micropayments — not geo-search feature parity.

**Do not compete on:** consumer company lookup SEO, CRA credit files, or “cheapest raw CH wrapper.”

### ICP order (Marketing)

1. AI agent / MCP builders  
2. Fintech KYB automation  
3. AP / procurement / supplier onboarding bots  
4. Marketplaces / insurers (later)

## 3. Offer architecture

| SKU (proposed) | Role in funnel | Status |
|---|---|---|
| `/v1/company/risk` | Onboarding / one-shot vetting | **Live** |
| `/v1/company/changes` | Repeat monitoring (poll) | Built on execution PR; **deploy pending** |
| `/v1/company/network` | Fraud / AML facts about the company | Proposed; GDPR check first |
| `/v1/company/financials` | Accounts distress signals | Proposed; high effort |
| `/v1/company/ownership` | Control-chain KYB | Proposed |

**Rejected (decision framework):** standalone health %, person-level director risk scores, webhook watchlists, AI prose summaries, CH firehose.

**Price bands (hypotheses only — not Owner-approved):** risk ~$0.02–0.10/call; changes ~$0.01–0.05/company; network/financials/ownership higher. Treat as test scaffolding until Owner sets price.

## 4. Go-to-market (while monetisation deferred)

1. **Product quality** — keep liquidation / honesty invariants sacred; ship changes digest.  
2. **Docs & agent discovery** — README, OpenAPI, `llms.txt`, tool examples.  
3. **Host-agnostic SEO** — use-case landers; no brand rename until domain decided.  
4. **Directory drafts** — prepare listings; **do not publish** until public brand URL is final.  
5. **Research** — competitor deltas, facilitator options, GDPR notes for network — feed CEO locks.

**Claim rules:** OGL v3.0 attribution; not affiliated with Companies House; not financial advice; never claim payments work until Quality E2E passes.

## 5. Operating model

| Lever | Plan |
|---|---|
| OpEx | Stay on Workers free/edge; no paid infra without revenue case |
| Quota | Shared CH key is a business risk — per-client limits after domain/auth |
| Cache | Cache API activates with custom domain/route (Owner DNS) |
| Staffing | Agent departments (CEO, Engineering, Marketing, Quality, Research) — no headcount plan |
| Deploy | Owner/CEO promote after Quality Go; never touch `wild-glade-df70` |

## 6. Financial picture (honest)

| Line | Status |
|---|---|
| Revenue | £0 |
| COGS | Companies House usage within free/paid CH plan; Worker compute negligible |
| CAC | £0 planned until domain + listings; prefer organic/agent directories |
| Pricing decision | **Owner gate — deferred** |
| Payment rail | **x402 preferred; deferred** pending wallet + facilitator + price |
| Domain / brand | **Owner gate — deferred** (`ukcompanyintel.co.uk` brand-collision research noted historically; Fork A if owned else Fork B) |

**Cash path when unblocked:** changes (repeat use) → meter → charge (x402 and/or keys) → expand SKUs by demand.

## 7. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Free public API burns CH quota | Batch caps already; add per-client limits + domain rate rules when able |
| Competitors ship MCP first | Beat on verdict quality + honesty; Research watches CompanyStack weekly |
| Premature payment claims | Quality E2E gate; honest 404 until verified |
| Domain/brand collision | Research + Owner fork decision; Marketing holds live listings |
| Scope creep into CRA territory | Vision non-goals; decision framework |

## 8. 90-day commercial milestones (conditional)

| Milestone | Depends on |
|---|---|
| Risk + changes live in production with probes green | Merge + Owner deploy |
| Agent-discoverable docs + first SEO pages live | Deploy (domain optional) |
| First directory listing live | Owner domain/brand |
| Paid testnet call succeeds end-to-end | Owner price + wallet + facilitator |
| First recurring paid traffic | Above + honest `/pricing` |

Until Owner decisions land, the company **maximises unblocked enterprise value**: quality, product surface, docs, CI, SEO scaffolding, Research briefs — without pretending revenue exists.
