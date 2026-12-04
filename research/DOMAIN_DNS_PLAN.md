# DNS implementation plan — `ukcompanyintelligence.com`

**Dept:** Engineering + Research · **Date:** 4 December 2026 (Europe/London)  
**Gate:** Owner §3 (nameservers, DNS records) — **purchase complete**  
**Primary:** `ukcompanyintelligence.com` (Owner-owned)  
**Index:** [`DOMAIN_CUTOVER.md`](./DOMAIN_CUTOVER.md)

---

## Goal

Point the owned `.com` zone at Cloudflare so `api.` and apex/`www` terminate on Worker `company-api` with CF-managed TLS.

## Pre-conditions

| Check | Status |
|---|---|
| `ukcompanyintelligence.com` purchased | **Done (Owner)** |
| Cloudflare account owns Worker `company-api` | Existing |
| Do **not** touch or claim `ukcompanyintel.co.uk` | Hard rule |

## Recommended zone layout

Use **Cloudflare as authoritative DNS** (change NS at registrar to CF-assigned nameservers).

| Name | Type | Proxy | Target / value | Purpose |
|---|---|---|---|---|
| `@` (apex) | AAAA/A or CNAME flatten | Proxied (orange) | Worker custom domain / CF Worker route | Canonical HTML + docs |
| `www` | CNAME | Proxied | `ukcompanyintelligence.com` | Redirect source → apex |
| `api` | CNAME | Proxied | Worker custom hostname for `company-api` | API + landers on brand host |
| Optional `docs` | CNAME | Proxied | Same as apex or `api` | Prefer paths on apex/`api` for v1 |

**Canonical:** apex; `www` → 301 apex.

### Email (optional, later)

MX / SPF / DKIM only after mailbox decision. Never put `CH_API_KEY` in TXT.

## Registrar / DNS steps (Owner) — purchase already done

1. ~~Buy domain~~ **Done.**  
2. Add zone in Cloudflare → copy assigned NS.  
3. At registrar, set NS to Cloudflare; wait for delegation.  
4. Attach Worker custom domains (CF checklist) so records/certs issue cleanly.  
5. Optional: buy `ukcompanyintelligence.co.uk` / `.uk` at retail → 301 to `.com`.  
6. Enable DNSSEC once records stable (~24–48h after bind).

## Validation

```text
dig NS ukcompanyintelligence.com +short
dig A api.ukcompanyintelligence.com +short
dig AAAA api.ukcompanyintelligence.com +short
curl -sSI https://api.ukcompanyintelligence.com/status
curl -sSI https://ukcompanyintelligence.com/
curl -sSI https://www.ukcompanyintelligence.com/  # expect 301 → apex
```

## Agent-safe prep

- Paths stay host-agnostic until migration day.  
- Marketing templates use **planned** `.com` URLs — not live submits.  
- Do not change OpenAPI `servers` until bind validated.

## Rollback

Leave or remove CF custom domains; keep workers.dev as sole public host.
