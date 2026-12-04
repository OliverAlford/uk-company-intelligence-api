# Domain fork A/B recommendation (advice only)

**Department:** Research · **Date:** 3 December 2026 (Europe/London)  
**Updated:** 4 December 2026 — see full strategy [`DOMAIN_STRATEGY_ASSESSMENT.md`](./DOMAIN_STRATEGY_ASSESSMENT.md)  
**Owner decision:** DNS / domain finalisation — **do not execute**

## Fork A — if brand domain is controlled

Use `api.` (or apex) on the owned brand host so Cache API + CF rate rules work. Prefer pattern peers use (`api.*`).

## Fork B — if `ukcompanyintel.co.uk` is conflicted / unavailable (**active planning baseline**)

`ukcompanyintel.co.uk` still resolves publicly (NS + A as of 4 Dec 2026). Unless Owner proves control → **Fork B**: register **`ukcompanyintelligence.co.uk`** (CEO preferred primary), keep Worker name `company-api`, redirect marketing later. Do not fight a colliding registrant. Full cutover pack: [`DOMAIN_CUTOVER.md`](./DOMAIN_CUTOVER.md).

## Research note

Historical brand-collision finding on `ukcompanyintel.co.uk` (Rapid Agentic Development Ltd) should be re-verified by Owner in registrar/WHOIS before purchase or claim.

## Recommendation to Owner

1. Confirm control of any `ukcompanyintel*` domain  
2. Proceed Fork B: purchase **`ukcompanyintelligence.co.uk`** (see DNS plan)  
3. Prioritise registration **soon after** Worker deploy — before directory/PH submit  
4. Follow [`DOMAIN_CUTOVER.md`](./DOMAIN_CUTOVER.md) (CF bind → WA → Search Console → migration)  
5. Only then publish live directory listings  

Until then: host-agnostic SEO paths on workers.dev are correct.
