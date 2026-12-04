# UTM conventions

**Department:** Marketing · **ROI backlog:** T-level acquisition hygiene  
**Date:** 3 December 2026 (Europe/London)  
**Updated:** 4 December 2026 — preferred primary planned  
**Status:** Active for all draft listing / campaign links

## Required params

| Param | Values |
|---|---|
| `utm_source` | `rapidapi`, `awesome_agents`, `mcp_dir`, `devto`, `hashnode`, `hn`, `ph`, `linkedin`, `x`, `manual` |
| `utm_medium` | `listing`, `article`, `social`, `referral`, `email` |
| `utm_campaign` | `wave1_beta`, `seo_<slug>`, `launch_<channel>` |

Optional: `utm_content` for A/B creatives (`cta_try`, `cta_openapi`, `cta_changes`).

## Base URL

**Live API (custom domain connected):**

`https://api.ukcompanyintelligence.com`

**Human / SEO apex (attach pending — 521 today):**

`https://ukcompanyintelligence.com`

**Preview fallback:** `https://company-api.ukcompanyintel.workers.dev`

See [`BRAND_URLS.md`](./BRAND_URLS.md) · plan [`../research/POST_BIND_EXECUTION_PLAN.md`](../research/POST_BIND_EXECUTION_PLAN.md).

## Examples (live API host)

```text
https://api.ukcompanyintelligence.com/?utm_source=devto&utm_medium=article&utm_campaign=wave1_beta&utm_content=cta_try

https://api.ukcompanyintelligence.com/use-cases/agent-tools?utm_source=mcp_dir&utm_medium=listing&utm_campaign=wave1_beta

https://api.ukcompanyintelligence.com/llms.txt?utm_source=awesome_agents&utm_medium=listing&utm_campaign=wave1_beta
```

## Rules

1. Never put company numbers in UTMs.  
2. Do not claim Web Analytics attribution until Owner sets `CF_WEB_ANALYTICS_TOKEN` and redeploys.  
3. Live directory submit: prefer after deploy of current tip (landers/`/metrics`); apex preferred for human SEO listings.
