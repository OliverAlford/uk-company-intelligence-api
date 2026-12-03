# UK Company Intelligence — Project Vision

**Document type:** Company operating system (vision)  
**Effective:** 3 December 2026 (Europe/London)  
**Owner:** Oliver Alford  
**CEO seat:** UKCI · CEO  
**Detailed technical handover:** [`HANDOVER.md`](./HANDOVER.md) (preserved 3 Dec snapshot)  
**Related:** [`AUTONOMOUS_EXECUTION_POLICY.md`](./AUTONOMOUS_EXECUTION_POLICY.md) · [`CONTINUOUS_OPERATING_CYCLE.md`](./CONTINUOUS_OPERATING_CYCLE.md) · [`KPI_DASHBOARD.md`](./KPI_DASHBOARD.md) · [`BUSINESS_PLAN.md`](./BUSINESS_PLAN.md) · [`ROADMAP.md`](./ROADMAP.md) · [`BACKLOG.md`](./BACKLOG.md)

---

## 1. Mission

Build the **best UK company intelligence platform available** and operate it as a **low-OpEx, self-service commercial SaaS** — especially for AI agents and automated workflows.

We sell a **decision**, not a Companies House dump: concern, action, evidence-linked flags, and an honest list of what was not checked.

## 2. Success metric

**Recurring paid API usage and revenue.**  
Not lines of code. Not vanity traffic alone. Not “number of endpoints.”

Path to that metric: differentiated intelligence agents will call repeatedly → discoverability → verified payments (x402 or equivalent) → protect quality and quota.

## 3. Product principles

1. **Intelligence, not proxy.** Do not ship generic register lookups unless they feed a larger intelligence product.
2. **One scoring brain.** Every score, risk, recommendation, verdict, flag, strength and alert comes from `assess()`. Non-active companies are never Low / Proceed.
3. **Honesty over polish.** Missing data is never a pass. Upstream failures are typed errors. Do not claim payments, credit scores, solvency, CCJs or affiliation with Companies House.
4. **Agent-native.** OpenAPI, `llms.txt`, stable JSON contracts, poll-friendly monitoring (no webhook firehose tax).
5. **Near-zero OpEx.** Prefer Cloudflare free/edge patterns; no paid data vendor without a clear revenue case.
6. **Narrow Owner hard gates; otherwise execute.** See [`AUTONOMOUS_EXECUTION_POLICY.md`](./AUTONOMOUS_EXECUTION_POLICY.md). Owner approval only for production credentials, billing, DNS/domain, database deletions, secret rotations, payment integrations, and irreversible production ops. Everything else proceeds automatically via PR + CI.

## 4. Decision framework (every feature)

| # | Question | Fail condition |
|---|---|---|
| 1 | Would an AI agent pay for this? | No → do not build as paid core |
| 2 | Would an AI agent repeatedly use this? | No → weak recurring case |
| 3 | Can the same result be obtained easily elsewhere for free? | Yes → not a paid differentiator |
| 4 | Does this increase recurring revenue potential? | No → deprioritise |
| 5 | Does this materially increase operating complexity? | Yes without revenue case → reject |

## 5. Organisation

```
Oliver Alford (Owner)
        │
        ▼
      CEO
        ├── Engineering
        ├── Marketing
        ├── Quality
        └── Research
```

| Department | Owns | Does not own |
|---|---|---|
| **CEO** | Strategy, roadmap locks, prioritisation, conflict resolution, weekly scoreboard | Owner hard gates; day-to-day test authoring |
| **Engineering** | Implementation, CI, OpenAPI/`llms.txt`, Worker routes, deploy runbooks | Strategy locks; waiving Quality No-Go; secrets in git |
| **Marketing** | Positioning, SEO copy, listings drafts, competitor watch, honest claims | Production deploys; false payment/affiliation claims; DNS |
| **Quality** | Release Go/No-Go, probes, honesty crawls, coverage gates | Forcing promote against CEO; changing scoring alone |
| **Research** | Competitor/tech/market intel, GDPR & payment-facilitator research, opportunity briefs | Shipping product code; public claims; Owner decisions |

Departments work on branches, open PRs to `main`, and report to the CEO. Quality gates engineering PRs; Marketing PRs get honesty review; Research briefs inform CEO locks before Engineering builds.

## 6. Current product state (3 Dec 2026)

| Item | State |
|---|---|
| Live base | `https://company-api.ukcompanyintel.workers.dev` |
| Differentiator live | `GET /v1/company/risk` |
| Repeat-use engine | `GET /v1/company/changes` — implemented on execution PR; deploy pending Owner |
| Payments | Honest 404 on `/.well-known/x402` and `/pricing` |
| CI / governance / SEO landers | On execution PR; merge/deploy pending |
| Revenue | £0 — pricing, x402, and domain **deferred by Owner** |

## 7. North-star product sequence

1. Protect quality (never regress liquidation / honesty invariants)  
2. Ship and operate **risk + changes** as the free beta wedge  
3. Discoverability (docs, SEO, directories) without false claims  
4. Custom domain when Owner decides → Cache API + rate limits  
5. Verified payments on risk + changes only after price / wallet / facilitator  
6. Next intelligence SKUs by measured demand: **network → financials → ownership** (GDPR check before network)

## 8. Non-goals (next 90 days)

- Webhook firehose / CH streaming  
- AI-written prose summaries as a product  
- Buying a third-party data vendor  
- Multi-country expansion  
- Credit-bureau positioning  
- Touching Worker `wild-glade-df70`

## 9. How this document is used

- CEO amends vision and priority locks here (or via dated amendment).  
- `BUSINESS_PLAN.md` holds commercial model and deferred monetisation.  
- `ROADMAP.md` holds sequenced waves.  
- `BACKLOG.md` holds the living task inventory and automate / approve / execute-now classification.  
- `HANDOVER.md` holds deep architecture and verification notes; update it when a major deploy lands, do not use it as the strategy SoT.
