# SERP spot-check plan — post brand-host cutover

**Dept:** Research · **Date:** 4 December 2026 (Europe/London) · **Updated:** 5 December 2026 05:00 UTC  
**Live API:** `https://api.ukcompanyintelligence.com`  
**Apex:** `https://ukcompanyintelligence.com` **200** (www → 301 apex)  
**Related:** [`KEYWORDS_P0.md`](./KEYWORDS_P0.md) · [`SERP_SPOTCHECK.md`](./SERP_SPOTCHECK.md) · [`PR26_LANDER_INVENTORY.md`](./PR26_LANDER_INVENTORY.md)

---

## Goal

Measure competitor landscape for P0 + wave-3/4 queries. Brand-host rank bands for *our* landers wait on Owner **GSC** (+ merge/redeploy of PR #26 for newest paths).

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

## Live inventory (5 Dec morning)

| Cluster | On tip (PR #26) | On production Worker |
|---|---|---|
| First-wave use-cases / guides | Yes | Yes (partial) |
| Wave-2 (counterparty, KYB, AI agent, invoice, monitoring) | Yes | **No** until #26 merge+redeploy |
| Wave-3 (dissolved, directors, webhook alt, charges, office, name, DD, admin, receivership, voluntary SO, status) | Yes | **No** |
| Wave-4 (Creditsafe/D&B/Experian, insolvency, free API, bulk, OpenCorporates, compulsory SO, CH-for-agents) | Yes | **No** |

## Auto fill — competitor flavour (stable)

Paid score / KYB vendors dominate “risk api” / “kyb” / bureau-alternative queries. MCP wrappers compete on “companies house mcp”. OpenCorporates owns multi-jurisdiction graph queries. Opportunity remains on honest UK register-verdict + poll monitoring (no webhook / no credit-score claims).

## Keywords to score after GSC (priority)

| # | Query | Lander path |
|---|---|---|
| 21–32 | wave-3 status/insolvency set | see KEYWORDS_P0 |
| 33–35 | creditsafe / d&b / experian alternative | `/compare/*-alternative` |
| 36–37 | free uk company api · bulk screening | free API + bulk use-case |
| 38–40 | opencorporates · compulsory SO · CH for agents | newest wave-4 |

## Owner dependency

GSC verify + sitemap submit unlocks trustworthy “Ours?” ranks. Until then Auto ships landers/docs only. Merge #26 + redeploy before expecting newest paths to rank.
