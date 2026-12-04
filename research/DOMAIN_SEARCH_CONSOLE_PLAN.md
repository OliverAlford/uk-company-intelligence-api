# Search Console setup plan — `ukcompanyintelligence.com`

**Dept:** Marketing + QA · **Date:** 4 December 2026 (Europe/London)  
**Gate:** Owner Google account / property verification (§3-adjacent credential)  
**Canonical:** `https://ukcompanyintelligence.com` (domain purchased)  
**API / alternate:** `https://api.ukcompanyintelligence.com` (prefer **domain property** covering both)  
**Checklist:** [`DOMAIN_SEARCH_CONSOLE_CHECKLIST.md`](./DOMAIN_SEARCH_CONSOLE_CHECKLIST.md) · **Index:** [`DOMAIN_CUTOVER.md`](./DOMAIN_CUTOVER.md)

---

## Goal

Verify ownership of the brand domain, submit sitemaps, monitor indexing and query performance for host-agnostic SEO landers once they live on `.com`.

## Property type

| Option | Recommendation |
|---|---|
| **Domain property** `ukcompanyintelligence.com` | **Preferred** — covers apex, `www`, `api` after DNS TXT verification |
| URL-prefix `https://ukcompanyintelligence.com/` | Fallback if domain verification blocked |
| workers.dev property | Skip / do not invest — weak brand; temporary only |

## Owner steps

1. After DNS delegates to Cloudflare, open [Google Search Console](https://search.google.com/search-console).  
2. Add **Domain** property: `ukcompanyintelligence.com`.  
3. Verify via **DNS TXT** record in Cloudflare DNS (Owner adds TXT; agents may draft the record name/value in a PR comment after Owner pastes the challenge).  
4. Once verified:  
   - Submit sitemap: `https://ukcompanyintelligence.com/sitemap.xml`  
   - Also submit `https://api.ukcompanyintelligence.com/sitemap.xml` if both hosts serve the same map (or rely on domain property + single canonical host).  
5. Set preferred/canonical host via 301s (apex canonical — DNS/CF plans).  
6. Request indexing for `/`, top `/use-cases/*`, `/guides/*`, `/llms.txt` after cutover.  
7. Optional: Bing Webmaster Tools with same sitemap (Owner).

## Agent / Marketing prep (Auto)

| Task | Notes |
|---|---|
| Host-agnostic landers + `/sitemap.xml` + `/robots.txt` | Already shipping |
| Absolute sitemap locs | On migration day, switch from path-only to absolute brand URLs if GSC prefers (or keep path-relative if current generator uses paths — verify crawl) |
| No fake “indexed on brand domain” claims | Honesty |
| SERP spot-checks | Research after 2–4 weeks post-cutover |

### Sitemap note

Current Worker sitemap emits path-only `<loc>/</loc>` style entries (host-agnostic). After cutover, Engineering should emit absolute `https://ukcompanyintelligence.com{path}` (or `api.` if that is the sole public host) so GSC and scrapers resolve correctly — **code change on migration PR**, not before DNS is live.

## KPIs in GSC (first 90 days)

| Metric | Use |
|---|---|
| Indexed pages vs submitted | Coverage health |
| Top queries | Feed `KEYWORDS_P0` / new landers |
| CTR on brand queries | Trust / title tune |
| Experience / HTTPS | Confirm certs on custom host |

## Explicit non-actions

- Do not verify or submit using `ukcompanyintel.co.uk`.  
- Do not buy third-party “SEO index” services.  
- Do not claim Companies House affiliation in titles/snippets.
