# Executive briefing — API custom domain live

**Date:** 4 December 2026 (Europe/London)  
**Live:** `https://api.ukcompanyintelligence.com` (TLS + `/v1/company/risk` verified)  
**Stale tip:** OpenAPI **1.1.0** on production — missing `/metrics`, landers, `/changes`, `/status` until deploy  
**Apex:** `ukcompanyintelligence.com` still **521** (not on Worker)  
**Code ready:** PR #25 (host-aware, WA beacon, SEO landers, automerge no-op)

---

## Verdict

The brand API host is live and trustworthy for demos. **Traffic measurement and SEO pages are blocked only by deploy** of the current tip — not by more DNS work on `api.`. Apex attach remains the SEO/GSC unlock for a human canonical host.

---

## Next 10 highest-ROI actions

| # | Action | Dept | Gate | Why ROI |
|---|---|---|---|---|
| **1** | **Merge PR #25 + `wrangler deploy`** | Eng / Owner | Owner merge+deploy | Unlocks `/metrics`, landers, `/changes`, WA beacon code, host-aware OpenAPI on api. |
| **2** | **`npm run probes -- --base https://api.ukcompanyintelligence.com --strict`** | QA | After #1 | Confirms production tip; liquidation never Low |
| **3** | **Attach apex (+ www) custom domains** | Eng / Owner | Owner §3 | Fixes 521; enables GSC domain property + human SEO host |
| **4** | **Create CF Web Analytics site + `wrangler secret put CF_WEB_ANALYTICS_TOKEN` + redeploy** | Eng / Owner | Owner credential | Visitor measurement (beacon already in #25) |
| **5** | **Search Console domain verify + submit sitemap** | Mkt / Owner | Owner Google | Organic query data for growth loop |
| **6** | **Flip acquisition drafts to api. UTMs; hold live submit until #1–3** | Marketing | Auto now / Owner publish | Ready-to-ship listings the moment tip+apex are good |
| **7** | **Continue SEO landers from KEYWORDS_P0 gaps** | Mkt+Eng | Auto | Compounding organic surface area |
| **8** | **Weekly GSC + SERP spot-check → new briefs** | Research | After #5 | Closes the growth feedback loop |
| **9** | **Enable GitHub Allow auto-merge (+ optional AUTOMERGE_TOKEN)** | CEO / Owner | Owner settings | Cuts merge latency; reduces manual intervention |
| **10** | **Product: keep `/v1/company/changes` + honesty/CI green; defer x402** | Eng+QA | Auto / §3 payments | Monitoring wedge live after deploy; no payment work yet |

---

## Department assignments (this week)

| Dept | Do now (Auto) | Waiting on Owner |
|---|---|---|
| **Engineering** | Ship #25; host-aware refs to api.; WA code; automerge workflow | Deploy; apex bind; WA secret |
| **Marketing** | Brand/UTM/listing drafts on api.; dual CTAs | Live directory submit; launch posts |
| **Research** | Post-cutover SERP plan; keyword gaps | GSC data after verify |
| **QA** | Lander a11y + host-aware tests; probe matrix for api. | Post-deploy probes --strict |
| **CEO** | Priority lock below; escalate only §3 | Merge/deploy clicks |

---

## Priority lock (current)

1. Traffic measurement  
2. Traffic growth  
3. SEO expansion  
4. Product improvement  
5. Reduced manual intervention  

Pricing / x402 / billing stay deferred.

---

## Escalate only

Money · billing · credentials (WA token, secrets) · legal · production-critical (deploy, custom domain attach, merge if process requires)

---

## One-line Owner ask

**Merge & deploy PR #25, attach apex to the Worker, then WA token + Search Console** — that single sequence unlocks measurement, SEO pages, and growth.
