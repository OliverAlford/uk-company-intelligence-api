# Signed poll watchlist token (prototype)

**Dept:** Engineering · **Backlog:** T072 · **Auto:** Yes (library prototype) · **Prod secret:** Owner §3 to set `WATCHLIST_HMAC_SECRET`

## Intent

Agents want a stable “watchlist URL” without server-side storage or webhooks. Encode an ordered list of company numbers in a **signed, expiring token**; the Worker verifies HMAC and expands to the same screening as `/watchlist?numbers=…`.

## Prototype (this PR)

- Pure helpers in `src/lib/watchlist-token.ts` (Web Crypto HMAC-SHA-256)
- Unit tests only — **no public route wired** until secret + Quality Go

## Token format

```
v1.{payload_b64url}.{sig_b64url}
payload = JSON { v:1, numbers: string[], exp: unix_seconds }
sig = HMAC-SHA256(secret, "v1." + payload_b64url)
```

## Constraints

- Max 20 numbers (same as `BATCH_LIMIT`)
- Numbers normalised via existing `parseNumberList` rules before mint
- Default TTL 7 days; max 30 days
- Reject on bad sig, expiry, oversized list, or invalid numbers

## Future route sketch (not shipped)

- `POST /v1/watchlist/token` (mint) — may stay Owner/tooling-only
- `GET /v1/watchlist/poll?token=…` → same JSON as `/watchlist`

Until a Worker secret exists, minting in production must not be enabled. Local/demo may use a test secret.

## Honesty

Not a webhook; agents still poll. No payment fields.
