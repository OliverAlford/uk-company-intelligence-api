# Exact implementation plan — Cloudflare zone Active

**Date:** 4 December 2026 (Europe/London)  
**Primary:** `ukcompanyintelligence.com` (**Active** in Cloudflare)  
**Worker:** `company-api`  
**Live until bind:** `https://company-api.ukcompanyintel.workers.dev`  
**Code already prepared:** host-aware OpenAPI/llms/sitemap, www→apex 301, optional WA beacon (`CF_WEB_ANALYTICS_TOKEN`) — PR #25  

---

## Immediate vs Owner

| Proceed **now** (Auto / agents) | Needs **Owner** |
|---|---|
| Keep shipping SEO landers, dual CTAs, honesty lint | Merge PR #25 (and other greens) |
| Docs/marketing templates pointing at planned `.com` hosts | `wrangler deploy` after merge |
| Host-aware Worker code (already in #25) | **Add Worker custom domains** `api.` + apex (+ www) |
| Automerge workflow (no-op without settings) | Create Web Analytics site + `wrangler secret put CF_WEB_ANALYTICS_TOKEN` |
| GSC readiness docs + absolute sitemap behaviour | Search Console domain verify (DNS TXT) |
| Listing **drafts** with `.com` UTMs (hold live submit) | Live directory / HN / PH submit after HTTPS works |
| Probe commands documented for brand host | Optional: Allow auto-merge + `AUTOMERGE_TOKEN` |

**Agents will not** attach custom domains, put secrets, merge, deploy, or submit live listings.

---

## 1. Connect `api.ukcompanyintelligence.com` to the Worker

### Goal

`https://api.ukcompanyintelligence.com/*` → Worker `company-api` (same routes as workers.dev).  
Also attach apex `ukcompanyintelligence.com` so SEO landers have a brand human host.

### Exact Owner steps (Cloudflare dashboard)

1. Open **Workers & Pages** → **`company-api`** → **Settings** → **Domains & Routes** (or **Triggers** → **Custom Domains**).  
2. **Add Custom Domain** → `api.ukcompanyintelligence.com` → confirm.  
   - Cloudflare will create/confirm the proxied DNS record in the Active zone.  
3. **Add Custom Domain** → `ukcompanyintelligence.com` (apex).  
4. **Add Custom Domain** → `www.ukcompanyintelligence.com` **or** add a **Redirect Rule**:  
   - If www is attached to the Worker: code already 301s www → apex.  
   - If using Redirect Rule only: `www.ukcompanyintelligence.com/*` → `301` `https://ukcompanyintelligence.com/$1`.  
5. Wait until each hostname shows **SSL: Active** / certificate **Issued**.  
6. SSL/TLS mode for the zone: **Full (strict)**.

### Validate (anyone; public)

```bash
dig NS ukcompanyintelligence.com +short
dig A api.ukcompanyintelligence.com +short
curl -sSI https://api.ukcompanyintelligence.com/status
curl -sSI https://ukcompanyintelligence.com/
curl -sSI https://www.ukcompanyintelligence.com/   # expect 301 → apex
curl -sS "https://api.ukcompanyintelligence.com/v1/company/risk?number=13508008" | head
npm run probes -- --base https://api.ukcompanyintelligence.com --strict
```

### After bind + deploy of PR #25

No manual OpenAPI URL rewrite PR: request `Host` drives `/openapi.json` servers, `/llms.txt`, sitemap, homepage curl.

### Owner gate

**Yes — §3 DNS/custom domain bind.** Agents cannot complete step 2–4.

---

## 2. Enable Cloudflare Web Analytics

### Goal

Cookieless page analytics on brand HTML; API stays on `/metrics` + Workers Observability.

### Exact Owner steps

1. Cloudflare → **Web Analytics** → **Add a site**.  
2. Hostname: `ukcompanyintelligence.com` (and optionally `api.ukcompanyintelligence.com` if WA requires a second site).  
3. Copy the **site token**.  
4. On a machine with Wrangler auth to this account:

```bash
npx wrangler secret put CF_WEB_ANALYTICS_TOKEN
# paste token when prompted
npx wrangler deploy   # or deploy after merging #25 so beacon code is live
```

### Already in code (PR #25) — no Eng wait after secret

- HTML pages inject beacon **only** when `CF_WEB_ANALYTICS_TOKEN` is set.  
- CSP widens for `static.cloudflareinsights.com` only when token present.  
- JSON API CSP stays locked down.  
- Invalid/empty token → no script.

### Validate

- Load `https://ukcompanyintelligence.com/` (or api host serving HTML).  
- View source: beacon script present.  
- WA dashboard shows page views within a few minutes.

### Owner gate

**Yes — create site + secret put.** Beacon wiring is **Auto done**.

---

## 3. Search Console readiness

### Goal

Domain property for `ukcompanyintelligence.com`, sitemap submitted, indexing of landers.

### Preconditions

- Zone Active (**done**).  
- Apex (and ideally `api.`) serving Worker over HTTPS (step 1).  
- Deploy includes host-aware absolute sitemap (PR #25).

### Exact Owner steps

1. [Google Search Console](https://search.google.com/search-console) → **Add property** → **Domain** → `ukcompanyintelligence.com`.  
2. Copy the DNS TXT verification record.  
3. Cloudflare → DNS → Add **TXT** as instructed → Verify.  
4. Sitemaps → submit:

```text
https://ukcompanyintelligence.com/sitemap.xml
```

(Optional also `https://api.ukcompanyintelligence.com/sitemap.xml` — same Worker map.)

5. Request indexing for `/`, top `/use-cases/*`, `/guides/*`, `/llms.txt`.  
6. Optional: Bing Webmaster Tools with the same sitemap.

### Agent-ready now

- Absolute sitemap locs from request host (PR #25).  
- `research/DOMAIN_SEARCH_CONSOLE_CHECKLIST.md` + SERP post-cutover plan.  
- Host-agnostic landers already in sitemap paths.

### Owner gate

**Yes — Google account + DNS TXT verify.** Agents prepare only.

---

## 4. Update SEO, marketing, and documentation references

### Canonical hosts (going forward)

| Role | URL |
|---|---|
| Human / SEO canonical | `https://ukcompanyintelligence.com` |
| API / agents / OpenAPI | `https://api.ukcompanyintelligence.com` |
| WWW | `https://www.ukcompanyintelligence.com` → 301 apex |
| Fallback / preview | `https://company-api.ukcompanyintel.workers.dev` |

### Auto updates (this PR / continuous)

| Surface | Action | Status |
|---|---|---|
| Cutover pack + checklists | Mark zone **Active**; exact bind/WA/GSC steps | This commit |
| `marketing/BRAND_URLS.md` / UTM / listings | Preferred = `.com`; live submit held until HTTPS | This commit |
| Worker OpenAPI/llms/sitemap/home | Host-aware (no hard cutover PR later) | PR #25 code |
| SEO landers + dual CTAs | Ship / keep expanding from KEYWORDS_P0 | PR #25 + queue |
| README / PROJECT_VISION | Note owned primary + fallback workers.dev | This commit |
| Deploy runbook | Custom domain + WA secret commands | Already + refresh |

### Hold until Owner confirms HTTPS on `api.`

- Live directory / MCP marketplace **submit**  
- Show HN / PH **publish** with brand URL  
- Claiming “Cache API live on custom domain” in marketing

### After HTTPS green (Marketing Auto)

1. Switch UTM **live** base in `UTM_CONVENTIONS.md` to `.com`.  
2. Refresh acquisition drafts to brand URLs only.  
3. Owner approves live submits.

---

## Recommended sequence (clock order)

```text
[Owner] Merge PR #25 (+ other greens as desired)
[Owner] wrangler deploy
[Owner] Add custom domains: api. + apex (+ www)
[Anyone] Validate curls / probes on api.
[Owner] WA site + secret put CF_WEB_ANALYTICS_TOKEN + redeploy
[Owner] Search Console domain verify + sitemap
[Auto]  Marketing: flip UTM live base; listing copy final
[Owner] Go-live directory / launch posts
```

## Success criteria

| Check | Pass |
|---|---|
| `GET https://api.ukcompanyintelligence.com/status` | `ok: true` |
| Risk sample `13508008` | severe / escalate |
| OpenAPI `servers[0].url` on api host | `https://api.ukcompanyintelligence.com` |
| Sitemap locs | Absolute `https://ukcompanyintelligence.com/...` or api origin |
| WA (if enabled) | Beacon in HTML; dashboard hits |
| GSC | Property verified; sitemap processed |

## Related files

- [`DOMAIN_CUTOVER.md`](./DOMAIN_CUTOVER.md)  
- [`DOMAIN_CLOUDFLARE_CHECKLIST.md`](./DOMAIN_CLOUDFLARE_CHECKLIST.md)  
- [`DOMAIN_ANALYTICS_CHECKLIST.md`](./DOMAIN_ANALYTICS_CHECKLIST.md)  
- [`DOMAIN_SEARCH_CONSOLE_CHECKLIST.md`](./DOMAIN_SEARCH_CONSOLE_CHECKLIST.md)  
- [`DOMAIN_IMPLEMENTATION_PRIORITY.md`](./DOMAIN_IMPLEMENTATION_PRIORITY.md)  
- [`../marketing/BRAND_URLS.md`](../marketing/BRAND_URLS.md)  
