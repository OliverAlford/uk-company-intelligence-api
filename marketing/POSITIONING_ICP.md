# Positioning and ICP freeze

**Department:** Marketing  
**Date:** 3 December 2026 (Europe/London)  
**Status:** Frozen for Wave 1 messaging (CEO-approved under autonomy)  
**Payment claims:** Forbidden until Owner enables payments and Quality E2E passes

## Positioning (one line)

UK Company Intelligence is the agent-native counterparty verdict layer on Companies House — concern, action, evidence, and explicit gaps — for automated workflows that need a decision, not a document dump.

## What we sell

- A **decision**: `concern`, `action`, evidence-linked `flags`, honest `coverage`
- Primary: `GET /v1/company/risk`
- Repeat use / **core monitoring:** `GET /v1/company/changes` (poll filings, director changes, insolvency/Gazette; no webhooks) — see `research/MONITORING_CORE_ASSESSMENT.md`

## What we do not sell / claim

- Credit scores, solvency, CCJs, sanctions, adverse media
- Affiliation with Companies House
- That x402 or any payment protocol works (deferred)
- That Cache API / custom-domain rate limits are active on `*.workers.dev`

## ICP order

1. AI agent / MCP builders  
2. Fintech KYB automation  
3. AP / procurement / supplier onboarding bots  
4. Marketplaces / insurers (later)

## Message pillars

1. **Decision-ready** — not a raw register proxy  
2. **Evidence-linked** — every flag cites a field or filing  
3. **Honest coverage** — what was not checked is explicit  
4. **Agent-native** — OpenAPI + `llms.txt`, free during beta  

## CTAs

- Primary: try `/v1/company/risk` (homepage demo)  
- Secondary: poll `/v1/company/changes` for monitoring  
- Docs: `/openapi.json`, `/llms.txt`

## Change control

Marketing may tighten wording. Material repositioning requires CEO note in the weekly cycle. Live directory submit still waits on Owner domain/brand.
