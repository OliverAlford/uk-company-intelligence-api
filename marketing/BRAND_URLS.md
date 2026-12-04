# Brand URL templates

**Dept:** Marketing · **Date:** 4 December 2026 (Europe/London)  
**Status:** `api.ukcompanyintelligence.com` **live** on Worker · apex attach still pending (521)  
**Policy:** [`../research/POST_BIND_EXECUTION_PLAN.md`](../research/POST_BIND_EXECUTION_PLAN.md)

## Live API base (use now)

```text
https://api.ukcompanyintelligence.com
```

Use for demos, agent tools, OpenAPI, llms.txt, and UTM’d API links.

## Preview fallback

```text
https://company-api.ukcompanyintel.workers.dev
```

## Brand hosts

| Role | URL | Status |
|---|---|---|
| API / agents | `https://api.ukcompanyintelligence.com` | **Live** |
| Canonical human / SEO | `https://ukcompanyintelligence.com` | Zone Active; Worker attach pending |
| WWW | `https://www.ukcompanyintelligence.com` → 301 apex | Pending |

## Link templates

```text
https://api.ukcompanyintelligence.com/?utm_source=devto&utm_medium=article&utm_campaign=wave1_beta&utm_content=cta_try

https://api.ukcompanyintelligence.com/use-cases/agent-tools?utm_source=mcp_dir&utm_medium=listing&utm_campaign=wave1_beta

https://api.ukcompanyintelligence.com/v1/company/risk?number=13508008

https://api.ukcompanyintelligence.com/llms.txt?utm_source=awesome_agents&utm_medium=listing&utm_campaign=wave1_beta

https://api.ukcompanyintelligence.com/openapi.json
```

After apex attach, prefer human landers on `https://ukcompanyintelligence.com/...` with same paths.

## Rules

1. Paths are stable across hosts.  
2. Never put company numbers in UTM params.  
3. Do not claim Web Analytics or full SEO indexation until WA token + GSC verify.  
4. Do not advertise `ukcompanyintel.co.uk`.  
5. Hold live directory submit until current tip deploy (landers/`/metrics`); prefer apex for human-facing listings.
