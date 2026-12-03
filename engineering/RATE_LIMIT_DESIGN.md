# Per-client rate limit design (implement after domain)

**Department:** Engineering · **Date:** 3 December 2026 (Europe/London)  
**Implement now:** No (needs domain/auth story) · **Design:** Yes (Auto)

## Goals
Protect shared `CH_API_KEY` quota; keep honest 429s.

## Proposed phases
1. **Edge rules** on custom domain (CF rate limiting by IP) — Owner DNS  
2. **App-level** optional `Authorization` / API key header once metering exists  
3. **Stub today:** document headers we will honour later (`Retry-After` already on upstream 429)

## Non-goals
Silent drop; fake empty success; billing without Owner payment unlock.
