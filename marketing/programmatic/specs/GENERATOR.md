# Programmatic page generator — Engineering spec

## Goal

Add sectors, signals, or competitors by **editing JSON**, not shipping new TS page modules each time.

## API

```ts
type InventoryFile = {
  pages: MarketingPage[]; // see marketing/build/render-contract.md
};

export function loadInventory(): MarketingPage[];
export function renderMarketingPage(page: MarketingPage): string;
export function routesFromInventory(pages: MarketingPage[]): Record<string, () => Response>;
```

### Registration sketch

```ts
import inventory from "../../marketing/programmatic/page-inventory.json";
import { renderMarketingPage } from "../pages/marketing-page";

for (const page of inventory.pages) {
  if (page.status !== "ready") continue;
  STATIC_ROUTES[page.path] = () =>
    text(renderMarketingPage(page), "text/html; charset=utf-8", 300);
}
```

## Defaults the renderer must fill

If inventory fields are missing:

| Field | Default |
|---|---|
| `chips` | No API key / Free during beta / OpenAPI 3.1 / OGL v3.0 |
| `gets` | concern+action, evidence flags, coverage, CH source links |
| `does_not` | credit, accounts figures, networks, CCJs/sanctions, advice, CH affiliation |
| `demo_samples` | 00445790, 13508008, 06481087 |
| `faq` | 3 generics (official CH? / API key? / escalate means?) |
| `related_paths` | `/`, `/uk-company-risk-api`, `/company-check`, `/llms.txt` |

## Industry generator (Wave 2)

Input list already in inventory (`page_type=industry`). To add a sector:

```json
{
  "path": "/industry/new-sector",
  "template": "TPL-INDUSTRY",
  "page_type": "industry",
  "sector": "new-sector",
  "sector_label": "New Sector",
  "primary_keyword": "...",
  "traffic_score": 20,
  "commercial_weight": 3,
  "priority_score": 60,
  "status": "ready",
  "h1": "New Sector company due diligence (UK)",
  "hero_sub": "..."
}
```

No code change beyond JSON + tests discovering new path.

## Signal generator

New signal page requires:

1. `flag_codes` that exist in `assess.ts` **or** status-only messaging  
2. Marketing approval if new flag codes  
3. Inventory entry with `template: TPL-SIGNAL`

## Sitemap

```
User-agent: *
Allow: /

Sitemap: {ORIGIN}/sitemap.xml
```

`sitemap.xml` lists every ready programmatic path + `/` + `/openapi.json` + `/llms.txt`.

## Perf / size

If Worker bundle grows too large, split inventory by wave files (`wave1.json`, `industries.json`) and import only what’s shipping — same renderer.
