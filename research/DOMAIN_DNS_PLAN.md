# DNS implementation plan — `ukcompanyintelligence.co.uk`

**Dept:** Engineering + Research · **Date:** 4 December 2026 (Europe/London)  
**Gate:** Owner §3 (registrar, nameservers, DNS records)  
**Primary:** `ukcompanyintelligence.co.uk`  
**Index:** [`DOMAIN_CUTOVER.md`](./DOMAIN_CUTOVER.md)

---

## Goal

Point the brand zone at Cloudflare so `api.` (and apex/`www`) terminate on Worker `company-api` with CF-managed TLS.

## Pre-conditions

| Check | Owner |
|---|---|
| Domain available / purchased at Nominet-accredited registrar | §3 |
| Cloudflare account that already owns Worker `company-api` | Existing |
| Do **not** touch or claim `ukcompanyintel.co.uk` | Hard rule |

## Recommended zone layout

Use **Cloudflare as authoritative DNS** (change NS at registrar to CF-assigned nameservers).

| Name | Type | Proxy | Target / value | Purpose |
|---|---|---|---|---|
| `@` (apex) | AAAA/A or CNAME flatten | Proxied (orange) | Worker custom domain / CF Worker route | Canonical HTML + docs |
| `www` | CNAME | Proxied | `ukcompanyintelligence.co.uk` | Redirect source → apex |
| `api` | CNAME | Proxied | Worker custom hostname for `company-api` | API + landers on brand host |
| Optional `docs` | CNAME | Proxied | Same as apex or `api` | Only if split docs later — prefer paths on apex/`api` for v1 |

**Canonical choice:** apex is canonical; `www` → 301 apex. Do not run two competing content hosts.

### Email (optional, later)

| Name | Type | Notes |
|---|---|---|
| MX / SPF / DKIM | As provider requires | Cloudflare Email Routing **or** Google Workspace — not required for API launch |
| TXT `_dmarc` | Later | After mailbox decision |

Do **not** put `CH_API_KEY` or any secret in TXT records.

## Registrar steps (Owner)

1. Buy `ukcompanyintelligence.co.uk` (and cheap `.uk` / `.com` defensives if available at retail).  
2. Add zone in Cloudflare → copy assigned NS.  
3. At registrar, set NS to Cloudflare; wait for delegation.  
4. Create records in table above **after** Worker custom domains exist (or add CF custom domains first so certs issue cleanly — see Cloudflare plan).  
5. Enable DNSSEC in Cloudflare once records stable (~24–48h after cutover).

## Validation checklist (post-NS)

```text
dig NS ukcompanyintelligence.co.uk +short          # CF nameservers
dig A api.ukcompanyintelligence.co.uk +short       # CF anycast (proxied)
dig AAAA api.ukcompanyintelligence.co.uk +short
curl -sSI https://api.ukcompanyintelligence.co.uk/status
curl -sSI https://ukcompanyintelligence.co.uk/
curl -sSI https://www.ukcompanyintelligence.co.uk/  # expect 301 → apex
```

## Agent-safe prep (no §3)

- Keep paths host-agnostic (`/`, `/use-cases/*`, `/v1/...`).  
- Document future base URLs in Marketing templates as **planned**, not live.  
- Do not change live OpenAPI `servers` URL until migration day (see migration plan).

## Rollback

Revert NS to registrar parking **or** delete CF custom domain and leave workers.dev as sole public host. Keep workers.dev route always available as emergency fallback.
