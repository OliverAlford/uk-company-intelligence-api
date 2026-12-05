# Domain fork A/B recommendation (advice only)

**Department:** Research · **Date:** 3 December 2026 (Europe/London)  
**Updated:** 5 December 2026 — apex + `api.` **live**  
**Cutover:** [`DOMAIN_CUTOVER.md`](./DOMAIN_CUTOVER.md)

## Fork A — brand domain controlled (chosen)

Use owned `ukcompanyintelligence.com` with `api.` for product and apex for humans.

**Status:** **Done** — apex 200, www→apex 301, `api.` live on Worker `company-api`.

## Fork B — `ukcompanyintel.co.uk` conflicted

`ukcompanyintel.co.uk` remains a different registrant. Do not claim it. Fork B outcome achieved via **`ukcompanyintelligence.com`**.

## Remaining Owner (not fork choice)

1. GSC domain verify + sitemap  
2. `CF_WEB_ANALYTICS_TOKEN` + redeploy  
3. Merge PR #26 + redeploy newest landers  
4. Publish listings  

## Research note

Do not purchase or bind additional domains without Owner §3.
