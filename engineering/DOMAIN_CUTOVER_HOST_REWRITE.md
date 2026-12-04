# Phase D host rewrite checklist

**Do not merge as “live” until Phase C probes are green** (`DOMAIN_CUTOVER_PLAN.md`).  
This file lists every workers.dev hardcode to flip after soft cutover.

| File / area | Change |
|---|---|
| `README.md` | Live / OpenAPI / Agents / curl examples → `api.` + site apex |
| `GOVERNANCE.md` | Live API base |
| `PROJECT_VISION.md` | Public URL mentions (sample curls) |
| `mcp/README.md` + `mcp/server.mjs` default | `UKCI_BASE_URL` default → `https://api.ukcompanyintelligence.com` |
| `marketing/UTM_CONVENTIONS.md` | Example bases → brand hosts |
| `marketing/AGENT_TOOL_SNIPPETS.md` | Base URL |
| `marketing/PARTNER_EMBED.md` | Base URL |
| `ACQUISITION_LISTINGS.md` | Temporary → final; remove “deferred domain” language |
| `scripts/live-probes.mjs` / `qa/NIGHTLY_PROBES.md` | Document preferred probe base = api host |
| `src/pages/home.ts` curl `<pre>` | Prefer api host once `PUBLIC_API_ORIGIN` is live (or inject via env in a follow-up) |

**Keep during soft cutover (≥14 days):**
- OpenAPI `servers` legacy workers.dev entry (automatic while `PUBLIC_API_ORIGIN` ≠ workers.dev)
- workers.dev Worker route itself

**Probe commands (expected fail until DNS):**
```bash
node scripts/live-probes.mjs https://api.ukcompanyintelligence.com --strict
node scripts/live-probes.mjs https://ukcompanyintelligence.com --strict
```
