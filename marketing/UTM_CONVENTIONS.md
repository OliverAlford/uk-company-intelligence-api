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

**Live (today):**

`https://company-api.ukcompanyintel.workers.dev`

**Owned primary (CF zone Active; use in drafts only until Worker bind HTTPS):**

`https://ukcompanyintelligence.com` (landers) · `https://api.ukcompanyintelligence.com` (API / llms / OpenAPI)  
Exact bind steps: [`../research/DOMAIN_ACTIVE_IMPLEMENTATION.md`](../research/DOMAIN_ACTIVE_IMPLEMENTATION.md).

See [`BRAND_URLS.md`](./BRAND_URLS.md) for full templates.

## Examples (live temporary host)

```text
https://company-api.ukcompanyintel.workers.dev/?utm_source=devto&utm_medium=article&utm_campaign=wave1_beta&utm_content=cta_try

https://company-api.ukcompanyintel.workers.dev/use-cases/agent-tools?utm_source=mcp_dir&utm_medium=listing&utm_campaign=wave1_beta

https://company-api.ukcompanyintel.workers.dev/llms.txt?utm_source=awesome_agents&utm_medium=listing&utm_campaign=wave1_beta
```

## Rules

1. Never put company numbers in UTMs.  
2. Do not claim payment/analytics attribution until Cloudflare Web Analytics is live.  
3. Live directory submit still waits on Owner domain bind — drafts may include UTM’d workers.dev links marked temporary, or planned brand URLs marked **not live**.
