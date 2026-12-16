// OpenAPI 3.1 description of every public route.
// Sync with the router is enforced in tests/http.test.ts ("OpenAPI matches the router").

const SERVER = "https://api.ukcompanyintelligence.com";

const numberParam = { $ref: "#/components/parameters/CompanyNumber" };
const numbersParam = { $ref: "#/components/parameters/CompanyNumbers" };
const err = (d: string) => ({ description: d, content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } });
const companyErrors = {
  "400": err("Missing or invalid company number"),
  "404": err("Company not found"),
  "429": err("Companies House rate limit reached; retry after the Retry-After header"),
  "502": err("Companies House unavailable"),
  "504": err("Companies House timed out"),
};
const batchErrors = {
  "400": err("Missing, invalid or too many company numbers (max 20 unique)"),
  "429": err("Companies House rate limit reached"),
  "502": err("Companies House unavailable"),
};
const ok = (description: string, schema: any = { type: "object" }, type = "application/json") => ({
  description,
  content: { [type]: { schema } },
});

function companyOp(operationId: string, tag: string, summary: string, description: string, schema: any = { type: "object" }) {
  return {
    get: {
      tags: [tag],
      operationId,
      summary,
      description,
      parameters: [numberParam],
      responses: { "200": ok(summary, schema), ...companyErrors },
    },
  };
}

function batchOp(operationId: string, summary: string, description: string, schema: any = { type: "object" }, type = "application/json") {
  return {
    get: {
      tags: ["Portfolio"],
      operationId,
      summary,
      description,
      parameters: [numbersParam],
      responses: { "200": ok(summary, schema, type), ...batchErrors },
    },
  };
}

export const OPENAPI_SPEC = {
  openapi: "3.1.0",
  info: {
    title: "UK Company Intelligence API",
    version: "1.2.0",
    description:
      "Counterparty risk signals for UK companies, derived from the Companies House public register.\n\n" +
      "## For agents\n\n" +
      "Start with `GET /v1/company/risk?number=...`. It returns one verdict (`concern`, `action`), evidence-linked `flags` (each with the Companies House filing or field it came from), and an explicit `coverage` block listing what was and was not checked.\n\n" +
      "**One scoring function.** Every endpoint that returns a score, risk, recommendation, decision or verdict uses the same assessment. A company that is not active on the register (liquidation, administration, dissolved...) is never rated Low or Proceed: its `score` is `null` (not assessed) and its verdict says why.\n\n" +
      "**Missing data is never a pass.** Checks are `passed: true | false | null`; `null` means the data could not be retrieved. Upstream failures return an error status (429/502/504), never empty data.\n\n" +
      "**What this is not.** Register and filing-compliance signals only. Not a credit score, not a solvency assessment, not financial advice. Filed accounts figures, director networks, CCJs and sanctions are not covered.\n\n" +
      "Data from Companies House under the Open Government Licence v3.0. Not affiliated with Companies House. All endpoints are currently free; no payment protocol is implemented.\n\n" +
      "## Client rate limits (abuse protection)\n\n" +
      "Per Cloudflare Worker isolate (not a global quota; not billing): **90 requests/minute** for most API JSON routes; **20 requests/minute** for bulk/compare/watchlist class routes. Responses include `X-UKCI-Client-RateLimit: enforced`, `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`. Over limit → HTTP 429 `client_rate_limited` with `Retry-After`. Static pages, `/status`, `/metrics`, and `/tools/*` are not client-throttled (`not_applied`). Upstream Companies House 429s pass `Retry-After` through as `upstream_rate_limited`.",
    license: {
      name: "Data from Companies House, used under the Open Government Licence v3.0",
      url: "https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/",
    },
    contact: { name: "UK Company Intelligence", url: `${SERVER}/` },
  },
  servers: [{ url: SERVER, description: "Production" }],
  tags: [
    { name: "Verdict", description: "Decision-ready counterparty risk verdicts." },
    { name: "Assessment", description: "Filing-compliance assessment and its explanations." },
    { name: "Company", description: "Company facts used as evidence." },
    {
      name: "Portfolio",
      description:
        "Screen or compare several companies. Prefer `POST|GET /v1/company/risk/bulk` (max 10, full evidence). Legacy `/bulk` remains for lighter 20-company triage.",
    },
    { name: "Search", description: "Find a company number by name." },
    { name: "Meta", description: "Documentation and discovery." },
  ],
  paths: {
    "/v1/company/risk": {
      get: {
        tags: ["Verdict"],
        operationId: "getCompanyRisk",
        summary: "Counterparty risk verdict",
        description:
          "One evidence-linked verdict for a UK company: register status, insolvency cases, strike-off and Gazette notices (from filing-history slugs), overdue filings, recent material changes (director churn, registered office and name changes), charges, plus explicit coverage of what was not checked. Uses 2-4 Companies House lookups.\n\n" +
          "Optional `prior_concern` enables a **stateless** concern delta (`concern_delta` with `direction` + `why`) so agents can detect risk movement without server-side history. " +
          "`include_changes=1` (optional `since`) attaches up to 10 `material_changes` from the **same** upstream load (no extra CH calls). Always returns `snapshot` for the next poll. This API does not store historical verdicts.",
        parameters: [
          numberParam,
          {
            name: "prior_concern",
            in: "query",
            required: false,
            schema: {
              type: "string",
              enum: ["low", "elevated", "high", "severe", "not_trading", "not_assessed"],
            },
            description:
              "Client-supplied previous concern. When set, response includes `concern_delta: { prior, current, changed, direction, why }`. Not persisted.",
          },
          {
            name: "include_changes",
            in: "query",
            required: false,
            schema: { type: "string", enum: ["1", "true", "yes"] },
            description: "When set, attach `material_changes` + `changes_summary` from the same CH load (cap 10).",
          },
          {
            name: "since",
            in: "query",
            required: false,
            schema: { type: "string", format: "date" },
            description: "ISO date for include_changes window (default last 90 days; max 730). Ignored unless include_changes is set (or passed alone — still enables attach).",
          },
        ],
        responses: { "200": ok("Counterparty risk verdict", { $ref: "#/components/schemas/RiskVerdict" }), ...companyErrors },
      },
    },
    "/v1/company/risk/bulk": {
      get: {
        tags: ["Portfolio", "Verdict"],
        operationId: "getCompanyRiskBulk",
        summary: "Bulk counterparty risk verdicts",
        description:
          "Screen up to 10 unique company numbers with the same full-evidence verdict as `/v1/company/risk` (`concern`, `action`, flags, coverage). Optional `names` resolve via Companies House search when unambiguous (max 5). Cap is 10 because each row uses 2–4 upstream lookups under the Worker subrequest budget. Legacy `/bulk` still supports 20 with a lighter loader.",
        parameters: [
          numbersParam,
          {
            name: "names",
            in: "query",
            required: false,
            schema: { type: "string" },
            description: "Comma-separated company names to resolve (max 5). Ambiguous matches are not auto-selected.",
          },
          {
            name: "format",
            in: "query",
            required: false,
            schema: { type: "string", enum: ["json", "csv", "xlsx"], default: "json" },
          },
        ],
        responses: {
          "200": ok("Bulk risk screen", { $ref: "#/components/schemas/BulkRisk" }),
          ...batchErrors,
        },
      },
      post: {
        tags: ["Portfolio", "Verdict"],
        operationId: "postCompanyRiskBulk",
        summary: "Bulk counterparty risk verdicts (JSON/CSV body)",
        description:
          "Same as GET, with JSON body `{ numbers, names?, csv?, format? }`, raw `text/csv`, or multipart form (`file`/`csv` + optional `numbers`). `.xlsx` uploads are supported (column A). Legacy `.xls` is not. Download results as XLSX from `/v1/company/risk/bulk.xlsx`. Product bulk limit is **10** (full evidence); legacy `/bulk` remains max 20 light triage.",
        requestBody: {
          required: false,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  numbers: { oneOf: [{ type: "array", items: { type: "string" } }, { type: "string" }] },
                  names: { oneOf: [{ type: "array", items: { type: "string" } }, { type: "string" }] },
                  csv: { type: "string", description: "Raw CSV or pasted list" },
                  format: { type: "string", enum: ["json", "csv", "xlsx"] },
                },
              },
            },
            "text/csv": { schema: { type: "string" } },
            "multipart/form-data": {
              schema: {
                type: "object",
                properties: {
                  file: { type: "string", format: "binary" },
                  csv: { type: "string" },
                  numbers: { type: "string" },
                  names: { type: "string" },
                  format: { type: "string" },
                },
              },
            },
          },
        },
        responses: {
          "200": ok("Bulk risk screen", { $ref: "#/components/schemas/BulkRisk" }),
          ...batchErrors,
          "415": err("Unsupported media type"),
        },
      },
    },
    "/v1/company/risk/bulk.csv": {
      get: {
        tags: ["Portfolio"],
        operationId: "getCompanyRiskBulkCsv",
        summary: "Bulk risk CSV download",
        description: "Same screen as `/v1/company/risk/bulk` as `text/csv` (concern, action, flags, evidence).",
        parameters: [numbersParam],
        responses: { "200": ok("CSV", { type: "string" }, "text/csv"), ...batchErrors },
      },
      post: {
        tags: ["Portfolio"],
        operationId: "postCompanyRiskBulkCsv",
        summary: "Bulk risk CSV download (POST body)",
        responses: { "200": ok("CSV", { type: "string" }, "text/csv"), ...batchErrors },
      },
    },
    "/v1/company/risk/bulk.xlsx": {
      get: {
        tags: ["Portfolio"],
        operationId: "getCompanyRiskBulkXlsx",
        summary: "Bulk risk XLSX download",
        description: "Same screen as `/v1/company/risk/bulk` as an Office Open XML spreadsheet.",
        parameters: [numbersParam],
        responses: {
          "200": ok(
            "XLSX",
            { type: "string", format: "binary" },
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          ),
          ...batchErrors,
        },
      },
      post: {
        tags: ["Portfolio"],
        operationId: "postCompanyRiskBulkXlsx",
        summary: "Bulk risk XLSX download (POST body)",
        responses: {
          "200": ok(
            "XLSX",
            { type: "string", format: "binary" },
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          ),
          ...batchErrors,
        },
      },
    },
    "/v1/company/changes": {
      get: {
        tags: ["Verdict"],
        operationId: "getCompanyChanges",
        summary: "Material changes since a date",
        description:
          "Ranked digest of material register and filing changes since `since` (ISO date). Defaults to the last 90 days if omitted. Max lookback 730 days. Includes insolvency/liquidation/administration/receivership, Gazette/strike-off, director and address changes, name/control changes, new charges, and overdue filing signals. Each change includes `category`, `why_material`, and `recommended_follow_up` (escalate|review|monitor|note). Responses carry `digest_etag` / `ETag` — send `If-None-Match` on re-poll for HTTP 304 when unchanged. Coverage reports `filings_window_truncated` when the newest ~100 filings page may omit older events. No webhooks.",
        parameters: [
          numberParam,
          {
            name: "since",
            in: "query",
            required: false,
            description: "ISO date YYYY-MM-DD. Defaults to 90 days before today. Must not be in the future or older than 730 days.",
            schema: { type: "string", format: "date", example: "2025-01-01" },
          },
        ],
        responses: {
          "200": ok("Change digest", { $ref: "#/components/schemas/ChangesDigest" }),
          "400": err("Missing/invalid company number or invalid since"),
          "404": err("Company not found"),
          "429": err("Companies House rate limit reached; retry after the Retry-After header"),
          "502": err("Companies House unavailable"),
          "504": err("Companies House timed out"),
        },
      },
    },
    "/health": companyOp("getCompanyHealth", "Assessment", "Filing compliance assessment", "Score (0-100, or null when the company is not active), risk, recommendation and per-check explanations.", { $ref: "#/components/schemas/Health" }),
    "/analysis": companyOp("getCompanyAnalysis", "Assessment", "Assessment with written summary", "The /health assessment plus a plain-English summary."),
    "/decision": companyOp("getCompanyDecision", "Assessment", "Decision with strengths and red flags", "The assessment recommendation as `decision`, with confidence (data coverage), strengths and red flags. Red flags include register status and insolvency."),
    "/redflags": companyOp("getCompanyRedFlags", "Assessment", "Red flags", "Adverse findings from the register, insolvency records, filing history and officer list."),
    "/strengths": companyOp("getCompanyStrengths", "Assessment", "Strengths", "Positive findings. Only produced for companies active on the register."),
    "/alerts": companyOp("getCompanyAlerts", "Assessment", "Alerts", "Current alerts, including strike-off and insolvency filings from filing history."),
    "/report": companyOp("getCompanyReport", "Assessment", "Combined report", "Verdict, assessment, flags, alerts, deadlines, recent filings, directors and PSCs in one request."),
    "/company-page": companyOp("getCompanyPage", "Company", "HTML company page", "Human-readable company page (HTML). Also available as /company/{number}.", { type: "string" }),
    "/company/{number}": {
      get: {
        tags: ["Company"],
        operationId: "getCompanyPageByPath",
        summary: "HTML company page",
        parameters: [{ name: "number", in: "path", required: true, schema: { type: "string", pattern: "^[A-Za-z0-9]{1,8}$" } }],
        responses: { "200": ok("HTML page", { type: "string" }, "text/html"), "400": err("Invalid number"), "404": { description: "Company not found (HTML)" } },
      },
    },
    "/summary": companyOp("getCompanySummary", "Company", "Company summary", "Name, status, incorporation date, jurisdiction, SIC codes and previous names."),
    "/filings": companyOp("getCompanyFilings", "Company", "Recent filings", "The 20 most recent filing-history items (date, category, description slug).", { type: "array", items: { type: "object" } }),
    "/officers": {
      get: {
        tags: ["Company"],
        operationId: "getCompanyOfficers",
        summary: "Officers (paginated)",
        parameters: [
          numberParam,
          { name: "page", in: "query", schema: { type: "integer", minimum: 1, default: 1 } },
          { name: "items_per_page", in: "query", schema: { type: "integer", minimum: 1, maximum: 100, default: 20 } },
        ],
        responses: { "200": ok("Officers"), ...companyErrors },
      },
    },
    "/directors": companyOp("getCompanyDirectors", "Company", "Current and resigned directors", "Directors from the first 100 officer records."),
    "/psc": companyOp("getCompanyPsc", "Company", "Persons with significant control", "PSC list (first 100) with notified and ceased dates."),
    "/timeline": companyOp("getCompanyTimeline", "Company", "Company timeline", "Incorporation, PSC notifications, director appointments and recent filings, newest first."),
    "/compare": batchOp("compareCompanies", "Compare companies", "Side-by-side assessment for 2-20 companies.", { $ref: "#/components/schemas/Compare" }),
    "/bulk": batchOp("bulkScreenCompanies", "Bulk screening", "Screens up to 20 companies. Not-active companies are listed first and not scored.", { $ref: "#/components/schemas/Bulk" }),
    "/watchlist": batchOp(
      "getWatchlist",
      "Screen a watchlist",
      "Request-scoped named shortlist (nothing stored server-side). Max **20** unique numbers; concurrency 4. Lighter triage than `/v1/company/risk/bulk` (max 10 full evidence). Over 20 → 400 `too_many_numbers`. Prefer v1 bulk for evidence-linked gates; poll `/v1/company/changes` per company for monitoring.",
      { $ref: "#/components/schemas/Bulk" }
    ),
    "/bulk-csv": batchOp("bulkScreenCsv", "Bulk screening as CSV", "CSV version of /bulk.", { type: "string" }, "text/csv"),
    "/watchlist-csv": batchOp("watchlistCsv", "Watchlist as CSV", "CSV version of /watchlist (max 20; not stored).", { type: "string" }, "text/csv"),
    "/watchlist-report": batchOp(
      "watchlistReport",
      "Watchlist links",
      "Validated numbers with links to the watchlist JSON and CSV. Makes no upstream lookups. Max 20; not a durable portfolio store."
    ),
    "/search": {
      get: {
        tags: ["Search"],
        operationId: "searchCompanies",
        summary: "Search companies by name",
        description:
          "Resolve a company name to Companies House numbers. Prefer this before `/v1/company/risk` when you only have a name. MCP tool: `uk_company_search`.",
        parameters: [{ name: "q", in: "query", required: true, schema: { type: "string", minLength: 2, maxLength: 160 }, example: "Tesco" }],
        responses: {
          "200": {
            description: "Matches",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/SearchResult" },
                example: {
                  total_results: 1,
                  items: [
                    {
                      company_name: "TESCO PLC",
                      company_number: "00445790",
                      company_status: "active",
                      address: "Tesco House, Shire Park, Kestrel Way, Welwyn Garden City, United Kingdom, AL7 1GA",
                    },
                  ],
                },
              },
            },
          },
          "400": err("Invalid query"),
          "429": err("Client or upstream rate limited; honour Retry-After"),
          "502": err("Upstream unavailable"),
        },
      },
    },
    "/": { get: { tags: ["Meta"], operationId: "getHomePage", summary: "Product page and live demo (HTML)", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/openapi.json": { get: { tags: ["Meta"], operationId: "getOpenApi", summary: "This OpenAPI document (also /openapi)", responses: { "200": ok("OpenAPI 3.1") } } },
    "/llms.txt": { get: { tags: ["Meta"], operationId: "getLlmsTxt", summary: "Plain-text guide for LLM agents", responses: { "200": ok("Text", { type: "string" }, "text/plain") } } },
    "/sitemap.xml": { get: { tags: ["Meta"], operationId: "getSitemap", summary: "XML sitemap (host-agnostic paths)", responses: { "200": ok("Sitemap", { type: "string" }, "application/xml") } } },
    "/metrics": {
      get: {
        tags: ["Meta"],
        operationId: "getMetrics",
        summary: "Privacy-safe per-isolate route counters (no query strings / company numbers)",
        responses: { "200": ok("Metrics", { type: "object" }) },
      },
    },
    "/status": {
      get: {
        tags: ["Meta"],
        operationId: "getStatus",
        summary: "Liveness JSON for uptime badges (no upstream calls)",
        responses: { "200": ok("Status", { type: "object" }) },
      },
    },
    "/use-cases/supplier-vetting": { get: { tags: ["Meta"], operationId: "getUseCaseSupplierVetting", summary: "SEO landing: supplier vetting", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/invoice-risk": { get: { tags: ["Meta"], operationId: "getUseCaseInvoiceRisk", summary: "SEO landing: invoice risk", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/agent-tools": { get: { tags: ["Meta"], operationId: "getUseCaseAgentTools", summary: "SEO landing: agent tools", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/aml-kyb-checks": { get: { tags: ["Meta"], operationId: "getUseCaseAmlKyb", summary: "SEO landing: KYB register checks", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/portfolio-monitoring": { get: { tags: ["Meta"], operationId: "getUseCasePortfolioMonitoring", summary: "SEO landing: portfolio monitoring", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/companies-house-risk-api": { get: { tags: ["Meta"], operationId: "getGuideCompaniesHouseRiskApi", summary: "SEO guide: Companies House risk API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-strike-off-check": { get: { tags: ["Meta"], operationId: "getGuideStrikeOff", summary: "SEO guide: strike-off checks", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/companies-house-liquidation-api": { get: { tags: ["Meta"], operationId: "getGuideLiquidation", summary: "SEO guide: liquidation signals", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/compare/companies-house-vs-ukci": { get: { tags: ["Meta"], operationId: "getCompareCompaniesHouse", summary: "SEO compare: Companies House vs UKCI", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/compare/endole-alternative": { get: { tags: ["Meta"], operationId: "getCompareEndoleAlt", summary: "SEO compare: automation-first alternative", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/compare/companystack-alternative": { get: { tags: ["Meta"], operationId: "getCompareCompanystackAlt", summary: "SEO compare: CompanyStack alternative framing", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-overdue-accounts-api": { get: { tags: ["Meta"], operationId: "getGuideOverdueAccounts", summary: "SEO guide: overdue accounts signals", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/agent-uk-company-changes": { get: { tags: ["Meta"], operationId: "getGuideAgentChanges", summary: "SEO guide: agents polling changes", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-confirmation-statement-overdue": { get: { tags: ["Meta"], operationId: "getGuideConfirmationOverdue", summary: "SEO guide: confirmation statement overdue", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/uk-company-monitoring-api": { get: { tags: ["Meta"], operationId: "getUseCaseMonitoringApi", summary: "SEO landing: UK company monitoring API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-gazette-notice-company-check": { get: { tags: ["Meta"], operationId: "getGuideGazetteNotice", summary: "SEO guide: Gazette notice company checks", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/agent-uk-company-onboarding": { get: { tags: ["Meta"], operationId: "getGuideAgentOnboarding", summary: "SEO guide: agent UK company onboarding checklist", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/free-companies-house-risk-layer": { get: { tags: ["Meta"], operationId: "getGuideFreeRiskLayer", summary: "SEO guide: free Companies House risk layer", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/compare/bulk-screening-vs-verdict": { get: { tags: ["Meta"], operationId: "getCompareBulkVsVerdict", summary: "SEO compare: bulk screening vs risk verdict", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-psc-check-limits": { get: { tags: ["Meta"], operationId: "getGuidePscLimits", summary: "SEO guide: PSC check honest limits", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/openapi-uk-company-intelligence": { get: { tags: ["Meta"], operationId: "getGuideOpenapiUkci", summary: "SEO guide: OpenAPI for UK company intelligence", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/compare/uk-company-risk-api": { get: { tags: ["Meta"], operationId: "getCompareUkCompanyRiskApi", summary: "SEO compare: UK company risk API positioning", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/compare/companies-house-mcp-vs-risk-api": { get: { tags: ["Meta"], operationId: "getCompareChMcpVsRisk", summary: "SEO compare: Companies House MCP vs risk API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-filing-changes-api": { get: { tags: ["Meta"], operationId: "getGuideFilingChangesApi", summary: "SEO guide: monitor UK company filing changes", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-intelligence-api": { get: { tags: ["Meta"], operationId: "getGuideUkciApi", summary: "SEO guide: UK Company Intelligence API overview", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-counterparty-risk-api": { get: { tags: ["Meta"], operationId: "getGuideCounterpartyRisk", summary: "SEO guide: UK counterparty risk API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-kyb-register-checks-api": { get: { tags: ["Meta"], operationId: "getGuideKybRegisterChecks", summary: "SEO guide: UK KYB register-check honest scope", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-counterparty-monitoring-api": { get: { tags: ["Meta"], operationId: "getGuideCounterpartyMonitoring", summary: "SEO guide: UK counterparty monitoring API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-invoice-risk-check-api": { get: { tags: ["Meta"], operationId: "getGuideInvoiceRiskCheck", summary: "SEO guide: UK invoice risk check API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/ai-agent-uk-company-check": { get: { tags: ["Meta"], operationId: "getGuideAiAgentUkCheck", summary: "SEO guide: AI agent UK company check", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-dissolved-check": { get: { tags: ["Meta"], operationId: "getGuideDissolvedCheck", summary: "SEO guide: UK company dissolved check", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-director-changes-api": { get: { tags: ["Meta"], operationId: "getGuideDirectorChangesApi", summary: "SEO guide: UK company director changes API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/compare/companies-house-webhook-alternative": { get: { tags: ["Meta"], operationId: "getCompareWebhookAlternative", summary: "SEO compare: Companies House webhook alternative (poll)", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-charges-api": { get: { tags: ["Meta"], operationId: "getGuideChargesApi", summary: "SEO guide: UK company charges API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-registered-office-change-api": { get: { tags: ["Meta"], operationId: "getGuideRegisteredOfficeChange", summary: "SEO guide: UK registered office change API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-name-change-api": { get: { tags: ["Meta"], operationId: "getGuideNameChangeApi", summary: "SEO guide: UK company name change API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/uk-due-diligence-api": { get: { tags: ["Meta"], operationId: "getUseCaseDueDiligenceApi", summary: "SEO use-case: UK due diligence register layer", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-administration-check": { get: { tags: ["Meta"], operationId: "getGuideAdministrationCheck", summary: "SEO guide: UK company administration check", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-receivership-check": { get: { tags: ["Meta"], operationId: "getGuideReceivershipCheck", summary: "SEO guide: UK company receivership check", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-voluntary-strike-off-check": { get: { tags: ["Meta"], operationId: "getGuideVoluntaryStrikeOff", summary: "SEO guide: UK voluntary strike-off check", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-status-check-api": { get: { tags: ["Meta"], operationId: "getGuideCompanyStatusCheck", summary: "SEO guide: UK company status check API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/compare/creditsafe-alternative": { get: { tags: ["Meta"], operationId: "getCompareCreditsafeAlternative", summary: "SEO compare: Creditsafe alternative positioning", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-insolvency-check": { get: { tags: ["Meta"], operationId: "getGuideInsolvencyCheck", summary: "SEO guide: UK company insolvency check", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/compare/dun-bradstreet-alternative": { get: { tags: ["Meta"], operationId: "getCompareDunBradstreetAlternative", summary: "SEO compare: Dun & Bradstreet alternative positioning", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/compare/experian-alternative": { get: { tags: ["Meta"], operationId: "getCompareExperianAlternative", summary: "SEO compare: Experian alternative positioning", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/free-uk-company-api": { get: { tags: ["Meta"], operationId: "getGuideFreeUkCompanyApi", summary: "SEO guide: free UK company API for agents", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/uk-bulk-company-screening": { get: { tags: ["Meta"], operationId: "getUseCaseBulkCompanyScreening", summary: "SEO use-case: UK bulk company screening", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/compare/opencorporates-alternative": { get: { tags: ["Meta"], operationId: "getCompareOpencorporatesAlternative", summary: "SEO compare: OpenCorporates alternative positioning", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-compulsory-strike-off-check": { get: { tags: ["Meta"], operationId: "getGuideCompulsoryStrikeOff", summary: "SEO guide: UK compulsory strike-off check", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/companies-house-api-for-agents": { get: { tags: ["Meta"], operationId: "getGuideCompaniesHouseApiForAgents", summary: "SEO guide: Companies House API for AI agents", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-search-api": { get: { tags: ["Meta"], operationId: "getGuideUkCompanySearchApi", summary: "SEO guide: UK company search API for agents", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-psc-change-monitoring": { get: { tags: ["Meta"], operationId: "getGuidePscChangeMonitoring", summary: "SEO guide: UK PSC change monitoring", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-officer-appointment-api": { get: { tags: ["Meta"], operationId: "getGuideOfficerAppointmentApi", summary: "SEO guide: UK officer appointment API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/liquidation-never-low-risk": { get: { tags: ["Meta"], operationId: "getGuideLiquidationNeverLow", summary: "SEO guide: liquidation is never Low risk", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/compare/companies-house-raw-vs-verdict": { get: { tags: ["Meta"], operationId: "getCompareChRawVsVerdict", summary: "SEO compare: Companies House raw API vs risk verdict", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-incorporation-check": { get: { tags: ["Meta"], operationId: "getGuideIncorporationCheck", summary: "SEO guide: UK company incorporation check", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-not-active-check": { get: { tags: ["Meta"], operationId: "getGuideNotActiveCheck", summary: "SEO guide: UK company not-active check", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-watchlist-api": { get: { tags: ["Meta"], operationId: "getGuideUkCompanyWatchlistApi", summary: "SEO guide: UK company watchlist API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-compare-api": { get: { tags: ["Meta"], operationId: "getGuideUkCompanyCompareApi", summary: "SEO guide: UK company compare API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-red-flags-api": { get: { tags: ["Meta"], operationId: "getGuideUkCompanyRedFlagsApi", summary: "SEO guide: UK company red flags API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-dormant-check": { get: { tags: ["Meta"], operationId: "getGuideUkCompanyDormantCheck", summary: "SEO guide: UK company dormant check", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-decision-api": { get: { tags: ["Meta"], operationId: "getGuideUkCompanyDecisionApi", summary: "SEO guide: UK company decision API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-alerts-api": { get: { tags: ["Meta"], operationId: "getGuideUkCompanyAlertsApi", summary: "SEO guide: UK company alerts API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-filing-history-api": { get: { tags: ["Meta"], operationId: "getGuideUkCompanyFilingHistoryApi", summary: "SEO guide: UK company filing history API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-health-api": { get: { tags: ["Meta"], operationId: "getGuideUkCompanyHealthApi", summary: "SEO guide: UK company health API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-report-api": { get: { tags: ["Meta"], operationId: "getGuideUkCompanyReportApi", summary: "SEO guide: UK company report API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-officers-api": { get: { tags: ["Meta"], operationId: "getGuideUkCompanyOfficersApi", summary: "SEO guide: UK company officers API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-timeline-api": { get: { tags: ["Meta"], operationId: "getGuideUkCompanyTimelineApi", summary: "SEO guide: UK company timeline API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-summary-api": { get: { tags: ["Meta"], operationId: "getGuideUkCompanySummaryApi", summary: "SEO guide: UK company summary API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-analysis-api": { get: { tags: ["Meta"], operationId: "getGuideUkCompanyAnalysisApi", summary: "SEO guide: UK company analysis API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-strengths-api": { get: { tags: ["Meta"], operationId: "getGuideUkCompanyStrengthsApi", summary: "SEO guide: UK company strengths API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-active-check": { get: { tags: ["Meta"], operationId: "getGuideUkCompanyActiveCheck", summary: "SEO guide: UK company active check", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-bulk-csv-api": { get: { tags: ["Meta"], operationId: "getGuideUkCompanyBulkCsvApi", summary: "SEO guide: UK company bulk CSV screening API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-psc-api": { get: { tags: ["Meta"], operationId: "getGuideUkCompanyPscApi", summary: "SEO guide: UK company PSC API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-directors-api": { get: { tags: ["Meta"], operationId: "getGuideUkCompanyDirectorsApi", summary: "SEO guide: UK company directors API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-watchlist-csv-api": { get: { tags: ["Meta"], operationId: "getGuideUkCompanyWatchlistCsvApi", summary: "SEO guide: UK company watchlist CSV API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-watchlist-report-api": { get: { tags: ["Meta"], operationId: "getGuideUkCompanyWatchlistReportApi", summary: "SEO guide: UK company watchlist report API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-page-api": { get: { tags: ["Meta"], operationId: "getGuideUkCompanyPageApi", summary: "SEO guide: UK company HTML page API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/guides/uk-company-changes-api": { get: { tags: ["Meta"], operationId: "getGuideUkCompanyChangesApi", summary: "SEO guide: UK company changes API", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/fintech-kyb-onboarding": { get: { tags: ["Meta"], operationId: "getUseCaseFintechKybOnboarding", summary: "SEO use-case: fintech KYB onboarding", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/marketplace-seller-vetting": { get: { tags: ["Meta"], operationId: "getUseCaseMarketplaceSellerVetting", summary: "SEO use-case: marketplace seller vetting", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/procurement-vendor-screening": { get: { tags: ["Meta"], operationId: "getUseCaseProcurementVendorScreening", summary: "SEO use-case: procurement vendor screening", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/insurance-underwriting-screen": { get: { tags: ["Meta"], operationId: "getUseCaseInsuranceUnderwritingScreen", summary: "SEO use-case: insurance underwriting screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/property-landlord-company-check": { get: { tags: ["Meta"], operationId: "getUseCasePropertyLandlordCompanyCheck", summary: "SEO use-case: property landlord company check", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/legal-entity-verification": { get: { tags: ["Meta"], operationId: "getUseCaseLegalEntityVerification", summary: "SEO use-case: UK legal entity verification", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/bank-account-opening-kyb": { get: { tags: ["Meta"], operationId: "getUseCaseBankAccountOpeningKyb", summary: "SEO use-case: bank account opening KYB", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/compare/kompany-alternative": { get: { tags: ["Meta"], operationId: "getCompareKompanyAlternative", summary: "SEO compare: Kompany alternative positioning", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/lending-counterparty-screen": { get: { tags: ["Meta"], operationId: "getUseCaseLendingCounterpartyScreen", summary: "SEO use-case: lending counterparty screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/construction-subcontractor-screen": { get: { tags: ["Meta"], operationId: "getUseCaseConstructionSubcontractorScreen", summary: "SEO use-case: construction subcontractor screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/logistics-carrier-vetting": { get: { tags: ["Meta"], operationId: "getUseCaseLogisticsCarrierVetting", summary: "SEO use-case: logistics carrier vetting", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/trade-credit-screen": { get: { tags: ["Meta"], operationId: "getUseCaseTradeCreditScreen", summary: "SEO use-case: trade credit screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/saas-vendor-risk": { get: { tags: ["Meta"], operationId: "getUseCaseSaasVendorRisk", summary: "SEO use-case: SaaS vendor risk", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/recruitment-agency-vetting": { get: { tags: ["Meta"], operationId: "getUseCaseRecruitmentAgencyVetting", summary: "SEO use-case: recruitment agency vetting", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/ecommerce-merchant-vetting": { get: { tags: ["Meta"], operationId: "getUseCaseEcommerceMerchantVetting", summary: "SEO use-case: ecommerce merchant vetting", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/franchisee-company-check": { get: { tags: ["Meta"], operationId: "getUseCaseFranchiseeCompanyCheck", summary: "SEO use-case: franchisee company check", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/hospitality-supplier-screen": { get: { tags: ["Meta"], operationId: "getUseCaseHospitalitySupplierScreen", summary: "SEO use-case: hospitality supplier screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/facilities-management-vendor": { get: { tags: ["Meta"], operationId: "getUseCaseFacilitiesManagementVendor", summary: "SEO use-case: facilities management vendor", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/healthcare-supplier-screen": { get: { tags: ["Meta"], operationId: "getUseCaseHealthcareSupplierScreen", summary: "SEO use-case: healthcare supplier screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/education-supplier-screen": { get: { tags: ["Meta"], operationId: "getUseCaseEducationSupplierScreen", summary: "SEO use-case: education supplier screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/energy-supplier-screen": { get: { tags: ["Meta"], operationId: "getUseCaseEnergySupplierScreen", summary: "SEO use-case: energy supplier screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/cleaning-contractor-screen": { get: { tags: ["Meta"], operationId: "getUseCaseCleaningContractorScreen", summary: "SEO use-case: cleaning contractor screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/manufacturing-supplier-screen": { get: { tags: ["Meta"], operationId: "getUseCaseManufacturingSupplierScreen", summary: "SEO use-case: manufacturing supplier screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/charity-grantee-screen": { get: { tags: ["Meta"], operationId: "getUseCaseCharityGranteeScreen", summary: "SEO use-case: charity grantee screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/waste-management-contractor": { get: { tags: ["Meta"], operationId: "getUseCaseWasteManagementContractor", summary: "SEO use-case: waste management contractor", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/it-msp-vendor": { get: { tags: ["Meta"], operationId: "getUseCaseItMspVendor", summary: "SEO use-case: IT MSP vendor", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/accounting-practice-screen": { get: { tags: ["Meta"], operationId: "getUseCaseAccountingPracticeScreen", summary: "SEO use-case: accounting practice screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/legal-practice-screen": { get: { tags: ["Meta"], operationId: "getUseCaseLegalPracticeScreen", summary: "SEO use-case: legal practice screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/security-guarding-contractor": { get: { tags: ["Meta"], operationId: "getUseCaseSecurityGuardingContractor", summary: "SEO use-case: security guarding contractor", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/catering-supplier-screen": { get: { tags: ["Meta"], operationId: "getUseCaseCateringSupplierScreen", summary: "SEO use-case: catering supplier screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/pest-control-contractor": { get: { tags: ["Meta"], operationId: "getUseCasePestControlContractor", summary: "SEO use-case: pest control contractor", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/electrical-contractor-screen": { get: { tags: ["Meta"], operationId: "getUseCaseElectricalContractorScreen", summary: "SEO use-case: electrical contractor screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/plumbing-contractor-screen": { get: { tags: ["Meta"], operationId: "getUseCasePlumbingContractorScreen", summary: "SEO use-case: plumbing contractor screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/scaffolding-contractor-screen": { get: { tags: ["Meta"], operationId: "getUseCaseScaffoldingContractorScreen", summary: "SEO use-case: scaffolding contractor screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/roofing-contractor-screen": { get: { tags: ["Meta"], operationId: "getUseCaseRoofingContractorScreen", summary: "SEO use-case: roofing contractor screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/fire-protection-contractor-screen": { get: { tags: ["Meta"], operationId: "getUseCaseFireProtectionContractorScreen", summary: "SEO use-case: fire protection contractor screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/painting-decorating-contractor-screen": { get: { tags: ["Meta"], operationId: "getUseCasePaintingDecoratingContractorScreen", summary: "SEO use-case: painting decorating contractor screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/glazing-contractor-screen": { get: { tags: ["Meta"], operationId: "getUseCaseGlazingContractorScreen", summary: "SEO use-case: glazing contractor screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/hvac-contractor-screen": { get: { tags: ["Meta"], operationId: "getUseCaseHvacContractorScreen", summary: "SEO use-case: HVAC contractor screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/landscaping-contractor-screen": { get: { tags: ["Meta"], operationId: "getUseCaseLandscapingContractorScreen", summary: "SEO use-case: landscaping contractor screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/groundworks-contractor-screen": { get: { tags: ["Meta"], operationId: "getUseCaseGroundworksContractorScreen", summary: "SEO use-case: groundworks contractor screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/joinery-contractor-screen": { get: { tags: ["Meta"], operationId: "getUseCaseJoineryContractorScreen", summary: "SEO use-case: joinery contractor screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/plastering-contractor-screen": { get: { tags: ["Meta"], operationId: "getUseCasePlasteringContractorScreen", summary: "SEO use-case: plastering contractor screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/tiling-contractor-screen": { get: { tags: ["Meta"], operationId: "getUseCaseTilingContractorScreen", summary: "SEO use-case: tiling contractor screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/bricklaying-contractor-screen": { get: { tags: ["Meta"], operationId: "getUseCaseBricklayingContractorScreen", summary: "SEO use-case: bricklaying contractor screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/floor-fitting-contractor-screen": { get: { tags: ["Meta"], operationId: "getUseCaseFloorFittingContractorScreen", summary: "SEO use-case: floor fitting contractor screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/drylining-contractor-screen": { get: { tags: ["Meta"], operationId: "getUseCaseDryliningContractorScreen", summary: "SEO use-case: drylining contractor screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/use-cases/carpentry-contractor-screen": { get: { tags: ["Meta"], operationId: "getUseCaseCarpentryContractorScreen", summary: "SEO use-case: carpentry contractor screen", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/privacy": { get: { tags: ["Meta"], operationId: "getPrivacyPolicy", summary: "Privacy Policy (HTML)", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
    "/terms": { get: { tags: ["Meta"], operationId: "getTermsOfService", summary: "Terms of Service (HTML)", responses: { "200": ok("HTML", { type: "string" }, "text/html") } } },
  },
  components: {
    parameters: {
      CompanyNumber: {
        name: "number",
        in: "query",
        required: true,
        description: "Companies House company number: 8 characters, e.g. 00445790 or SC123456. Shorter all-digit numbers are zero-padded.",
        schema: { type: "string", pattern: "^[A-Za-z0-9]{1,8}$" },
        example: "00445790",
      },
      CompanyNumbers: {
        name: "numbers",
        in: "query",
        required: true,
        description: "Comma-separated company numbers. Duplicates are removed; invalid numbers are reported in `invalid`. Max 20 unique.",
        schema: { type: "string" },
        example: "00445790,03977902,13508008",
      },
    },
    schemas: {
      Error: {
        type: "object",
        required: ["error", "code"],
        properties: {
          error: { type: "string", description: "Human-readable message" },
          code: {
            type: "string",
            enum: [
              "not_found",
              "missing_company_number",
              "invalid_company_number",
              "missing_numbers",
              "too_many_numbers",
              "invalid_query",
              "upstream_rate_limited",
              "upstream_unavailable",
              "upstream_timeout",
              "not_configured",
              "request_too_large",
              "method_not_allowed",
              "invalid_since",
              "internal_error",
            ],
          },
          company_number: { type: "string" },
        },
      },
      Check: {
        type: "object",
        properties: {
          id: { type: "string", enum: ["status", "strike_off_proposal", "insolvency", "liquidation", "accounts", "confirmation_statement"] },
          passed: { type: ["boolean", "null"], description: "null = could not be checked (never a pass)" },
          detail: { type: "string" },
        },
      },
      Flag: {
        type: "object",
        properties: {
          code: { type: "string", examples: ["in_insolvency_process", "compulsory_strike_off_notice", "accounts_overdue", "director_churn"] },
          severity: { type: "string", enum: ["critical", "high", "medium", "info"] },
          title: { type: "string" },
          detail: { type: "string" },
          observed_on: { type: ["string", "null"], format: "date" },
          why_it_matters: { type: "string", description: "Plain-English reason this finding matters (present on /v1/company/risk)." },
          sources: {
            type: "array",
            description: "Public Companies House pages where the finding can be verified (present on /v1/company/risk).",
            items: { type: "object", properties: { label: { type: "string" }, url: { type: "string", format: "uri" } } },
          },
          evidence: {
            type: "array",
            items: {
              type: "object",
              properties: {
                source: { type: "string" },
                field: { type: "string" },
                value: {},
                date: { type: ["string", "null"] },
                description: { type: "string" },
                transaction_id: { type: "string" },
              },
            },
          },
        },
      },
      Health: {
        type: "object",
        properties: {
          company: { type: "string" },
          company_status: { type: "string" },
          score: { type: ["integer", "null"], description: "null = not assessed (company not active)" },
          score_available: { type: "boolean" },
          risk: { type: "string", enum: ["Low", "Medium", "High", "Not assessed"] },
          risk_level: { type: "string" },
          recommendation: { type: "string", enum: ["Proceed", "Review", "Investigate", "Not applicable"] },
          confidence: { type: "string", enum: ["High", "Medium", "Low"] },
          register_category: { type: "string", enum: ["active", "insolvency_process", "closed", "other"] },
          checks_checked: { type: "integer" },
          checks_total: { type: "integer" },
          checks_not_checked: { type: "integer" },
          basis: { type: "string" },
          checks: { type: "array", items: { $ref: "#/components/schemas/Check" } },
          reasons: { type: "array", items: { type: "string" } },
        },
      },
      RiskVerdict: {
        type: "object",
        properties: {
          api_version: { type: "string", const: "1" },
          generated_at: { type: "string", format: "date-time" },
          summary: {
            type: "object",
            description:
              "Unified at-a-glance summary: company, status, concern, recommended action, data coverage and data freshness. Prefer this and verdict over the legacy compliance block.",
            properties: {
              company_name: { type: "string" },
              company_number: { type: "string" },
              company_status: { type: "string" },
              concern: { type: "string", enum: ["low", "elevated", "high", "severe", "not_trading", "not_assessed"] },
              action: { type: "string", enum: ["standard_checks", "review", "escalate"] },
              headline: { type: "string" },
              plain_verdict: {
                type: "string",
                description: "Coverage-aware one-line wording, e.g. 'No register red flags found. Financial position not assessed.'",
              },
              coverage: {
                type: "object",
                properties: {
                  checks: {
                    type: "array",
                    description: "Every available register/filing check with whether it ran.",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "string" },
                        label: { type: "string" },
                        status: { type: "string", enum: ["ran", "not_run"] },
                        reason: { type: "string" },
                      },
                    },
                  },
                  scope: { type: "string", const: "register_and_filing_signals" },
                  level: { type: "string", enum: ["complete", "partial"], description: "partial = at least one register or filing check could not run" },
                  checks_run: { type: "integer" },
                  checks_total: { type: "integer" },
                  not_checked: { type: "array", items: { type: "string" } },
                  not_assessed: { type: "array", items: { type: "string" }, description: "Areas this API does not analyse at all." },
                  statement: { type: "string" },
                },
              },
              freshness: {
                type: "object",
                properties: {
                  generated_at: { type: "string", format: "date-time" },
                  source: { type: "string" },
                  max_data_age_seconds: { type: "integer", description: "0 = read live; 3600 = at least part served from the 1-hour cache." },
                  statement: { type: "string" },
                },
              },
            },
          },
          company: { type: "object" },
          verdict: {
            type: "object",
            properties: {
              concern: { type: "string", enum: ["low", "elevated", "high", "severe", "not_trading", "not_assessed"] },
              action: { type: "string", enum: ["standard_checks", "review", "escalate"] },
              headline: { type: "string" },
              reasons: { type: "array", items: { type: "string" } },
            },
          },
          compliance: {
            type: "object",
            deprecated: true,
            description:
              "Legacy block kept for backward compatibility. score is a ratio of register checks passed, not a credit or solvency score, and confidence ignores unassessed areas such as accounts figures. Use summary and verdict instead.",
            properties: {
              score: { type: ["integer", "null"] },
              risk: { type: "string" },
              recommendation: { type: "string" },
              confidence: { type: "string" },
              checks: { type: "array", items: { $ref: "#/components/schemas/Check" } },
            },
          },
          accounts: {
            type: "object",
            description:
              "Accounts metadata from the company profile and filing history already loaded (no extra upstream calls). Descriptive only: it does not change `verdict`, and figures inside the accounts are not analysed. Fields that cannot be determined are null and listed in `unavailable` with a reason; unavailable is not a negative finding.",
            properties: {
              availability: { type: "string", enum: ["filed", "none_filed_yet", "not_reported"] },
              accounts_type: { type: ["string", "null"], description: "Companies House accounts type of the latest accounts, e.g. micro-entity, small, dormant." },
              accounts_type_label: { type: ["string", "null"] },
              accounting_reference_date: { type: ["string", "null"], description: "day/month the accounting period ends, e.g. 31/3" },
              latest_accounts: {
                type: ["object", "null"],
                properties: {
                  made_up_to: { type: "string", format: "date" },
                  period_start_on: { type: ["string", "null"], format: "date" },
                  age_days: { type: "integer", description: "Days since the period end." },
                  age_months: { type: "integer" },
                  filed_on: { type: ["string", "null"], format: "date" },
                },
              },
              next_accounts: {
                type: ["object", "null"],
                properties: {
                  due_on: { type: ["string", "null"], format: "date" },
                  period_end_on: { type: ["string", "null"], format: "date" },
                  overdue: { type: ["boolean", "null"] },
                  days_overdue: { type: ["integer", "null"] },
                },
              },
              dormant: {
                type: "object",
                properties: {
                  indicated: { type: ["boolean", "null"], description: "true = a dormant indicator is present; false = none found; null = could not be assessed." },
                  basis: { type: "array", items: { type: "string" } },
                },
              },
              filing_timing: {
                type: "object",
                description: "Whether recent accounts filings were made before the standard statutory deadline. Descriptive, not a finding by itself.",
                properties: {
                  examined_accounts_filings: { type: "integer" },
                  determinable: { type: "integer" },
                  after_deadline: { type: "integer" },
                  basis: { type: "string" },
                  recent: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        filed_on: { type: "string" },
                        made_up_to: { type: ["string", "null"] },
                        type_label: { type: ["string", "null"] },
                        statutory_deadline: { type: ["string", "null"] },
                        days_vs_deadline: { type: ["integer", "null"], description: "Positive = filed after the deadline." },
                        timing: { type: "string", enum: ["on_time", "after_deadline", "unknown"] },
                        reason: { type: "string" },
                        transaction_id: { type: "string" },
                      },
                    },
                  },
                },
              },
              unavailable: {
                type: "array",
                items: { type: "object", properties: { field: { type: "string" }, reason: { type: "string" } } },
              },
              display: {
                type: "array",
                description: "Ready-to-render label/value rows. tone=unavailable means the value could not be determined (not a negative finding).",
                items: {
                  type: "object",
                  properties: {
                    label: { type: "string" },
                    value: { type: "string" },
                    tone: { type: "string", enum: ["info", "unavailable", "note"] },
                  },
                },
              },
              statement: { type: "string" },
            },
          },
          flags: { type: "array", items: { $ref: "#/components/schemas/Flag" } },
          positives: { type: "array", items: { type: "string" } },
          coverage: { type: "object" },
          sources: { type: "object" },
          snapshot: {
            type: "object",
            description: "Echo current concern for the next prior_concern poll (not stored server-side).",
            properties: {
              concern: { type: "string" },
              action: { type: "string" },
              generated_at: { type: "string", format: "date-time" },
              note: { type: "string" },
            },
          },
          concern_delta: {
            type: "object",
            description: "Present when prior_concern was supplied. Stateless client baseline compare only.",
            properties: {
              prior: { type: "string" },
              current: { type: "string" },
              changed: { type: "boolean" },
              direction: { type: "string", enum: ["worsened", "improved", "unchanged", "incomparable"] },
              why: { type: "array", items: { type: "string" } },
              note: { type: "string" },
            },
          },
          material_changes: {
            type: "array",
            description: "Present when include_changes/since requested. Cap 10 from same CH load.",
            items: { type: "object" },
          },
          changes_summary: { type: "object" },
          disclaimer: { type: "string" },
        },
      },
      ChangesDigest: {
        type: "object",
        properties: {
          api_version: { type: "string", const: "1" },
          generated_at: { type: "string", format: "date-time" },
          company: { type: "object" },
          since: { type: "string", format: "date" },
          window: {
            type: "object",
            properties: {
              from: { type: "string", format: "date" },
              to: { type: "string", format: "date" },
            },
          },
          changes: {
            type: "array",
            items: {
              type: "object",
              properties: {
                code: { type: "string" },
                severity: { type: "string", enum: ["critical", "high", "medium", "info"] },
                title: { type: "string" },
                detail: { type: "string" },
                observed_on: { type: ["string", "null"], format: "date" },
                category: {
                  type: "string",
                  enum: ["insolvency", "strike_off", "directors", "status", "charges", "compliance", "identity", "other"],
                },
                why_material: { type: "string" },
                recommended_follow_up: {
                  type: "string",
                  enum: ["escalate", "review", "monitor", "note"],
                },
                evidence: { type: "array", items: { type: "object" } },
              },
            },
          },
          digest_etag: { type: "string", description: "Weak ETag for efficient polling (also returned as ETag header)." },
          summary: {
            type: "object",
            properties: {
              total: { type: "integer" },
              by_severity: {
                type: "object",
                properties: {
                  critical: { type: "integer" },
                  high: { type: "integer" },
                  medium: { type: "integer" },
                  info: { type: "integer" },
                },
              },
            },
          },
          coverage: {
            type: "object",
            properties: {
              filings_examined: { type: "integer" },
              filings_total_available: { type: ["integer", "null"] },
              filings_window_truncated: { type: "boolean" },
              charges_examined: { type: "integer" },
              not_checked: { type: "array", items: { type: "string" } },
              profile_overdue_signals: { type: "string", const: "current_register_state" },
              poll_hint: { type: "string" },
              not_covered: { type: "array", items: { type: "string" } },
              upstream_calls: { type: "integer" },
              cache_hits: { type: "integer" },
            },
          },
          disclaimer: { type: "string" },
        },
      },
      SearchResult: {
        type: "object",
        properties: {
          total_results: { type: "integer" },
          items: {
            type: "array",
            items: {
              type: "object",
              properties: {
                company_name: { type: "string" },
                company_number: { type: "string" },
                company_status: { type: "string" },
                address: { type: ["string", "null"] },
              },
            },
          },
        },
      },
      Bulk: {
        type: "object",
        properties: {
          total_companies: { type: "integer" },
          low_risk: { type: "integer" },
          medium_risk: { type: "integer" },
          high_risk: { type: "integer" },
          not_assessed: { type: "integer" },
          portfolio_insights: { type: "array", items: { type: "string" } },
          companies: { type: "array", items: { type: "object" } },
          invalid: { type: "array", items: { type: "string" } },
          not_found: { type: "array", items: { type: "string" } },
          errors: { type: "array", items: { type: "object" } },
          duplicates_removed: { type: "integer" },
          limit: { type: "integer" },
        },
      },
      BulkRisk: {
        type: "object",
        properties: {
          api_version: { type: "string" },
          generated_at: { type: "string", format: "date-time" },
          limits: { type: "object" },
          summary: { type: "object" },
          name_resolution: { type: "array", items: { type: "object" } },
          results: {
            type: "array",
            items: {
              type: "object",
              properties: {
                input: { type: "string" },
                input_kind: { type: "string", enum: ["number", "name"] },
                company_number: { type: "string", nullable: true },
                error: { type: "object", nullable: true },
                company: { type: "object" },
                verdict: { type: "object" },
                flags: { type: "array", items: { type: "object" } },
                coverage: { type: "object" },
                sources: { type: "object" },
              },
            },
          },
          downloads: {
            type: "object",
            properties: { csv: { type: "string" }, xlsx: { type: "string" } },
          },
          disclaimer: { type: "string" },
        },
      },
      Compare: {
        type: "object",
        properties: {
          companies: { type: "array", items: { type: "object" } },
          invalid: { type: "array", items: { type: "string" } },
          not_found: { type: "array", items: { type: "string" } },
        },
      },
    },
  },
} as const;
