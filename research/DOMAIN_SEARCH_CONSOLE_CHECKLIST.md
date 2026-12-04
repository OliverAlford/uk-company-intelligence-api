# Search Console setup checklist — `ukcompanyintelligence.com`

**Dept:** Marketing + QA · **Owner Google account**  
**Canonical:** `https://ukcompanyintelligence.com`  
**API host:** `https://api.ukcompanyintelligence.com`  
**Detail:** [`DOMAIN_SEARCH_CONSOLE_PLAN.md`](./DOMAIN_SEARCH_CONSOLE_PLAN.md)

---

## Preconditions

- [x] CF zone **Active** for `ukcompanyintelligence.com`
- [ ] Apex + `api` serve Worker over HTTPS (custom domains attached)
- [ ] `/sitemap.xml` and `/robots.txt` reachable on canonical host (host-aware in PR #25)
- [ ] Prefer **domain property** (covers apex, www, api)

## Owner

- [ ] Open Google Search Console → Add property → **Domain**: `ukcompanyintelligence.com`
- [ ] Add DNS TXT verification record in Cloudflare DNS
- [ ] Click Verify
- [ ] Submit sitemap: `https://ukcompanyintelligence.com/sitemap.xml`
- [ ] (Optional) Bing Webmaster Tools with same sitemap
- [ ] Request indexing for `/`, top `/use-cases/*`, `/guides/*`, `/llms.txt`

## Engineering (Auto after bind — migration PR)

- [ ] Switch sitemap `<loc>` to absolute `https://ukcompanyintelligence.com{path}`
- [ ] Keep `/robots.txt` Sitemap line correct
- [ ] Do **not** change live OpenAPI/`llms` bases until Owner confirms hosts live

## Marketing / Research (Auto after verify)

- [ ] Track GSC coverage + query report weekly
- [ ] Feed new landers from top queries / `KEYWORDS_P0`
- [ ] No claims of affiliation with Companies House in titles

## Explicit non-actions

- [ ] Do not verify `ukcompanyintel.co.uk`
- [ ] Do not invest in workers.dev as a long-term GSC property
- [ ] Do not buy “guaranteed indexing” services

## Gate label

| Step | Gate |
|---|---|
| GSC property + DNS TXT + verify | **Owner** |
| Absolute sitemap + robots polish | **Auto** (after bind) |
| Weekly SERP / GSC review | **Auto** |
