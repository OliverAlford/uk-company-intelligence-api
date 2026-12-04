# Cloudflare setup plan — brand domain on `company-api`

**Dept:** Engineering · **Date:** 4 December 2026 (Europe/London)  
**Gate:** Owner §3 (custom domains, DNS, optional paid WAF features)  
**Worker name:** `company-api` (unchanged)  
**Primary (purchased):** `ukcompanyintelligence.com` · **API host:** `api.ukcompanyintelligence.com`  
**Checklist:** [`DOMAIN_CLOUDFLARE_CHECKLIST.md`](./DOMAIN_CLOUDFLARE_CHECKLIST.md) · **Index:** [`DOMAIN_CUTOVER.md`](./DOMAIN_CUTOVER.md)

---

## Goal

Bind brand hostnames to the existing Worker so Cache API, TLS, optional rate rules, and Web Analytics work on a trusted host — without renaming the Worker or touching `wild-glade-df70`.

## Architecture (target)

```
Browser / agent
  → https://api.ukcompanyintelligence.com/*     → Worker company-api
  → https://ukcompanyintelligence.com/*         → Worker company-api (same)
  → https://www.ukcompanyintelligence.com/*     → 301 → apex
  → https://company-api.ukcompanyintel.workers.dev → keep as preview/fallback
```

Serving HTML landers and JSON API from the **same Worker** on both apex and `api.` is fine for v1 (host-agnostic routes). Prefer advertising:

- Humans / SEO: `https://ukcompanyintelligence.com`
- Agents / curl / OpenAPI server URL: `https://api.ukcompanyintelligence.com`

## Owner steps (Cloudflare dashboard)

1. **Workers & Pages → `company-api` → Settings → Domains & Routes**  
   - Add custom domain: `api.ukcompanyintelligence.com`  
   - Add custom domain: `ukcompanyintelligence.com` (apex)  
2. Confirm CF creates proxied DNS records (or add manually per DNS plan).  
3. **SSL/TLS:** Full (strict); Universal SSL / managed certs on custom hostnames.  
4. **Redirect Rules** (or Workers route helper):  
   - `www.ukcompanyintelligence.com/*` → `301` `https://ukcompanyintelligence.com/$1`  
5. **Cache:** HTML landers already send Cache-Control; Cache API becomes meaningful off workers.dev.  
6. **Optional free/cheap:** Bot Fight Mode careful with API clients; prefer path-based rate limiting on `/v1/*` only after measurement.  
7. **Never:** delete Worker, change account ownership, rotate `CH_API_KEY` without §3 rotation plan, touch `wild-glade-df70`.

## Wrangler / repo (agent-safe)

| Action | When |
|---|---|
| Keep `wrangler.toml` `name = "company-api"` | Always |
| Do **not** commit secrets | Always |
| Document custom domains in deploy runbook | This pack + `engineering/DEPLOY_RUNBOOK.md` on cutover PR |
| Update OpenAPI `servers` + `llms.txt` base | Migration day only |

Optional later (Owner): `routes` in wrangler for zone — dashboard custom domains are enough for free-plan cutover.

## Observability

| Signal | Where |
|---|---|
| Requests / errors | Workers Observability (already on) |
| Path popularity | `GET /metrics` (pathname only) |
| Visitors | Web Analytics (Analytics plan) |

## Validation

```text
npx wrangler deployments list   # Owner laptop with auth
curl -sS https://api.ukcompanyintelligence.com/v1/company/risk?number=13508008 | head
curl -sS https://api.ukcompanyintelligence.com/metrics
npm run probes -- --base https://api.ukcompanyintelligence.com --strict
```

## Explicit non-actions for agents

- No `wrangler` login / secret put / custom domain attach from agent seat.  
- No paid plan upgrades.  
- No production promote without Quality Go.
