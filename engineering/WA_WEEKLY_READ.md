# Cloudflare Web Analytics — weekly read (Auto)

**Dept:** Engineering + Marketing · **Date:** 5 December 2026 (Europe/London)  
**Status:** Owner reports WA **collecting** for `ukcompanyintelligence.com`  
**Funnel:** [`../marketing/GROWTH_FUNNEL.md`](../marketing/GROWTH_FUNNEL.md)  
**Beacon:** HTML beacon still needs Owner `CF_WEB_ANALYTICS_TOKEN` + redeploy

---

## Purpose

Turn WA into one weekly growth action without waiting for GSC or `/metrics`.

## Checklist (15 minutes)

1. **Visits trend** — WoW up/down? Note deploy or campaign dates.  
2. **Top pages** — Is `/` dominant? Any lander paths yet? (Wave-3/4 landers need PR #26 merge+redeploy.)  
3. **Referrers** — Empty / Direct / AI / social? File acquisition follow-ups.  
4. **Countries** — Expect UK-heavy; odd spikes → bot or campaign.  
5. **Bounce / engagement proxy** — If available, flag thin pages for conversion copy.  
6. **Gaps** — If HTML pages show weak visits while API is used elsewhere, confirm Worker beacon (`CF_WEB_ANALYTICS_TOKEN` + tip deploy).  
7. **One action** — Ship or brief exactly one: lander, CTA, internal link, or acquisition paste.

## After tip deploy, also

```bash
curl -sS https://api.ukcompanyintelligence.com/metrics | jq .
curl -sS https://api.ukcompanyintelligence.com/ | grep -F cloudflareinsights || echo "no beacon"
curl -sS https://ukcompanyintelligence.com/ | grep -F cloudflareinsights || echo "no beacon on apex"
```

Compare WA top pages ↔ `/metrics` pathnames (no company numbers).

## Honesty

No revenue claims from WA. No company numbers in notes committed to the repo.
