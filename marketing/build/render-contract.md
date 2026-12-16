# Render contract (JSON → HTML)

Every object in the build JSON files must satisfy this schema.

```ts
type DemoSample = { label: string; number: string };

type Faq = { q: string; a: string };

type Section = {
  heading: string;
  bullets?: string[];
  body?: string; // plain text paragraphs; renderer escapes HTML
};

type ComparisonRow = [string, string, string]; // capability, us, them

type MarketingPage = {
  id: string;                 // e.g. "LP-021"
  path: string;               // e.g. "/administration-check"
  page_type: "product" | "use_case" | "comparison" | "status_signal" | "integration" | "geo" | "industry" | "guide" | "linkable";
  status: "ready" | "blocked" | "needs_copy_pass";
  priority: "P0" | "P1" | "P2";
  primary_keyword: string;
  secondary_keywords: string[];
  seo_title: string;          // <= 60 chars preferred
  meta_description: string;   // <= 155 chars preferred
  h1: string;
  hero_sub: string;
  chips?: string[];
  gets: string[];
  does_not: string[];
  coverage_claims: string[];  // only live capabilities
  flag_codes?: string[];      // for status_signal pages
  comparison_rows?: ComparisonRow[];
  comparison_competitor?: string;
  sections: Section[];
  faq: Faq[];
  demo_samples: DemoSample[];
  related_paths: string[];
  code_snippet?: string;
  modules: Array<"demo" | "gets" | "verdict_table" | "curl" | "tool" | "faq" | "comparison_table" | "code">;
  cta_endpoint: "/v1/company/risk"; // fixed for now
  notes_for_eng?: string;
};
```

## Validation Engineering should enforce

1. `path` starts with `/` and has no trailing slash (except hub).
2. `id` unique across all JSON files.
3. `primary_keyword` unique across all ready pages.
4. `demo_samples` length >= 2 for non-linkable pages.
5. `faq` length >= 3 for ready SEO pages.
6. `does_not` always includes credit score and Companies House affiliation denial themes.
7. Reject build if `status=ready` and `hero_sub` empty.
