# Prioritized execution plan — post API bind

**Date:** 4 December 2026 (Europe/London)  
**Live API:** `https://api.ukcompanyintelligence.com`  
**CEO priority lock:** Measurement → Growth → SEO → Product → Autonomy  
**Briefing:** [`EXEC_BRIEFING_POST_API_BIND.md`](./EXEC_BRIEFING_POST_API_BIND.md)

---

## Situation

| Fact | Implication |
|---|---|
| `api.` custom domain live | Demos + agent curl can use brand API host now |
| Production tip = OpenAPI **1.1.0** | No `/metrics`, landers, `/changes` until deploy |
| Apex/www = **521** | GSC preferred host + human SEO wait on apex attach |
| PR #25 ready | Deploy = biggest single ROI unlock |

---

## Wave A — Measurement (P0)

| ID | Task | Dept | Auto? | Status |
|---|---|---|---|---|
| A1 | Merge #25 + deploy Worker | Owner | No | **Escalate** |
| A2 | Confirm `/metrics` 200 on api. | QA | After A1 | Ready |
| A3 | WA site + `CF_WEB_ANALYTICS_TOKEN` + redeploy | Owner | No | Escalate (credential) |
| A4 | Document measurement stack + KPI hooks | Eng+CEO | **Yes** | This PR |
| A5 | Host-aware OpenAPI servers on api. after deploy | Eng | Done in #25 | — |

## Wave B — Growth (P1)

| ID | Task | Dept | Auto? | Status |
|---|---|---|---|---|
| B1 | UTM + listing drafts on `api.ukcompanyintelligence.com` | Marketing | **Yes** | This PR |
| B2 | AGENT_TOOL_SNIPPETS / partner embed base → api. | Marketing | **Yes** | This PR |
| B3 | Live directory submit | Marketing | No | After A1 (+ prefer apex) |
| B4 | Show HN / PH hold until tip+honest claims | Marketing | Drafts Auto | Hold publish |

## Wave C — SEO (P1)

| ID | Task | Dept | Auto? | Status |
|---|---|---|---|---|
| C1 | Deploy landers + sitemap on api. | Owner deploy | Via A1 | Blocked deploy |
| C2 | Attach apex (+ www 301) | Owner | No | Escalate |
| C3 | GSC domain verify + sitemap | Owner | No | After C2 |
| C4 | More landers (KEYWORDS_P0 gaps) | Mkt+Eng | **Yes** | Ongoing |
| C5 | SERP spot-check fill-in | Research | After C3 | Plan ready |

## Wave D — Product (P2)

| ID | Task | Dept | Auto? | Status |
|---|---|---|---|---|
| D1 | `/v1/company/changes` live via deploy | Eng | Via A1 | Blocked deploy |
| D2 | Honesty/CI/probes keep green | QA+Eng | **Yes** | Continuous |
| D3 | x402 / pricing | — | No | Deferred §3 |

## Wave E — Autonomy (P2)

| ID | Task | Dept | Auto? | Status |
|---|---|---|---|---|
| E1 | Automerge workflow (no-op without token) | Eng | **Yes** | In #25 |
| E2 | Allow auto-merge + AUTOMERGE_TOKEN | Owner | No | Escalate |
| E3 | Hourly Auto queue timer | CEO | **Yes** | Armed |

---

## Implement now (no Owner)

1. Flip all docs/marketing defaults to live API host.  
2. Executive briefing + this plan.  
3. Keep SEO landers / dual CTAs / host-aware / WA beacon in #25.  
4. Queue + KPI notes for measurement after deploy.  

## Escalate (Owner only)

Merge/deploy · apex custom domain · WA secret · GSC verify · automerge settings · live listing publish · money/billing/legal/x402
