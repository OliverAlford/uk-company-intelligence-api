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

## Owner

- [ ] CF → Web Analytics → Add site for **`ukcompanyintelligence.com`**
- [ ] (Optional) second site / hostname for `api.ukcompanyintelligence.com` if needed
- [ ] Copy site token to Engineering via private channel (**not** public PR / chat paste)
- [ ] Confirm WA dashboard shows hits after Eng ships beacon

## Engineering (Auto after token received)

- [ ] Add WA beacon **only** to HTML (`home.ts`, `landers.ts`) — never JSON
- [ ] CSP allowlist for WA script host on HTML responses only
- [ ] Keep JSON CSP `default-src 'none'`
- [ ] Env/placeholder pattern so missing token does not break pages
- [ ] Open PR → CI → honesty + CSP regression

## QA

- [ ] No company numbers / query strings in analytics payloads
- [ ] Honesty lint still green
- [ ] Spot-check lander + homepage load with beacon

## Agent-safe now (no token)

- [x] `/metrics` path counters in product
- [x] UTM conventions + brand URL templates
- [ ] KPI board: lander view → risk call → changes poll (docs)

## Gate label

| Step | Gate |
|---|---|
| Create WA site + token value | **Owner §3** |
| Wire beacon / CSP / tests | **Auto** (after token) |
| Paid analytics vendor | **Owner §3** — defer |
