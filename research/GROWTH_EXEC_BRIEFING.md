# Executive briefing — Growth objective (WA live)

**Date:** 4 December 2026 (Europe/London)  
**Objective:** Growth — generate traffic, measure it, improve search, acquire users, convert  
**Owner update:** Cloudflare Web Analytics collecting for `ukcompanyintelligence.com`  
**Live API:** `https://api.ukcompanyintelligence.com` (OpenAPI **1.1.0** — tip undeployed)  
**Apex / www:** still **521**  
**Code tip:** PR #25 (`cursor/domain-cutover-ready-11b4`) — CI green

---

## Verdict

Measurement has started at the Cloudflare Analytics layer, but **growth conversion surfaces (landers, sitemap, `/metrics`, Worker WA beacon) are still blocked on merge+deploy of PR #25**. Apex remain 521, so Search Console domain property and human-brand SEO stay Owner-gated. Auto can keep compounding acquisition drafts, SEO pages, and conversion UX in the tip.

---

## Department review

| Dept | Doing now (Auto) | Waiting on Owner | Growth role |
|---|---|---|---|
| **Engineering** | Tip: host-aware, landers, WA beacon code, `/metrics`, homepage workflow links | Merge #25 + deploy; optional `CF_WEB_ANALYTICS_TOKEN`; apex bind | Measurement completeness + product UX |
| **Marketing** | Paste packs, Dev.to draft, UTM on api., dual CTAs, funnel doc | Live directory / HN / PH submit; launch posts | Traffic + acquisition + conversion copy |
| **Research** | SERP competitor fill; keyword → lander briefs (MCP, risk API) | GSC query data after verify | Search visibility loop |
| **QA** | Non-strict probes PASS on api.; a11y lander tests | `--strict` after deploy | Honesty + funnel integrity |
| **CEO / Ops** | Priority lock on growth; escalate only §3 | Merge/deploy, apex, GSC, automerge, listing go | Unblock the growth stack |

---

## Auto executed this wave

1. Homepage **Workflows** section (8 internal links) for crawl paths + conversion  
2. Landers: MCP compare, filing-changes API, product overview + **related-page nav** on every SEO page  
3. WA-era measurement stack + `engineering/WA_WEEKLY_READ.md` + growth funnel  
4. Acquisition paste packs + Dev.to article draft  
5. Roadmap Growth wave + backlog/queue maintenance  
6. Lander a11y invariants across all SEO pages (CI)

---

## Next 10 highest-ROI actions

| # | Action | Dept | Gate | Why ROI |
|---|---|---|---|---|
| **1** | **Merge PR #25 + `wrangler deploy`** | Eng / Owner | Owner | Unlocks landers, sitemap, `/metrics`, changes, host-aware tip — primary growth unlock |
| **2** | **`wrangler secret put CF_WEB_ANALYTICS_TOKEN` + redeploy** | Eng / Owner | Owner credential | Completes HTML beacon so WA covers Worker pages (code already in tip) |
| **3** | **Attach apex (+ www) custom domains** | Eng / Owner | Owner §3 | Ends 521; brand SEO + GSC domain property |
| **4** | **GSC domain verify + submit sitemap** | Mkt / Owner | Owner Google | Query → lander growth loop |
| **5** | **Publish Dev.to from draft + UTM** | Marketing | After #1 (prefer) | First owned content traffic; pack ready |
| **6** | **Submit 1–2 agent/MCP directory listings** | Marketing | After #1 | Acquisition without ads |
| **7** | **Weekly WA read → one conversion or lander fix** | Mkt+Eng+Research | Auto (WA already collecting) | Closes measure→improve loop now |
| **8** | **Continue SEO landers from SERP gaps** | Mkt+Eng | Auto | Compounding organic surface |
| **9** | **Show HN when tip+demo quality bar met** | Marketing / Owner go | Prefer #1 (+ apex) | Spike traffic |
| **10** | **Keep probes/honesty green; defer x402** | Eng+QA | Auto / §3 payments | Trust for conversion; no payment work |

**Immediate Auto (no Owner):** #7, #8, #10 (+ prep for #5–6)  
**Owner unlocks:** #1–4, go on #5–6/#9, optional automerge

---

## Soft vs hard blocks

| Soft (growth stalled on tip) | Hard (§3) |
|---|---|
| Landers / sitemap / `/metrics` 404 on live | Apex bind |
| Worker HTML has no WA beacon yet | WA token secret put |
| Directory submit held | GSC verify |
| | Merge/deploy |

---

## Success signals (30 days post-deploy)

- WA: rising visits on `/` and landers; identifiable referrers from UTM campaigns  
- `/metrics`: `/v1/company/risk` dominates product traffic  
- ≥1 owned article + ≥1 directory listing live with UTMs  
- GSC: sitemap accepted; first impressions on brand or P0 queries  
