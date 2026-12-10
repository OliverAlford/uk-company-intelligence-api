# UTM conventions

**Department:** Marketing · **Date:** 4 December 2026 (Europe/London)  
**Status:** Active — tip + apex live

## Required params

| Param | Values |
|---|---|
| `utm_source` | `rapidapi`, `awesome_agents`, `mcp_dir`, `devto`, `hashnode`, `hn`, `ph`, `linkedin`, `x`, `manual` |
| `utm_medium` | `listing`, `article`, `social`, `referral`, `email` |
| `utm_campaign` | `launch_w1` **(current)**, `growth_wa` (legacy), `wave1_beta`, `seo_<slug>`, `launch_<channel>` |

Optional: `utm_content` for A/B creatives (`cta_try`, `cta_openapi`, `cta_changes`).

## Base URL

**Human / SEO (prefer for posts & listings):** `https://ukcompanyintelligence.com`  
**API / agents:** `https://api.ukcompanyintelligence.com`  
**Preview fallback:** `https://company-api.ukcompanyintel.workers.dev`

See [`BRAND_URLS.md`](./BRAND_URLS.md) · [`../research/POST_LAUNCH_EXECUTION_PLAN.md`](../research/POST_LAUNCH_EXECUTION_PLAN.md).

## Examples (apex)

```text
https://ukcompanyintelligence.com/?utm_source=devto&utm_medium=article&utm_campaign=launch_w1&utm_content=cta_try

https://ukcompanyintelligence.com/use-cases/agent-tools?utm_source=mcp_dir&utm_medium=listing&utm_campaign=launch_w1

https://ukcompanyintelligence.com/llms.txt?utm_source=awesome_agents&utm_medium=listing&utm_campaign=launch_w1
```

## Rules

1. Never put company numbers in UTMs.  
2. Do not claim full WA HTML attribution until Owner sets `CF_WEB_ANALYTICS_TOKEN` and redeploys.  
3. Live directory / Dev.to / HN / X publish still needs Owner go.
