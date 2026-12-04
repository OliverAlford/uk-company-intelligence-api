# 404 / pricing honest microcopy review

**Dept:** Marketing · **Backlog:** T089 · **Auto:** Yes

## Surfaces

| Path | Code | Message intent |
|---|---|---|
| `/.well-known/x402`, `/pricing` | `payments_not_available` | Explicit: no x402/wallets/payments; free beta; don’t send payment headers |
| Unknown routes | `not_found` | Point to OpenAPI + llms.txt |
| `GET /status` | (200) | `payments_enabled: false` for uptime badges |

## Review outcome (this PR)

- Payment paths use a **distinct error code** so agents don’t treat them as “typo 404”.
- Copy names protocols we refuse (x402, wallets) without implying they are coming soon.
- Pointers to `/status` and `/llms.txt` for discovery.

## Do not

- Return 402 or payment challenge headers
- Serve the API index on x402 well-known
- Soften into “coming soon” without Owner unlock
