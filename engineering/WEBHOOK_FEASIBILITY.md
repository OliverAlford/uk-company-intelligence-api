# Webhook feasibility review

**Department:** Engineering · **Date:** 16 December 2026 (Europe/London)  
**Decision:** **Defer push webhooks.** Keep poll-based monitoring.

## Why deferred
- Delivery retries, signing, endpoint verification, and dead-letter handling add OpEx without a paid metering story
- Companies House does not offer a free push feed that matches this product’s ICP
- Worker cron + queue + durable delivery state raises cost and failure modes vs a simple poll API
- Beta product already exposes ranked material changes with ETag / If-None-Match → 304

## Recommended path (now)
1. Agents/customers poll `GET /v1/company/changes?number=…&since=…`
2. Store `digest_etag`; re-poll with `If-None-Match` — unchanged digests return **304**
3. Optional: compare `prior_concern` on `GET /v1/company/risk` for verdict movement (stateless)
4. Multi-company: fan out polls under client rate limits (90/min default); prefer daily or post-onboarding cadence

## Revisit triggers
- Paid metering / authenticated tenants asking for push
- Sustained demand (≥N active agent tenants) for signed delivery
- Owner-approved Durable Object / Queue budget

## Status signal
`/status.reliability.monitoring` = `poll_/v1/company/changes_no_webhooks`  
`/status.reliability.webhooks` = `not_offered_poll_changes`
