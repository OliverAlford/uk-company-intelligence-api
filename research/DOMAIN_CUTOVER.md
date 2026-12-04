# Domain cutover pack — `ukcompanyintelligence.com`

**Date:** 4 December 2026 (Europe/London)  
**Status:** Zone **Active** in Cloudflare · Worker custom-domain bind still outstanding  
**Primary:** `ukcompanyintelligence.com`  
**Live today:** `https://company-api.ukcompanyintel.workers.dev` (until Worker custom domains + deploy)  
**Exact next steps:** [`DOMAIN_ACTIVE_IMPLEMENTATION.md`](./DOMAIN_ACTIVE_IMPLEMENTATION.md)

---

## Host map

| Host | Role | Status |
|---|---|---|
| `ukcompanyintelligence.com` | Canonical human + SEO | **CF zone Active** |
| `www.ukcompanyintelligence.com` | 301 → apex | Pending attach / redirect |
| `api.ukcompanyintelligence.com` | API + landers | Pending Worker custom domain |
| `*.workers.dev` | Fallback / preview | Live |

---

## Done (Owner)

- [x] Purchase `ukcompanyintelligence.com`
- [x] Cloudflare nameservers
- [x] Zone **Active**

## Remaining Owner (only when necessary)

| # | Action |
|---|---|
| 1 | Merge PR #25 + `wrangler deploy` |
| 2 | Add Worker custom domains: `api.` + apex (+ www) |
| 3 | Optional: WA site + `CF_WEB_ANALYTICS_TOKEN` |
| 4 | Optional: Search Console verify |
| 5 | Optional: automerge settings |

## Proceed immediately (Auto)

Host-aware Worker, SEO landers, marketing templates, checklists, automerge no-op — see implementation plan § Immediate vs Owner.

## Checklists

| Item | File |
|---|---|
| Exact plan (bind / WA / GSC / refs) | [`DOMAIN_ACTIVE_IMPLEMENTATION.md`](./DOMAIN_ACTIVE_IMPLEMENTATION.md) |
| Cloudflare | [`DOMAIN_CLOUDFLARE_CHECKLIST.md`](./DOMAIN_CLOUDFLARE_CHECKLIST.md) |
| Analytics | [`DOMAIN_ANALYTICS_CHECKLIST.md`](./DOMAIN_ANALYTICS_CHECKLIST.md) |
| Search Console | [`DOMAIN_SEARCH_CONSOLE_CHECKLIST.md`](./DOMAIN_SEARCH_CONSOLE_CHECKLIST.md) |
| Priority | [`DOMAIN_IMPLEMENTATION_PRIORITY.md`](./DOMAIN_IMPLEMENTATION_PRIORITY.md) |
