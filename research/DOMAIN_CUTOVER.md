# Domain cutover pack — `ukcompanyintelligence.com`

**Date:** 5 December 2026 (Europe/London)  
**Status:** Zone **Active** · apex + www + `api.` **live** · tip OpenAPI **1.2.0**  
**Primary:** `ukcompanyintelligence.com`  
**Live API:** `https://api.ukcompanyintelligence.com`  
**Post-launch:** [`POST_LAUNCH_EXECUTION_PLAN.md`](./POST_LAUNCH_EXECUTION_PLAN.md)

---

## Host map

| Host | Role | Status |
|---|---|---|
| `ukcompanyintelligence.com` | Canonical human + SEO | **Live 200** |
| `www.ukcompanyintelligence.com` | 301 → apex | **Live** |
| `api.ukcompanyintelligence.com` | API + landers | **Live** (wave-3/4 landers on PR #26) |
| `*.workers.dev` | Fallback / preview | Live |

---

## Done (Owner)

- [x] Purchase `ukcompanyintelligence.com`
- [x] Cloudflare nameservers / zone **Active**
- [x] Connect `api.` to Worker `company-api`
- [x] Attach apex (+ www) + tip deploy (OpenAPI 1.2.0)

## Remaining Owner

| # | Action |
|---|---|
| 1 | Search Console verify + sitemap |
| 2 | `CF_WEB_ANALYTICS_TOKEN` + redeploy |
| 3 | Merge PR #26 + redeploy (newest landers) |
| 4 | Publish listings / Show HN |
| 5 | Optional: automerge settings |

## Historical

Earlier post-bind briefings that mentioned apex **521** are superseded by this file and [`POST_LAUNCH_EXECUTION_PLAN.md`](./POST_LAUNCH_EXECUTION_PLAN.md).
