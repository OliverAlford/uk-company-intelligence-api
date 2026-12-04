# UTM conventions

**Department:** Marketing · **ROI backlog:** T-level acquisition hygiene  
**Date:** 3 December 2026 (Europe/London)  
**Status:** Active for all draft listing / campaign links

## Required params

| Param | Values |
|---|---|
| `utm_source` | `rapidapi`, `awesome_agents`, `mcp_dir`, `devto`, `hashnode`, `hn`, `ph`, `linkedin`, `x`, `manual` |
| `utm_medium` | `listing`, `article`, `social`, `referral`, `email` |
| `utm_campaign` | `wave1_beta`, `seo_<slug>`, `launch_<channel>` |

Optional: `utm_content` for A/B creatives (`cta_try`, `cta_openapi`).

## Base URL

Until Owner finalises domain, use:

`https://company-api.ukcompanyintel.workers.dev`

## Examples

```text
https://company-api.ukcompanyintel.workers.dev/?utm_source=devto&utm_medium=article&utm_campaign=wave1_beta&utm_content=cta_try

https://company-api.ukcompanyintel.workers.dev/use-cases/agent-tools?utm_source=mcp_dir&utm_medium=listing&utm_campaign=wave1_beta

https://company-api.ukcompanyintel.workers.dev/llms.txt?utm_source=awesome_agents&utm_medium=listing&utm_campaign=wave1_beta
```

## Rules

1. Never put company numbers in UTMs.  
2. Do not claim payment/analytics attribution until Cloudflare Web Analytics is live (`TRAFFIC_MEASUREMENT_PLAN.md`).  
3. Live directory submit still waits on Owner domain/brand — drafts may include UTM’d workers.dev links marked temporary.
