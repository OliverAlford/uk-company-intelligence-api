# Show HN narrative (honest beta)

**Status:** Ready to publish — tip + apex live. Owner posts. **Do not auto-publish.**  
**Campaign:** `launch_w1` · Full pack: [`LAUNCH_OWNER_PACK.md`](./LAUNCH_OWNER_PACK.md)

## Title options
- Show HN: UK company risk API for agents (Companies House → concern/action/evidence) **← recommended**
- Show HN: Don't let your agent onboard a company in liquidation
- Show HN: Free UK company API for agents (not a credit bureau)

## Body (paste)

```text
I built a small API that turns Companies House public data into a workflow verdict for agents: concern, action, evidence-linked flags, and an honest list of what wasn’t checked.

Motivation: “CH returned 200” is not a KYB pass. Liquidation / not-active must never look like Low risk or Proceed.

Endpoints:
- GET /v1/company/risk?number=…
- GET /v1/company/changes?number=…&since=… (poll; no webhooks)

Try: https://ukcompanyintelligence.com/?utm_source=hn&utm_medium=social&utm_campaign=launch_w1&utm_content=cta_try
Guide: https://ukcompanyintelligence.com/guides/free-uk-company-api?utm_source=hn&utm_medium=social&utm_campaign=launch_w1&utm_content=guide
OpenAPI / llms.txt on the same host family.

Honest limits: free beta, not a credit score, not affiliated with Companies House, no payments yet (OGL register/filing signals only).

Curious what would make you pay per call or for higher limits — rate, SLA, bulk, or something else?
```

## Do not say
Payments work, affiliated with CH, credit bureau, guaranteed solvency.
