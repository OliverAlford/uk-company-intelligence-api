# API directory paste fields (Owner)

**Dept:** Marketing · **Campaign:** `launch_w1`  
**Date:** 10 December 2026 (Europe/London)  
**Do not auto-publish.** Related: [`DAY1_DIRECTORY_SUBMISSIONS.md`](./DAY1_DIRECTORY_SUBMISSIONS.md) · [`POSITIONING_ICP.md`](./POSITIONING_ICP.md)

**Positioning short:** UK company risk API for automated counterparty checks, AI agents and onboarding workflows.

---

## 1) Free Public APIs — https://www.freepublicapis.com/new

| Field | Paste |
|---|---|
| Docs / site URL | `https://ukcompanyintelligence.com/guides/free-uk-company-api` |
| Alternate docs | `https://api.ukcompanyintelligence.com/openapi.json` |
| Name | UK Company Intelligence |
| One-liner | Free UK company risk verdicts from Companies House for agents (concern, action, evidence-linked flags). |
| Auth | None (keyless during beta) |
| Base URL | `https://api.ukcompanyintelligence.com` |
| Sample call | `GET /v1/company/risk?number=13508008` |
| Honesty | Not affiliated with Companies House · not a credit score · free during beta · no payment live |

After submit, keep the listing URL for UTM tracking (`utm_source=api_dir`).

---

## 2) public-apis GitHub PR — https://github.com/public-apis/public-apis

**Helper:** https://publicapis.lol/submit  
**CONTRIBUTING:** https://github.com/public-apis/public-apis/blob/master/CONTRIBUTING.md  

| Field | Value |
|---|---|
| PR title | `Add UK Company Intelligence API` |
| Category | Business (or closest existing; keep alphabetical) |
| Auth | `No` |
| HTTPS | `Yes` |
| CORS | `Unknown` (or re-test before submit) |

**README row** (no UTM query string — list validators often reject them):

```text
| [UK Company Intelligence](https://ukcompanyintelligence.com/guides/free-uk-company-api) | UK company risk verdicts from Companies House (concern, action, flags) | No | Yes | Unknown |
```

One API per PR. Squash commits. Search open PRs first for duplicates.

---

## 3) Order vs MCP

1. Fix awesome-mcp [#22064](https://github.com/punkpeye/awesome-mcp-servers/pull/22064) ([`AWESOME_MCP_PR_READY.md`](./AWESOME_MCP_PR_READY.md))  
2. freepublicapis.com/new (this file §1)  
3. public-apis PR (this file §2)  
4. Show HN ([`SHOW_HN_NARRATIVE.md`](./SHOW_HN_NARRATIVE.md))
