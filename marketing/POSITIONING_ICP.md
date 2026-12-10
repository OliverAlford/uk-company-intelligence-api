# Positioning and ICP freeze

**Department:** Marketing  
**Date:** 10 December 2026 (Europe/London)  
**Status:** Frozen — CEO evidence review (homepage, OpenAPI, monitoring, landers)  
**Payment claims:** Forbidden until Owner enables payments and Quality E2E passes  
**Category:** UK company **risk API** (not CH intelligence · not supplier platform · not AI decision infrastructure)

## Positioning (one line)

UK Company Intelligence is the UK company **risk API for automated counterparty gates**: one call turns Companies House register data into a decision-ready verdict (`concern`, `action`, evidence-linked flags, honest `coverage`) — with pollable `/v1/company/changes` for ongoing monitoring.

**Directory / listing short form:** UK company risk API for automated counterparty checks, AI agents and onboarding workflows.

## What we sell

- A **decision**: `concern`, `action`, evidence-linked `flags`, honest `coverage`
- Primary: `GET /v1/company/risk`
- Repeat use: `GET /v1/company/changes` (poll; no webhooks)

## What we do not sell / claim

- Credit scores, solvency, CCJs, sanctions, adverse media
- Affiliation with Companies House
- That x402 or any payment protocol works (deferred)
- “Supplier monitoring platform” or “AI decision infrastructure” as the category
- That Cache API / custom-domain rate limits are active on `*.workers.dev`

## Hierarchy

| Layer | Message |
|---|---|
| Category | UK company risk API |
| Channel | AI agents & automated workflows |
| Use cases | KYB / supplier / invoice screens (SEO) |
| Capability | Poll-based monitoring via `/changes` |

## ICP (single)

Builders of **AI agents and automated UK onboarding / KYB-lite workflows** (fintech, marketplaces, procurement, invoice/trade credit) who need a **register-risk gate before committing to a counterparty** — not a human BI dashboard, credit bureau, or supplier-ops platform.

### ICP order (acquisition)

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

Marketing may tighten wording. Material repositioning requires CEO note. Live directory submit remains Owner-gated. SEO lander Auto stays parked until CEO clears distribution review.
