# Brand URL templates

**Dept:** Marketing · **Date:** 4 December 2026 (Europe/London)  
**Status:** `api.` **and** apex **live** on Worker `company-api` · www → 301 apex  
**Policy:** [`../research/POST_LAUNCH_EXECUTION_PLAN.md`](../research/POST_LAUNCH_EXECUTION_PLAN.md)

## Live API base (agents / OpenAPI)

```text
https://api.ukcompanyintelligence.com
```

## Canonical human / SEO base (prefer for listings & posts)

```text
https://ukcompanyintelligence.com
```

## Preview fallback

```text
https://company-api.ukcompanyintel.workers.dev
```

## Brand hosts

| Role | URL | Status |
|---|---|---|
| API / agents | `https://api.ukcompanyintelligence.com` | **Live** |
| Canonical human / SEO | `https://ukcompanyintelligence.com` | **Live** |
| WWW | `https://www.ukcompanyintelligence.com` → 301 apex | **Live** |

## Link templates (human / acquisition — apex)

```text
https://ukcompanyintelligence.com/?utm_source=devto&utm_medium=article&utm_campaign=launch_w1&utm_content=cta_try

https://ukcompanyintelligence.com/use-cases/agent-tools?utm_source=mcp_dir&utm_medium=listing&utm_campaign=launch_w1

https://ukcompanyintelligence.com/llms.txt?utm_source=awesome_agents&utm_medium=listing&utm_campaign=launch_w1

https://api.ukcompanyintelligence.com/v1/company/risk?number=13508008

https://api.ukcompanyintelligence.com/openapi.json
```

## Rules

1. Paths are stable across hosts.  
2. Never put company numbers in UTM params.  
3. Prefer apex for human SEO/listings; api. for agent/API demos.  
4. Do not claim full SEO indexation until GSC verify.  
5. Live directory / Dev.to / HN publish still needs Owner go.
