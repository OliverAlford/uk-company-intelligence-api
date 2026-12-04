# Analytics setup checklist — brand host

**Dept:** Marketing + Engineering + QA · **Owner §3 for token**  
**Primary host:** `ukcompanyintelligence.com` · optional `api.`  
**Detail:** [`DOMAIN_ANALYTICS_PLAN.md`](./DOMAIN_ANALYTICS_PLAN.md)

---

## Stack reminder

| Layer | Tool |
|---|---|
| Visitors (HTML) | Cloudflare Web Analytics (cookieless) |
| API / product | `GET /metrics` (pathname only) |
| Ops | Workers Observability |
| Search | Search Console (separate checklist) |
| Avoid now | GA4, Meta pixel, paid SEO suites |

## Owner (optional but recommended)

- [ ] CF → Web Analytics → Add site for **`ukcompanyintelligence.com`**
- [ ] `npx wrangler secret put CF_WEB_ANALYTICS_TOKEN` (then redeploy)
- [ ] Confirm WA dashboard shows hits

Prefer secret put over pasting the token into chat/PRs.

## Engineering (Auto — shipped)

- [x] WA beacon injects only when `CF_WEB_ANALYTICS_TOKEN` is set (HTML only)
- [x] CSP allowlist widens only when token present; JSON stays `default-src 'none'`
- [x] Missing token = no script (safe default)
- [x] Tests cover inject + CSP

## Agent-safe now (no token)

- [x] `/metrics` path counters
- [x] UTM + brand URL templates
- [x] Host-aware sitemap / OpenAPI after bind

## Gate label

| Step | Gate |
|---|---|
| Create WA site + secret put | **Owner §3** (optional) |
| Beacon / CSP code | **Done (Auto)** |
| Paid analytics vendor | **Defer** |
