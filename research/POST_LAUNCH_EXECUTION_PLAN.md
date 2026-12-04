# Post-launch execution plan

**Date:** 4 December 2026 (Europe/London)  
**Live tip:** `https://api.ukcompanyintelligence.com` — OpenAPI **1.2.0**; landers, sitemap, `/metrics`, `/v1/company/changes` verified  
**Deploy:** Succeeded (Worker `company-api`)  
**Priority lock (Owner order):** apex/www → GSC → WA beacon → publish → organic → conversion

---

## Owner-only actions (do these; Auto cannot)

| # | Priority | Action | Exact next step | Done when |
|---|---|---|---|---|
| **1** | Apex + www | Attach custom domains on Worker `company-api` | CF → Workers → `company-api` → Domains → add `ukcompanyintelligence.com` + `www.ukcompanyintelligence.com` (www may 301→apex via tip code) | Apex/www HTTPS **200** (not 521); www→apex 301 OK |
| **2** | Search Console | Domain property + sitemap | Google Search Console → add `ukcompanyintelligence.com` (DNS TXT) → submit `https://api.ukcompanyintelligence.com/sitemap.xml` (and apex sitemap after #1) | Property verified; sitemap **Success** |
| **3** | WA beacon | Put Worker secret + redeploy | `npx wrangler secret put CF_WEB_ANALYTICS_TOKEN` then `npx wrangler deploy` from `uk-company-intelligence-api` `main` | View-source api. homepage shows `cloudflareinsights.com/beacon.min.js` |
| **4** | Publish acquisition | Go-live posts/listings | Publish [`marketing/DEVTO_ARTICLE_DRAFT.md`](../marketing/DEVTO_ARTICLE_DRAFT.md) + 1 pack from [`marketing/ACQUISITION_PASTE_PACKS.md`](../marketing/ACQUISITION_PASTE_PACKS.md) with UTMs | Live URL + UTM hits in WA/referrers |
| **5** | Organic (Owner part) | After #1–2 | Keep GSC weekly; approve further listing/HN go when quality bar met | Impressions/clicks rising in GSC |
| **6** | Conversion (Owner part) | Optional | Share WA top pages / bounce notes so Auto can tune CTAs | One conversion fix per week from WA |

**Also Owner (optional):** merge PR #26 (extra landers); Allow auto-merge + `AUTOMERGE_TOKEN`; never deploy `wild-glade-df70`.

Companion: [`DOMAIN_ACTIVE_IMPLEMENTATION.md`](./DOMAIN_ACTIVE_IMPLEMENTATION.md) §1–3 · [`engineering/DEPLOY_RUNBOOK.md`](../engineering/DEPLOY_RUNBOOK.md)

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
[1] Apex+www attach → SSL Active
        ↓
[2] GSC domain verify + sitemap
        ↓
[3] WA token secret + redeploy   (can run parallel with 1–2)
        ↓
[4] Publish Dev.to + 1 directory listing
        ↓
[5–6] Organic + conversion loop (GSC + WA → Auto PRs)
```
