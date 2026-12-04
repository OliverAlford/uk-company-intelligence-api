# Cloudflare setup checklist — `ukcompanyintelligence.com`

**Dept:** Engineering (prep) · **Owner executes §3**  
**Worker:** `company-api` (do not rename) · **Never touch:** `wild-glade-df70`  
**Detail:** [`DOMAIN_CLOUDFLARE_PLAN.md`](./DOMAIN_CLOUDFLARE_PLAN.md) · [`DOMAIN_DNS_PLAN.md`](./DOMAIN_DNS_PLAN.md)

---

## Pre-flight

- [x] `ukcompanyintelligence.com` purchased
- [x] Cloudflare nameservers set
- [x] Zone **Active** in Cloudflare
- [ ] Cloudflare account is the same one that owns Worker `company-api`
- [ ] Production Worker on latest `main` deployed (or deploy immediately after bind)

## Zone + DNS (Owner)

- [x] Nameservers pointed at Cloudflare
- [x] Zone **Active**
- [ ] (Optional) Enable DNSSEC after records stable
- [ ] **Add custom domains on Worker `company-api`:** `api.ukcompanyintelligence.com`, apex, (+ www) — see [`DOMAIN_ACTIVE_IMPLEMENTATION.md`](./DOMAIN_ACTIVE_IMPLEMENTATION.md)

## Custom domains on Worker (Owner)

- [ ] Workers → `company-api` → Domains & Routes
- [ ] Add `api.ukcompanyintelligence.com`
- [ ] Add `ukcompanyintelligence.com` (apex)
- [ ] Confirm proxied DNS records exist for `@`, `www`, `api` (orange cloud)
- [ ] SSL/TLS mode: **Full (strict)**; certs Issued for both hostnames

## Redirects (Owner)

- [ ] Rule: `www.ukcompanyintelligence.com/*` → `301` `https://ukcompanyintelligence.com/$1`
- [ ] If defensive `.co.uk` / `.uk` bought later → 301 → `.com` apex

## Validate (Owner or Eng with public URLs)

```text
curl -sSI https://api.ukcompanyintelligence.com/status
curl -sSI https://ukcompanyintelligence.com/
curl -sSI https://www.ukcompanyintelligence.com/   # expect 301 → apex
curl -sS "https://api.ukcompanyintelligence.com/v1/company/risk?number=13508008" | head
npm run probes -- --base https://api.ukcompanyintelligence.com --strict
```

- [ ] `/status` OK on api + apex  
- [ ] Liquidation sample → severe / escalate  
- [ ] Probes `--strict` green  
- [ ] workers.dev still responds (fallback)

## Explicit non-actions

- [ ] No paid plan upgrade unless Owner chooses  
- [ ] No `CH_API_KEY` rotation in this checklist  
- [ ] No delete of Worker / account move  

## Gate label

**All boxes above = Owner §3** except writing this checklist / probe docs (Auto).
