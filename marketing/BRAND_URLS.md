# Brand URL templates

**Dept:** Marketing · **Date:** 4 December 2026 (Europe/London)  
**Status:** Planning — do **not** submit live brand URLs until Owner completes DNS bind  
**Policy:** [`../research/DOMAIN_CUTOVER.md`](../research/DOMAIN_CUTOVER.md)

## Live base (today)

```text
https://company-api.ukcompanyintel.workers.dev
```

Use for demos, probes, and any temporary listing that allows workers.dev. Mark as temporary in copy.

## Planned primary (after Owner §3 cutover)

| Role | URL |
|---|---|
| Canonical human / SEO | `https://ukcompanyintelligence.co.uk` |
| API / agents / OpenAPI server | `https://api.ukcompanyintelligence.co.uk` |
| WWW | `https://www.ukcompanyintelligence.co.uk` → 301 apex |

## Planned link templates (hold publish)

```text
https://ukcompanyintelligence.co.uk/?utm_source=devto&utm_medium=article&utm_campaign=wave1_beta&utm_content=cta_try

https://ukcompanyintelligence.co.uk/use-cases/agent-tools?utm_source=mcp_dir&utm_medium=listing&utm_campaign=wave1_beta

https://api.ukcompanyintelligence.co.uk/v1/company/risk?number=13508008

https://api.ukcompanyintelligence.co.uk/llms.txt?utm_source=awesome_agents&utm_medium=listing&utm_campaign=wave1_beta

https://api.ukcompanyintelligence.co.uk/openapi.json
```

## Rules

1. Paths are stable — only the host changes on cutover.  
2. Never put company numbers in UTM params.  
3. Do not claim brand SSL, Cache API, or Search Console until Owner confirms.  
4. Do not use or advertise `ukcompanyintel.co.uk`.  
5. After cutover: switch UTM live base per [`UTM_CONVENTIONS.md`](./UTM_CONVENTIONS.md).
