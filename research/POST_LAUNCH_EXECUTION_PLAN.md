# Post-launch execution plan

**Date:** 4 December 2026 (Europe/London)  
**Live tip:** `https://api.ukcompanyintelligence.com` **and** `https://ukcompanyintelligence.com` — OpenAPI **1.2.0**; landers, sitemap, `/metrics`, `/changes` verified  
**Deploy:** Succeeded (Worker `company-api`)  
**Apex/www:** **Live** (www → 301 apex) — verified 4 Dec 2026 ~16:00 UTC  
**Priority lock (Owner order):** GSC → WA secret + redeploy `company-api` → publish → organic → conversion  
**PR #26:** **Merged** (`d5651ae`). **PR #27:** **Merged** (`a57cd92`, tip `effff93`). **PR #28 CTA:** **Merged** (`358c16c`). Live still needs Owner redeploy for #26/#27 landers + #28 CTA.  
**Auto growth:** `cursor/auto-queue-growth-post27-11b4` from updated `main` (do not push closed `post26` / SEO / CTA-fix branches)

---

## Owner-only actions (do these; Auto cannot)

| # | Priority | Action | Exact next step | Done when |
|---|---|---|---|---|
| ~~1~~ | ~~Apex + www~~ | ~~Attach custom domains~~ | **Done** | Apex/www **200**; www→apex 301 |
| ~~Merge #26~~ | ~~Growth landers~~ | ~~Merge PR #26~~ | **Done** (`d5651ae`) | On `main` |
| **1** | Search Console | Domain property + sitemap | Google Search Console → add `ukcompanyintelligence.com` (DNS TXT) → submit `https://ukcompanyintelligence.com/sitemap.xml` (also api. sitemap OK) | Property verified; sitemap **Success** |
| **2** | WA + redeploy | Put Worker secret + deploy `main` | `npx wrangler secret put CF_WEB_ANALYTICS_TOKEN` then `npx wrangler deploy` Worker `company-api` from `main` (lands #26/#27 landers + #28 CTA + beacon) | `beacon.min.js` in view-source; #26/#27 inventory curls **200**; monitoring CTA → changes guide |
| **3** | Publish acquisition | Go-live posts/listings | Prefer apex CTAs: [`marketing/DEVTO_ARTICLE_DRAFT.md`](../marketing/DEVTO_ARTICLE_DRAFT.md) + [`marketing/ACQUISITION_PASTE_PACKS.md`](../marketing/ACQUISITION_PASTE_PACKS.md) + Show HN | Live URL + UTM hits |
| **4** | Organic (Owner part) | After GSC | Weekly GSC; approve further listing/HN go | Impressions/clicks rising |
| **5** | Conversion (Owner part) | Optional | Share WA top pages so Auto can tune CTAs | One conversion fix per week from WA |

**Also Owner (optional):** Allow auto-merge + `AUTOMERGE_TOKEN`; never deploy `wild-glade-df70`.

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
[✓] Merge PR #26 to main
        ↓
[1] GSC domain verify + sitemap (apex)
        ↓
[2] WA token secret + redeploy company-api   (lands #26 + beacon; can parallel with 1)
        ↓
[3] Publish Dev.to + listings + Show HN (prefer apex)
        ↓
[4–5] Organic + conversion loop (GSC + WA → Auto PRs)
```
