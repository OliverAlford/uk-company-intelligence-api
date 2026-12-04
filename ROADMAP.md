# UK Company Intelligence — Roadmap

**Document type:** Company operating system (sequencing)  
**Updated:** 4 December 2026 (Europe/London) — monitoring elevated to core pillar  
**Rule:** Every task has an owning department: Engineering, Marketing, Quality, or Research.  
**Detail backlog:** [`BACKLOG_100.md`](./BACKLOG_100.md)  
**Assessment:** [`research/MONITORING_CORE_ASSESSMENT.md`](./research/MONITORING_CORE_ASSESSMENT.md)  
**CEO priority lock (while pricing/x402/domain deferred):** **Deploy monitoring live** → Traffic visibility → Quality → SEO → Docs → CI/CD → Acquisition prep.

Status legend: `Done` · `On main` · `In PR` · `Next` · `Blocked (Owner)` · `Later`

---

## Core product pillars

| Pillar | Endpoint | Role | Status |
|---|---|---|---|
| **Risk (onboarding)** | `GET /v1/company/risk` | One-shot counterparty verdict | **Live** |
| **Monitoring (repeat use)** | `GET /v1/company/changes` | Poll filings, director churn, insolvency/Gazette, charges, address/name/PSC | **On `main` — deploy Next** |

Monitoring is **core**, not optional Stage-3 fluff. Filing / director / insolvency “alerts” are delivered as **ranked poll digests** (no webhooks). See assessment doc.

---

## Wave 0 — Foundation (complete)

| ID | Task | Owner | Status |
|---|---|---|---|
| W0-01 | Single `assess()`; liquidation never Low/Proceed | Engineering / Quality | Done (live) |
| W0-02 | `GET /v1/company/risk` | Engineering | Done (live) |
| W0-03 | Honest x402/pricing 404 | Engineering | Done (live) |
| W0-04 | OpenAPI 3.1 + `llms.txt` + homepage demo | Engineering | Done (live) |

---

## Wave 1 — Unblocked execution

| ID | Task | Owner | Status |
|---|---|---|---|
| W1-01 | **Core monitoring:** `GET /v1/company/changes` (filings, directors, insolvency, …) | Engineering | **On main** — Owner deploy Next |
| W1-02 | GitHub Actions CI (typecheck + test + honesty + dry-run + changelog) | Engineering | On main |
| W1-03 | Live probes + release checklist (incl. changes + metrics) | Quality | On main — `--strict` post-deploy |
| W1-04 | Flag coverage (charges, churn, strike-off) | Quality | On main / expand |
| W1-05 | Host-agnostic SEO landers (incl. portfolio-monitoring) | Engineering + Marketing | On main |
| W1-06–W1-18 | Wave docs, autonomy, `/metrics`, `/status`, SEO, dept packs | Mixed | On main (#14) |
| W1-10 | **Deploy `main` → probes --strict** (unlocks live monitoring) | Owner / Quality | **Next (critical)** |
| W1-19 | Traffic visibility (WA + `/metrics` v2) — measure `changes:ok` | Eng + Mkt | In PR (#18) |

---

## Wave 2 — Monitoring depth + growth (after monitoring live)

| ID | Task | Owner | Status |
|---|---|---|---|
| W2-M1 | Marketing: dual CTA (risk **and** changes) on all landers / ICP | Marketing | **Next** (high ROI, low effort) |
| W2-M2 | Optional `severity=` / `codes=` filters on `/v1/company/changes` | Engineering | **Next** |
| W2-M3 | Portfolio poll: wire signed watchlist token → HTTP (no webhooks) | Engineering | **Next** after Owner HMAC secret |
| W2-M4 | KPI: weekly `conversions["/v1/company/changes:ok"]` + WA | CEO / Mkt | Next post traffic deploy |
| W2-01 | Custom-domain Worker route + Cache API | Engineering | Blocked (Owner DNS) |
| W2-02 | Per-client rate limiting | Engineering | Later → after domain/auth |
| W2-03 | x402 preview on risk + **changes** | Engineering | Blocked (price/wallet/facilitator) |
| W2-04 | Full payment E2E pack | Quality | Blocked (payments) |
| W2-05 | Publish directory / MCP listings | Marketing | Blocked (domain/brand) |
| W2-06 | SEO CTA polish → risk/changes | Marketing | Next (align W2-M1) |
| W2-07 | Comparison pages polish | Marketing + Research | Next |
| W2-08 | Deepen MCP tools for risk + changes | Engineering | Next |
| W2-09 | Demote raw CH-proxy routes | Engineering + Marketing | On main |
| W2-10 | OpenAPI↔router drift keep green | Quality | On main |
| W2-11 | Live strike-off / Gazette verification pack | Quality | Next |
| W2-12 | Domain fork A/B recommendation | Research | Next |
| W2-13 | Phase 2 auto-merge settings | Owner / CEO | Next |

**Explicitly not Wave 2:** push webhooks, email/SMS alerts, CH streaming firehose.

---

## Wave 3 — Intelligence expansion (after monitoring is live + measured)

Each item must re-pass the decision framework before build. **Do not jump here before W1-10 + W2-M\*.**

| ID | Task | Owner | Status |
|---|---|---|---|
| W3-01 | `/v1/company/network` (company facts; GDPR-checked) | Engineering + Research | Later |
| W3-02 | `/v1/company/financials` (accounts distress) | Engineering + Research | Later |
| W3-03 | `/v1/company/ownership` (PSC control chain) | Engineering | Later |
| W3-04 | Stripe/API-key meter path (if chosen) | Engineering | Blocked (Owner) |
| W3-05 | Public status page + uptime badge | Engineering | Later (`/status` On main) |
| W3-06 | ~~Watchlist tokens~~ → **promoted to W2-M3** | Engineering | See Wave 2 |
| W3-07 | Launch campaigns (PH/HN) once paid path exists | Marketing | Later |
| W3-08 | Load/chaos under CH 429s | Quality | Chaos tests On main |
| W3-09 | International expansion research (IE/FR) | Research | Later |

---

## Sequencing rules

1. **Risk + Monitoring are co-equal core.** Ship and measure changes before network/financials/ownership.
2. Monitoring = **poll digests**, not push alerts.
3. Ship changes before payments. Repeat-use product precedes meter.
4. No payment claims until Quality E2E Go.
5. Marketing landers may ship host-agnostic; live directory submit waits on domain.
6. Research briefs before Engineering builds network/financials.
7. Final merges always target `main`.

## Immediate CEO coordination focus

1. **Owner deploy** current `main` so core monitoring is live; Quality `probes --strict`.
2. Merge traffic PR (#18) so `changes:ok` conversions are visible.
3. Marketing dual-CTA + Eng filters/watchlist poll (W2-M\*).
4. Do not start x402 until Owner supplies price, wallet, and facilitator choice.
