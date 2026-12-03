# x402 / payment facilitator options (prep only)

**Department:** Research  
**Date:** 3 December 2026 (Europe/London)  
**Status:** Memo for Owner — **do not enable payments**  
**Gate:** Owner price + wallet + facilitator; Quality E2E before any “payments work” claim

## Purpose

When Owner unlocks monetisation, Engineering should not start from zero. This memo frames facilitator choice criteria and a minimal spike plan.

## Selection criteria

| Criterion | Why it matters |
|---|---|
| Free or cheap testnet / sandbox | Near-zero OpEx until revenue |
| Clear success + failure webhooks/responses | Quality E2E needs both paths |
| Agent-friendly (HTTP 402 / x402 or simple meter) | Matches product thesis |
| Ops burden | CEO prefers no new paid infra without revenue |
| UK/compatible receiving wallet story | Owner must supply wallet |

## Spike plan (after Owner unlock — not now)

1. Implement behind a feature flag on preview only  
2. Charge only `risk` + `changes`  
3. Quality pack: success, fail, replay, honesty of `/pricing`  
4. CEO Go only after Quality Go  
5. Then production promote  

## Open questions for Owner

1. List price / free-tier cap  
2. Receiving wallet  
3. Preferred facilitator (or “research and recommend top 1”)  
4. x402-only vs also API keys later  

## Explicit non-actions

- No production payment code enablement in this cycle  
- No billing plan changes  
- No secret/wallet material in git  
