# SERP spot-check plan — post brand-host cutover

**Dept:** Research · **Date:** 4 December 2026 (Europe/London) · **Updated:** 19:00 UTC wake  
**Live API:** `https://api.ukcompanyintelligence.com`  
**Apex:** `https://ukcompanyintelligence.com` **200** (www → 301 apex)  
**Related:** [`KEYWORDS_P0.md`](./KEYWORDS_P0.md) · [`SERP_SPOTCHECK.md`](./SERP_SPOTCHECK.md)

---

## Goal

Measure competitor landscape for P0 + wave-3 queries. Brand-host rank bands for *our* landers wait on Owner **GSC** (+ optional merge/redeploy of PR #26 for newest paths).

## When to run

| Trigger | Action |
|---|---|
| Now (Auto) | Competitor landscape + lander inventory (below) |
| GSC domain property verified | Baseline within 7 days |
| +14 days after GSC | Full P0 “Ours?” table |
| +30 / +60 days | Re-score CTR + new lander gaps |
| Before Show HN / PH | Spot-check brand query + product name |

## Method (manual, free)

1. Incognito / clean profile; UK locale if available.  
2. Query each keyword in Google.  
3. Record: rank band (1–3 / 4–10 / 11–20 / none), URL if ours, SERP features (PAA, sitelinks, ads).  
4. Prefer apex URLs over `api.` for human SERP; agents may still hit `api.`.  
5. File gaps → Marketing SEO briefs → Eng landers.

## Live inventory (4 Dec evening)

| Cluster | On tip (PR #26) | On production Worker |
|---|---|---|
| First-wave use-cases / guides | Yes | Yes (partial — agent-tools etc.) |
| Wave-2 (counterparty, KYB, AI agent, invoice, monitoring) | Yes | **No** until #26 merge+redeploy |
| Wave-3 (dissolved, directors, webhook alt) | Yes | **No** |
| Wave-3b (charges, registered office) | Yes (this wake) | **No** |

## Auto fill — competitor flavour (stable)

Paid score / KYB vendors dominate “risk api” / “kyb” queries. MCP wrappers compete on “companies house mcp”. Opportunity remains on honest register-verdict + poll monitoring (no webhook / no credit-score claims).

## Wave-3 keywords to score after GSC

| # | Query | Lander path |
|---|---|---|
| 21 | uk company dissolved check api | `/guides/uk-company-dissolved-check` |
| 22 | uk company director changes api | `/guides/uk-company-director-changes-api` |
| 23 | companies house webhook alternative | `/compare/companies-house-webhook-alternative` |
| 24 | uk company charges api | `/guides/uk-company-charges-api` |
| 25 | uk registered office change api | `/guides/uk-registered-office-change-api` |

## Owner dependency

GSC verify + sitemap submit unlocks trustworthy “Ours?” ranks. Until then Auto ships landers/docs only.
