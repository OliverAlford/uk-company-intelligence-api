# Domain fork A/B recommendation (advice only)

**Department:** Research · **Date:** 3 December 2026 (Europe/London)  
**Owner decision:** DNS / domain finalisation — **do not execute**

## Fork A — if brand domain is controlled

Use `api.` (or apex) on the owned brand host so Cache API + CF rate rules work. Prefer pattern peers use (`api.*`).

## Fork B — if `ukcompanyintel.co.uk` is conflicted / unavailable

Register a clean new brand host; keep Worker name `company-api`; redirect marketing later. Do not fight a colliding registrant.

## Research note

Historical brand-collision finding on `ukcompanyintel.co.uk` (Rapid Agentic Development Ltd) should be re-verified by Owner in registrar/WHOIS before purchase.

## Recommendation to Owner

1. Confirm control of any `ukcompanyintel*` domain  
2. If unclear → Fork B  
3. Enable Cloudflare Web Analytics on the chosen host  
4. Only then publish live directory listings  

Until then: host-agnostic SEO paths on workers.dev are correct.
