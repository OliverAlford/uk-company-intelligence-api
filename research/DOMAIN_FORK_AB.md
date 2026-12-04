# Domain fork A/B recommendation (advice only)

**Department:** Research · **Date:** 3 December 2026 (Europe/London)  
**Updated:** 4 December 2026 — primary **`ukcompanyintelligence.com` purchased**  
**Owner remaining:** DNS / bind — **do not execute from agents**  
**Cutover:** [`DOMAIN_CUTOVER.md`](./DOMAIN_CUTOVER.md)

## Fork A — if brand domain is controlled

Use `api.` (or apex) on the owned brand host so Cache API + CF rate rules work. Prefer pattern peers use (`api.*`).

**Status:** Owner owns `ukcompanyintelligence.com` → proceed Fork A on that host (NS + Worker bind still outstanding).

## Fork B — `ukcompanyintel.co.uk` conflicted / unavailable

`ukcompanyintel.co.uk` still resolves publicly (NS + A as of 4 Dec 2026). Do not fight that registrant. Fork B outcome **achieved** via owned **`ukcompanyintelligence.com`**.

## Research note

Historical brand-collision finding on `ukcompanyintel.co.uk` (Rapid Agentic Development Ltd) remains: do not claim it.

## Recommendation to Owner (next)

1. Deploy latest `main` to `company-api`  
2. Point `ukcompanyintelligence.com` NS to Cloudflare; attach `api.` + apex  
3. Follow Cloudflare / Analytics / GSC checklists in the cutover pack  
4. Then publish live directory listings  

Until bind: host-agnostic SEO paths on workers.dev remain correct.
