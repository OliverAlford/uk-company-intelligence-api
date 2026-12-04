# Screenshot / GIF demo storyboard

**Dept:** Marketing · **Backlog:** T057 · **Auto:** Yes (storyboard only) · **Capture:** human or headed demo later

## Goal

One honest visual that Show HN / listings can use: agent-shaped risk check, not a BI dashboard.

## Frames (5–8s GIF or 3 stills)

| # | Frame | Narration / caption |
|---|---|---|
| 1 | Homepage hero + “Try a company” | “UK counterparty risk for agents — one API call.” |
| 2 | Type `13508008` / click Global Airlines sample | “Same `/v1/company/risk` your agent would call.” |
| 3 | Verdict badge **severe** + escalate | “Liquidation is never Low / Proceed.” |
| 4 | Flags with evidence line visible | “Every flag cites the Companies House field or filing.” |
| 5 | Optional: curl + JSON snippet from API section | “OpenAPI + llms.txt · free beta · no payments.” |

## Must show

- Product name “UK Company Intelligence”
- Concern / action language
- OGL / not credit score honesty (footer or caption)

## Must not show

- Payment, x402, “official Companies House”, credit score claims
- Fake metrics or invented company data (use fixture numbers)

## Capture path

```bash
npm run demo   # http://127.0.0.1:8788
# Record frames 1–4 against mock data (no CH key)
```

Hold publish until Owner okays channel (Show HN / Product Hunt drafts already exist).
