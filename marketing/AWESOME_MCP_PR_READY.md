# awesome-mcp-servers — Owner PR fix

**Dept:** Marketing · **Date:** 10 December 2026 (Europe/London)  
**Upstream PR (open):** https://github.com/punkpeye/awesome-mcp-servers/pull/22064  
**Fork branch:** `OliverAlford/awesome-mcp-servers` → `patch-1`  
**Glama listing (approved):** https://glama.ai/mcp/servers/OliverAlford/uk-company-intelligence-api  

## Bot status (needs Owner edit)

Labels on #22064: `missing-glama` · `missing-emoji` · `valid-name`

Current bad line (double bullet, no badge, no emojis, wrong alphabetical neighbourhood):

```markdown
- - [OliverAlford/uk-company-intelligence-api](https://github.com/OliverAlford/uk-company-intelligence-api) - UK company risk API …
```

## Exact replacement line

Put this under **Finance & Fintech**, after `olgasafonova/gleif-mcp-server`, before `omni-fun-mcp-server`:

```markdown
- [OliverAlford/uk-company-intelligence-api](https://github.com/OliverAlford/uk-company-intelligence-api) [![OliverAlford/uk-company-intelligence-api MCP server](https://glama.ai/mcp/servers/OliverAlford/uk-company-intelligence-api/badges/score.svg)](https://glama.ai/mcp/servers/OliverAlford/uk-company-intelligence-api) 📇 ☁️ 🍎 🪟 🐧 - UK company risk API for automated counterparty checks, AI agents and onboarding workflows.
```

## Owner steps (≈2 minutes)

1. Open https://github.com/OliverAlford/awesome-mcp-servers/edit/patch-1/README.md  
   (or edit via the Files changed tab on PR #22064).  
2. **Delete** the bad `- - [OliverAlford/…` line.  
3. **Insert** the exact replacement line in Finance & Fintech (alpha between GLEIF and omni-fun). Rebase/update from `punkpeye:main` if the section moved.  
4. Commit to `patch-1` (updates PR #22064).  
5. Wait for bot: expect `has-glama` + `has-emoji`.  
6. Optional: retitle PR to `Add OliverAlford/uk-company-intelligence-api`.

Auto cannot push to `OliverAlford/awesome-mcp-servers` (GitHub App 403) or comment on the upstream PR.
