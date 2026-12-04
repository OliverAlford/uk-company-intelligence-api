# Should company monitoring be a core feature?

**Date:** 4 December 2026 (Europe/London)  
**Authors:** CEO + Research + Engineering (assessment)  
**Decision framework:** Would an agent pay? Repeat use? Free elsewhere? Revenue? Complexity?

---

## Verdict

**Yes — monitoring is already a core product pillar**, not a nice-to-have.

| Example ask | Already covered by SoT? | Gap |
|---|---|---|
| Company filing alerts | **Yes (poll)** — `/v1/company/changes` classifies accounts/confirmation/late filings | Not “push alerts”; agents poll `since=` |
| Director changes | **Yes (poll)** — `director_appointment` / `director_termination` | Portfolio multi-number poll not HTTP-wired yet |
| Insolvency alerts | **Yes (poll)** — `insolvency_step` severity `critical` + Gazette strike-off | Same: live only after Owner deploy |

**Push webhooks / email SMS alerts:** **Do not make core.** Commercial review rejected webhook watchlists (ops + CH firehose complexity). Stay poll-based.

---

## Business value (high)

| Lens | Assessment |
|---|---|
| **Repeat use** | Strongest fit of any endpoint: agents poll daily/weekly per counterparty → recurring calls |
| **Willingness to pay** | Onboarding (`/risk`) is one-shot; monitoring is the meter engine once pricing unlocks |
| **Differentiation vs raw CH** | Ranked severity + codes + evidence links; not a raw filing dump |
| **ICP fit** | Supplier portfolios, invoice risk, AML/KYB refresh, agent tools — all need “what changed?” |
| **SEO / acquisition** | Landers already exist (`/use-cases/portfolio-monitoring`, `/guides/agent-uk-company-changes`) |
| **Honesty** | Coverage list + not_checked; no credit-score claims |

**ROI score:** **High** — especially vs network/financials/ownership (larger build, GDPR, accounts parsing).

---

## Implementation effort

| Workstream | Effort | Notes |
|---|---|---|
| Keep `/v1/company/changes` as core SoT | **Done (on `main`)** | Filing / director / insolvency / charges / address / name / PSC signals |
| **Owner deploy** so monitoring is live | **Low (Owner)** | Soft block today — prod still lags `main` |
| Marketing: monitoring-first CTAs + ICP copy | **Low** | Elevate “poll changes” beside risk |
| Wire signed watchlist poll HTTP (batch changes) | **Medium** | `watchlist-token.ts` exists; no mint/poll routes yet; needs Worker secret for HMAC (**Owner §3** for secret value) |
| Severity filters / `codes=` query | **Low–Medium** | Product nicety on existing digest |
| Durable “last-seen” store per client | **High** | Needs KV/D1 + auth story — defer |
| Push webhooks / email | **High + rejected** | Stay poll-only |

**Net:** Making monitoring “core” is mostly **strategy + deploy + shallow product polish**, not a greenfield build.

---

## Decision framework checklist

1. Would an AI agent pay? **Yes** — ongoing counterparty hygiene.  
2. Repeated use? **Yes** — designed for poll cadence.  
3. Easy free elsewhere? **Partially** — raw CH filing history exists; ranked digest + agent contract does not.  
4. Recurring revenue? **Yes** — best metering surface after risk.  
5. Complexity? **Low** for core poll; **high** only if we chase push/firehose.

---

## Prioritisation (roadmap impact)

| Priority | Action | Owner |
|---|---|---|
| **P0** | Treat **Risk + Monitoring** as dual core (not Risk-only) | CEO |
| **P0** | Owner deploy `main` → live `/v1/company/changes` + probes | Owner / Quality |
| **P1** | Traffic visibility (in flight) so we can measure `changes:ok` conversions | Eng |
| **P1** | Marketing CTA polish: landers → risk **and** changes | Marketing |
| **P2** | Optional `severity=` / `codes=` filters on changes | Engineering |
| **P2** | Watchlist multi-company poll route (after Owner HMAC secret) | Engineering |
| **Defer** | Webhooks, email alerts, CH streaming firehose | — |

---

## What we will not do

- Claim “real-time alerts” or push delivery while the product is poll-only  
- Score individual directors (rejected; GDPR)  
- Build webhook infrastructure as the monitoring MVP  
- Let network/financials jump ahead of **shipping and measuring** monitoring usage
