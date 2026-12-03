# Preview vs production probe matrix

| Check | Preview | Production |
|---|---|---|
| risk liquidation | Required | Required |
| risk Tesco | Required | Required |
| changes | Required if built | `--strict` |
| metrics / status | Required if built | `--strict` |
| pricing 404 | Required | Required |
| landers sample | Spot | Spot |

Same script: `npm run probes -- [baseUrl] [--strict]`.
