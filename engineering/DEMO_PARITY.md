# Demo server parity

**Dept:** Engineering · **Backlog:** T097 · **Auto:** Yes

## How demo works

`npm run demo` bundles `scripts/demo-server.ts`, which imports the **same** `src/index` Worker and swaps `fetch` for mock Companies House fixtures. No separate route table.

## Guarantee

`tests/demo-parity.test.ts` asserts product paths exist on `COMPANY_ROUTES` / `LIST_ROUTES` / `STATIC_ROUTES` that the demo imports.

## Manual smoke

```bash
npm run demo
# other terminal:
curl -sS http://127.0.0.1:8788/status
curl -sS 'http://127.0.0.1:8788/v1/company/risk?number=00445790'
curl -sS 'http://127.0.0.1:8788/v1/company/changes?number=00445790'
curl -sS http://127.0.0.1:8788/metrics
```
