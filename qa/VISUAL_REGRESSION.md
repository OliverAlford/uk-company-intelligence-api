# Visual regression screenshots (T094)

**Department:** Quality + Marketing  
**Updated:** 4 December 2026 (Europe/London)  
**Baseline folder:** [`screenshots/`](../screenshots/)

## Inventory (baseline)

| File | Scene |
|---|---|
| `01-home-hero.png` | Homepage hero |
| `02-home-full-page-demo-liquidation-13508008.png` | Demo — liquidation (13508008) |
| `03-demo-active-tesco-00445790.png` | Demo — active Tesco |
| `04-demo-strike-off-risk-mock.png` | Demo — strike-off risk |
| `05-company-page-13508008.png` | Company page |

Baselines dated **3 Dec 2026**. Refresh after homepage/lander/a11y/CSS changes land in **production**.

## Refresh procedure (post-deploy)

1. Deploy tip to `company-api` (Owner).  
2. Open `https://company-api.ukcompanyintel.workers.dev/` at desktop width (~1280px).  
3. Capture hero → replace `01-home-hero.png`.  
4. Run demo for `13508008` and `00445790` → replace `02` / `03`.  
5. Capture strike-off mock path used in Marketing storyboard → `04`.  
6. Open `/company/13508008` → `05`.  
7. Commit replacements on a QA branch; link from Marketing `DEMO_STORYBOARD.md` if frames change.

## Auto note

Full pixel capture needs a headed browser against **live** or local `npm run demo`. This wake documents inventory + procedure and keeps suites green; re-shoot when Owner deploy makes UI changes visible.
