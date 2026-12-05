# Post-launch execution plan

**Date:** 4 December 2026 (Europe/London)  
**Live tip:** `https://api.ukcompanyintelligence.com` **and** `https://ukcompanyintelligence.com` — OpenAPI **1.2.0**; landers, sitemap, `/metrics`, `/changes` verified  
**Deploy:** Succeeded (Worker `company-api`)  
**Apex/www:** **Live** (www → 301 apex) — verified 4 Dec 2026 ~16:00 UTC  
**Priority lock (Owner order):** GSC → WA beacon → publish → organic → conversion  
**PR #26 tip:** wave-3/4 landers + conversion CTAs ready; merge+redeploy before expecting newest paths live

---

## Owner-only actions (do these; Auto cannot)

| # | Priority | Action | Exact next step | Done when |
|---|---|---|---|---|
| ~~1~~ | ~~Apex + www~~ | ~~Attach custom domains~~ | **Done** | Apex/www **200**; www→apex 301 |
| **1** | Search Console | Domain property + sitemap | Google Search Console → add `ukcompanyintelligence.com` (DNS TXT) → submit `https://ukcompanyintelligence.com/sitemap.xml` (also api. sitemap OK) | Property verified; sitemap **Success** |
| **2** | WA beacon | Put Worker secret + redeploy | `npx wrangler secret put CF_WEB_ANALYTICS_TOKEN` then `npx wrangler deploy` from `uk-company-intelligence-api` `main` | View-source apex/api homepage shows `cloudflareinsights.com/beacon.min.js` |
| **3** | Publish acquisition | Go-live posts/listings | Prefer apex CTAs: [`marketing/DEVTO_ARTICLE_DRAFT.md`](../marketing/DEVTO_ARTICLE_DRAFT.md) + [`marketing/ACQUISITION_PASTE_PACKS.md`](../marketing/ACQUISITION_PASTE_PACKS.md) + Show HN | Live URL + UTM hits |
| **4** | Organic (Owner part) | After GSC | Weekly GSC; approve further listing/HN go | Impressions/clicks rising |
| **5** | Conversion (Owner part) | Optional | Share WA top pages so Auto can tune CTAs | One conversion fix per week from WA |

**Also Owner (optional):** merge PR #26 (extra landers); Allow auto-merge + `AUTOMERGE_TOKEN`; never deploy `wild-glade-df70`.

**One-pager:** [`../marketing/OWNER_PUBLISH_NOW.md`](../marketing/OWNER_PUBLISH_NOW.md) · Companion: [`DOMAIN_ACTIVE_IMPLEMENTATION.md`](./DOMAIN_ACTIVE_IMPLEMENTATION.md) §1–3 · [`engineering/DEPLOY_RUNBOOK.md`](../engineering/DEPLOY_RUNBOOK.md)

---

## Auto continues (no Owner)

- Ship SEO landers / internal links / conversion copy on PRs  
- Keep probes, honesty, CI green  
- Refresh acquisition drafts; **do not** publish to third-party accounts  
- Weekly WA read SOP once beacon/zone data shared  
- Queue/roadmap/backlog maintenance  

---

## Sequence diagram (Owner critical path)

```text
[✓] Apex+www attach → SSL Active
        ↓
[1] GSC domain verify + sitemap (apex)
        ↓
[2] WA token secret + redeploy   (can run parallel with 1)
        ↓
[3] Publish Dev.to + listings + Show HN (prefer apex)
        ↓
[4–5] Organic + conversion loop (GSC + WA → Auto PRs)
```
