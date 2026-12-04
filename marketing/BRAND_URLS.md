# Brand URL templates

**Dept:** Marketing · **Date:** 4 December 2026 (Europe/London)  
**Status:** Primary **purchased**; CF **NS updating** — do **not** submit live brand URLs until Worker custom domains respond on HTTPS  
**Policy:** [`../research/DOMAIN_CUTOVER.md`](../research/DOMAIN_CUTOVER.md)

## Live base (today)

```text
https://company-api.ukcompanyintel.workers.dev
```

Use for demos, probes, and any temporary listing that allows workers.dev. Mark as temporary in copy.

## Owned primary (after Owner DNS / CF bind)

| Role | URL |
|---|---|
| Canonical human / SEO | `https://ukcompanyintelligence.com` |
| API / agents / OpenAPI server | `https://api.ukcompanyintelligence.com` |
| WWW | `https://www.ukcompanyintelligence.com` → 301 apex |

## Planned link templates (hold publish)

```text
https://ukcompanyintelligence.com/?utm_source=devto&utm_medium=article&utm_campaign=wave1_beta&utm_content=cta_try

https://ukcompanyintelligence.com/use-cases/agent-tools?utm_source=mcp_dir&utm_medium=listing&utm_campaign=wave1_beta

https://api.ukcompanyintelligence.com/v1/company/risk?number=13508008

https://api.ukcompanyintelligence.com/llms.txt?utm_source=awesome_agents&utm_medium=listing&utm_campaign=wave1_beta

https://api.ukcompanyintelligence.com/openapi.json
```

## Rules

1. Paths are stable — only the host changes on cutover.  
2. Never put company numbers in UTM params.  
3. Do not claim brand SSL, Cache API, or Search Console until Owner confirms.  
4. Do not use or advertise `ukcompanyintel.co.uk`.  
5. After cutover: switch UTM live base per [`UTM_CONVENTIONS.md`](./UTM_CONVENTIONS.md).
