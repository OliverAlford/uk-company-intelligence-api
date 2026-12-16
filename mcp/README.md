# uk-company-risk-mcp

MCP server for **UK company counterparty risk**. Ask your AI agent "should we onboard this company?" and get a verdict from Companies House register data: concern level, recommended action, evidence-linked flags and what was not checked.

- **No API key, no account, no signup.** Free during beta.
- **Four tools:** name search, risk verdict, material changes, bulk screening (max 10).
- **Not a credit score.** Register and filing signals only. Not affiliated with Companies House.

## Install in under 60 seconds

Requires Node.js 18+. Nothing to clone, nothing to configure.

### Claude Code

```bash
claude mcp add uk-company-risk -- npx -y uk-company-risk-mcp
```

### Claude Desktop, Cursor, Windsurf, Cline

Add this to your MCP config (`claude_desktop_config.json`, `~/.cursor/mcp.json`, and so on):

```json
{
  "mcpServers": {
    "uk-company-risk": {
      "command": "npx",
      "args": ["-y", "uk-company-risk-mcp"]
    }
  }
}
```

### VS Code

Add to `.vscode/mcp.json`:

```json
{
  "servers": {
    "uk-company-risk": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "uk-company-risk-mcp"]
    }
  }
}
```

Restart the client, then try: **"Check UK company 13508008 before we sign a contract."**

## Tools

| Tool | What it does | Input |
|---|---|---|
| `uk_company_search` | Resolve a company name to Companies House numbers | `q` |
| `uk_company_risk` | Counterparty verdict: concern, action, flags, coverage, snapshot | `number`; optional `prior_concern`, `include_changes`, `since` |
| `uk_company_changes` | Material register and filing changes since a date, with category, severity and follow-up | `number`; optional `since` |
| `uk_company_risk_bulk` | Full-evidence verdicts for a shortlist (max 10 companies) | `numbers[]` |

Typical agent flow: **search → risk → (later) changes**. All tools are read-only.

### Example

```text
> uk_company_risk { "number": "13508008" }

company:  GLOBAL AIRLINES LTD (13508008), status: liquidation
verdict:  concern "severe", action "escalate"
flags:    "Company is in liquidation", "1 insolvency case(s) on record" (each with filing evidence)
coverage: what was checked, and what is not covered (accounts figures, CCJs, sanctions, adverse media)
```

A company in liquidation is never reported as low concern.

### Re-check a company later

Pass the concern you saw last time and get what moved and why, without any stored state:

```text
uk_company_risk { "number": "13508008", "prior_concern": "low", "include_changes": true }
```

## Configuration

| Variable | Default | Purpose |
|---|---|---|
| `UKCI_BASE_URL` | `https://api.ukcompanyintelligence.com` | Point at another deployment or a local dev server |

The server identifies itself with `User-Agent: uk-company-risk-mcp/<version>` and `X-UKCI-Client: mcp/<version>`. No company numbers or personal data are sent anywhere other than the public API.

## Limits and reliability

- Abuse limits per Cloudflare isolate: about 90 requests per minute, 20 per minute for bulk. On `429` the tool result includes the error; honour `Retry-After`.
- Bulk is capped at 10 unique numbers per call.
- Companies House outages return a clear `upstream_unavailable` error rather than a guess. Live status: <https://api.ukcompanyintelligence.com/status>.
- No webhooks. Poll `uk_company_changes` for monitoring.

## Also available as

- HTTP API with OpenAPI 3.1: <https://api.ukcompanyintelligence.com/openapi.json>
- Agent guide: <https://api.ukcompanyintelligence.com/llms.txt>
- Hosted listing with tool inspector: [Glama](https://glama.ai/mcp/servers/OliverAlford/uk-company-intelligence-api)
- Source and issues: <https://github.com/OliverAlford/uk-company-intelligence-api>

A hosted remote (URL-based) MCP endpoint is not offered yet. See `engineering/HOSTED_MCP_FEASIBILITY.md` in the repository.

## Run from source

```bash
git clone https://github.com/OliverAlford/uk-company-intelligence-api
node uk-company-intelligence-api/mcp/server.mjs
```

## Licence and data

Code: [MIT](./LICENSE). Companies House register data is public sector information under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Not financial advice.
