const OPENAPI_SPEC = {
  "openapi": "3.1.0",
  "info": {
    "title": "UK Company Intelligence API",
    "version": "1.0.0",
    "description": "Company intelligence for UK companies, built on Companies House public register data.\n\nAll data originates from the Companies House public register. No credit assessment or financial advice is provided.\n\n## For agents\n\n**Missing data is never reported as a pass.** The `checks` array marks each assessment item as `passed: true`, `passed: false`, or `passed: null`. A `null` value means the underlying data could not be retrieved — it is not a pass and not a failure. The `checks_not_checked` count tells you how many items were unavailable, and the score is computed only from the items that were actually checked.\n\n**A `null` score means `not assessed`, not `error`.** For a company whose register status is not `active` (for example `dissolved` or `liquidation`), no filing-compliance score is produced, because filing obligations do not apply to a company that is no longer on the register. In that case `score` is `null` and `score_available` is `false`. The `checks` array is still populated and describes what the register shows. Treat `score: null` as \"not applicable\" rather than as a failure to fetch.\n\n**Scores measure filing compliance, not creditworthiness.** The score reflects register status and whether filings are overdue. It does not measure solvency, and it is not licensed or regulated financial advice. `has_been_liquidated` is a historical flag: it stays true after a concluded liquidation, so a company can carry it while trading normally.\n\n**Officer lists are paginated at source.** Companies House returns officers in pages, and this API reads the first page only. A long-lived company may show fewer former directors than it has.",
    "license": {
      "name": "Data from Companies House, used under the Open Government Licence v3.0",
      "url": "https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/"
    },
    "contact": {
      "name": "UK Company Intelligence",
      "url": "https://company-api.ukcompanyintel.workers.dev/"
    }
  },
  "servers": [
    {
      "url": "https://company-api.ukcompanyintel.workers.dev",
      "description": "Production"
    }
  ],
  "tags": [
    { "name": "Search", "description": "Find a company by name when the company number is unknown." },
    { "name": "Company", "description": "Individual company resources." },
    { "name": "Assessment", "description": "Filing compliance assessment with per-check explanations." },
    { "name": "Report", "description": "Combined report in a single request." },
    { "name": "Meta", "description": "Service information and errors." }
  ],
  "paths": {
"/bulk": {
  "get": {
    "tags": ["Report"],
    "operationId": "bulkScreenCompanies",
    "summary": "Bulk company screening",
    "description": "Screens multiple companies and returns score, risk and recommendation.",
    "parameters": [
      {
        "name": "numbers",
        "in": "query",
        "required": true,
        "schema": {
          "type": "string"
        },
        "example": "03977902,00445790,13508008"
      }
    ],
    "responses": {
      "200": {
        "description": "Bulk screening results"
      }
    }
  }
},
"/watchlist": {
  "get": {
    "tags": ["Report"],
    "operationId": "getWatchlist",
    "summary": "Screen a watchlist of companies",
    "description": "Returns screening results, risk counts and portfolio insights for multiple companies.",
    "parameters": [
      {
        "name": "numbers",
        "in": "query",
        "required": true,
        "schema": {
          "type": "string"
        },
        "example": "03977902,00445790,13508008"
      }
    ],
    "responses": {
      "200": {
        "description": "Watchlist results"
      }
    }
  }
},
    "/": {
      "get": {
        "tags": ["Meta"],
        "operationId": "getServiceIndex",
        "summary": "Service index",
        "description": "Returns the API name, description and the list of available endpoints. Also returned when a company-scoped endpoint is called without a `number` parameter.",
        "responses": {
          "200": {
            "description": "Service index",
            "content": {
              "application/json": {
                "schema": { "$ref": "#/components/schemas/ServiceIndex" }
              }
            }
          }
        }
      }
    },
    "/search": {
      "get": {
        "tags": ["Search"],
        "operationId": "searchCompanies",
        "summary": "Search companies by name",
        "description": "Finds companies whose names match the query. Use this when you have a name but not a company number. Each result carries the `company_number` needed to call the company-scoped endpoints.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "required": true,
            "description": "Company name, or part of one. Between 2 and 160 characters. URL-encode it, including spaces and ampersands.",
            "schema": { "type": "string", "minLength": 2, "maxLength": 160 },
            "example": "Google"
          }
        ],
        "responses": {
          "200": {
            "description": "Matching companies. `items` may be empty when nothing matches.",
            "content": {
              "application/json": {
                "schema": { "$ref": "#/components/schemas/SearchResult" }
              }
            }
          },
          "400": { "$ref": "#/components/responses/InvalidQuery" },
          "429": { "$ref": "#/components/responses/RateLimited" },
          "502": { "$ref": "#/components/responses/UpstreamUnavailable" },
          "503": { "$ref": "#/components/responses/NotConfigured" }
        }
      }
    },
    "/summary": {
      "get": {
        "tags": ["Company"],
        "operationId": "getCompanySummary",
        "summary": "Core registration details",
        "description": "The smallest useful response: identity, status and classification. Costs one upstream lookup, so prefer this over `/report` when you only need to confirm a company exists and is active.",
        "parameters": [{ "$ref": "#/components/parameters/CompanyNumber" }],
        "responses": {
          "200": {
            "description": "Company registration details",
            "content": {
              "application/json": {
                "schema": { "$ref": "#/components/schemas/CompanySummary" }
              }
            }
          },
          "404": { "$ref": "#/components/responses/CompanyNotFound" },
          "502": { "$ref": "#/components/responses/UpstreamUnavailable" }
        }
      }
    },
    "/health": {
      "get": {
        "tags": ["Assessment"],
        "operationId": "getCompanyHealth",
        "summary": "Filing compliance assessment",
        "description": "Returns the filing compliance score with the individual checks behind it. Prefer this over `/analysis` when you want the structured `checks` array without prose. `score` is `null` when the company is not active on the register — see the `score_available` field.",
        "parameters": [{ "$ref": "#/components/parameters/CompanyNumber" }],
        "responses": {
          "200": {
            "description": "Assessment with per-check detail",
            "content": {
              "application/json": {
                "schema": {
                  "allOf": [
                    { "$ref": "#/components/schemas/Health" },
                    {
                      "type": "object",
                      "properties": {
                        "company": { "type": "string" },
                        "company_status": { "$ref": "#/components/schemas/CompanyStatus" }
                      }
                    }
                  ]
                }
              }
            }
          },
          "404": { "$ref": "#/components/responses/CompanyNotFound" },
          "502": { "$ref": "#/components/responses/UpstreamUnavailable" }
        }
      }
    },
    "/analysis": {
      "get": {
        "tags": ["Assessment"],
        "operationId": "getCompanyAnalysis",
        "summary": "Assessment with a written summary",
        "description": "The same assessment as `/health`, plus a `summary` string suitable for quoting directly to a user or including in an agent's output.",
        "parameters": [{ "$ref": "#/components/parameters/CompanyNumber" }],
        "responses": {
          "200": {
            "description": "Assessment plus natural-language summary",
            "content": {
              "application/json": {
                "schema": {
                  "allOf": [
                    { "$ref": "#/components/schemas/Health" },
                    {
                      "type": "object",
                      "properties": {
                        "company": { "type": "string" },
                        "company_status": { "$ref": "#/components/schemas/CompanyStatus" },
                        "summary": { "type": "string" }
                      }
                    }
                  ]
                }
              }
            }
          },
          "404": { "$ref": "#/components/responses/CompanyNotFound" },
          "502": { "$ref": "#/components/responses/UpstreamUnavailable" }
        }
      }
    },
    "/alerts": {
      "get": {
        "tags": ["Assessment"],
        "operationId": "getCompanyAlerts",
        "summary": "Warnings and notable findings",
        "description": "A plain list of everything worth flagging: overdue filings, insolvency cases, register status, and any check that could not be completed. Every applicable alert is listed, not just the first. When nothing applies the list contains the single string \"No current alerts\".",
        "parameters": [{ "$ref": "#/components/parameters/CompanyNumber" }],
        "responses": {
          "200": {
            "description": "Applicable alerts",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "company": { "type": "string" },
                    "company_status": { "$ref": "#/components/schemas/CompanyStatus" },
                    "alerts": { "type": "array", "items": { "type": "string" } }
                  },
                  "required": ["company", "company_status", "alerts"]
                }
              }
            }
          },
          "404": { "$ref": "#/components/responses/CompanyNotFound" },
          "502": { "$ref": "#/components/responses/UpstreamUnavailable" }
        }
      }
    },
    "/officers": {
      "get": {
        "tags": ["Company"],
        "operationId": "getCompanyOfficers",
        "summary": "Company officers",
        "description": "A flat list of up to 20 officers of any role, as returned by Companies House. This endpoint does not separate current from resigned officers and does not include resignation dates. Use `/report` when you need the directors split into current and resigned.",
        "parameters": [{ "$ref": "#/components/parameters/CompanyNumber" }],
        "responses": {
          "200": {
            "description": "Officer list",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "total": { "type": "integer", "description": "Total officers on record, which may exceed the returned list." },
                    "officers": { "type": "array", "items": { "$ref": "#/components/schemas/Officer" } }
                  },
                  "required": ["total", "officers"]
                }
              }
            }
          },
          "404": { "$ref": "#/components/responses/CompanyNotFound" },
          "502": { "$ref": "#/components/responses/UpstreamUnavailable" }
        }
      }
    },
"/directors": {
  "get": {
    "tags": ["Company"],
    "operationId": "getCompanyDirectors",
    "summary": "Current and resigned directors",
    "description": "Returns directors split into current and resigned.",
    "parameters": [
      {
        "$ref": "#/components/parameters/CompanyNumber"
      }
    ],
    "responses": {
"200": {
  "description": "Director lists",
  "content": {
    "application/json": {
      "schema": {
        "type": "object",
        "properties": {
          "current_directors": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/Officer"
            }
          },
          "resigned_directors": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/Officer"
            }
          }
        }
      }
    }
  }
},
            "404": {
        "$ref": "#/components/responses/CompanyNotFound"
      },
      "502": {
        "$ref": "#/components/responses/UpstreamUnavailable"
      }
    }
  }
},
    "/filings": {
      "get": {
        "tags": ["Company"],
        "operationId": "getCompanyFilings",
        "summary": "Recent filing history",
        "description": "Up to 20 recent filings with their raw Companies House description code. The description codes are not interpreted here; `/report` translates the most common ones into readable events.",
        "parameters": [{ "$ref": "#/components/parameters/CompanyNumber" }],
        "responses": {
          "200": {
            "description": "Filing history",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "date": { "type": "string", "format": "date" },
                      "category": { "type": "string" },
                      "description": { "type": "string", "description": "Raw Companies House description code, for example `accounts-with-accounts-type-full`." }
                    }
                  }
                }
              }
            }
          },
          "404": { "$ref": "#/components/responses/CompanyNotFound" },
          "502": { "$ref": "#/components/responses/UpstreamUnavailable" }
        }
      }
    },
    "/report": {
      "get": {
        "tags": ["Report"],
        "operationId": "getCompanyReport",
        "summary": "Combined company report",
        "description": "Everything in one request: registration details, filing deadlines, the compliance assessment with its checks, alerts, translated recent filings, and directors split into current and resigned. Costs several upstream lookups, so use it when you need more than one section. When you need only the assessment, `/health` is cheaper.",
        "parameters": [{ "$ref": "#/components/parameters/CompanyNumber" }],
        "responses": {
          "200": {
            "description": "Complete company report",
            "content": {
              "application/json": {
                "schema": { "$ref": "#/components/schemas/Report" }
              }
            }
          },
          "404": { "$ref": "#/components/responses/CompanyNotFound" },
          "502": { "$ref": "#/components/responses/UpstreamUnavailable" }
        }
      }
    }
,
"/compare": {
  "get": {
    "tags": ["Report"],
    "operationId": "compareCompanies",
    "summary": "Compare companies",
    "description": "Returns basic comparison data for multiple companies in a single request.",
    "parameters": [
      {
        "name": "numbers",
        "in": "query",
        "required": true,
        "description": "Comma-separated company numbers.",
        "schema": {
          "type": "string"
        },
        "example": "03977902,00445790"
      }
    ],
    "responses": {
      "200": {
        "description": "Comparison results"
      }
    }
  }
}
},

"components": {
    "parameters": {
      "CompanyNumber": {
        "name": "number",
        "in": "query",
        "required": true,
        "description": "The Companies House company number, eight characters, zero-padded. Include leading zeros. All-digit numbers may be shorter than eight characters and are padded automatically by Companies House. Prefixes such as `SC`, `NI` and `OC` identify Scotland, Northern Ireland and limited liability partnerships.",
        "schema": { "type": "string", "pattern": "^[A-Za-z0-9]{1,8}$" },
        "examples": {
          "EnglandWales": { "value": "00445790", "summary": "TESCO PLC" },
          "AnotherEnglandWales": { "value": "03977902", "summary": "GOOGLE UK LIMITED" },
          "Scotland": { "value": "SC311560", "summary": "Scottish registration" }
        }
      }
    },
    "responses": {
      "CompanyNotFound": {
        "description": "No company exists with that number on the register.",
        "content": {
          "application/json": {
            "schema": { "$ref": "#/components/schemas/ErrorResponse" },
            "example": {
              "error": "Company not found",
              "company_number": "00000000",
              "upstream_status": 404
            }
          }
        }
      },
      "InvalidQuery": {
        "description": "The search term was missing or outside the accepted length.",
        "content": {
          "application/json": {
            "schema": { "$ref": "#/components/schemas/ErrorResponse" },
            "example": { "error": "Enter a search term between 2 and 160 characters." }
          }
        }
      },
      "RateLimited": {
        "description": "The upstream register is rate limiting requests. Back off and retry.",
        "content": {
          "application/json": {
            "schema": { "$ref": "#/components/schemas/ErrorResponse" },
            "example": { "error": "Search is busy. Please try again shortly." }
          }
        }
      },
      "UpstreamUnavailable": {
        "description": "The Companies House API could not be reached or returned an unusable response. Retrying later may succeed.",
        "content": {
          "application/json": {
            "schema": { "$ref": "#/components/schemas/ErrorResponse" },
            "example": { "error": "Company search is temporarily unavailable." }
          }
        }
      },
      "NotConfigured": {
        "description": "The service is running without an upstream API key configured.",
        "content": {
          "application/json": {
            "schema": { "$ref": "#/components/schemas/ErrorResponse" },
            "example": { "error": "Company search is not configured." }
          }
        }
      }
    },
    "schemas": {
      "ServiceIndex": {
        "type": "object",
        "properties": {
          "message": { "type": "string" },
          "description": { "type": "string" },
          "endpoints": { "type": "array", "items": { "type": "string" } }
        }
      },
      "ErrorResponse": {
        "type": "object",
        "properties": {
          "error": { "type": "string" },
          "company_number": { "type": "string" },
          "upstream_status": { "type": "integer", "description": "HTTP status returned by Companies House, when relevant." }
        },
        "required": ["error"]
      },
      "CompanyStatus": {
        "type": "string",
        "description": "Register status as recorded by Companies House.",
        "enum": [
          "active",
          "dissolved",
          "open",
          "closed",
          "converted-closed",
          "receivership",
          "administration",
          "liquidation",
          "insolvency-proceedings",
          "voluntary-arrangement",
          "registered",
          "removed"
        ]
      },
      "SearchResult": {
        "type": "object",
        "properties": {
          "total_results": {
            "type": "integer",
            "description": "Total matches on the register, which may exceed the number returned."
          },
          "items": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "company_name": { "type": "string" },
                "company_number": { "type": "string", "description": "Use this to call the company-scoped endpoints." },
                "company_status": { "$ref": "#/components/schemas/CompanyStatus" },
                "address": { "type": ["string", "null"], "description": "Registered office address snippet, or null when not held." }
              },
              "required": ["company_name", "company_number"]
            }
          }
        },
        "required": ["total_results", "items"]
      },
      "CompanySummary": {
        "type": "object",
        "properties": {
          "company_name": { "type": "string" },
          "company_number": { "type": "string" },
          "company_status": { "$ref": "#/components/schemas/CompanyStatus" },
          "date_of_creation": { "type": ["string", "null"], "format": "date" },
          "jurisdiction": { "type": ["string", "null"], "description": "For example `england-wales`." },
          "sic_codes": {
            "type": ["array", "null"],
            "items": { "type": "string" },
            "description": "Standard Industrial Classification codes. Absent or null when the register holds none."
          },
 "previous_company_names": {
  "type": "array",
  "description": "Previous company names held by Companies House.",
  "items": {
    "type": "object",
    "properties": {
      "name": {
        "type": "string"
      }
    }
  }
},
        }
      },
      "Check": {
        "type": "object",
        "description": "One item of the compliance assessment.",
        "properties": {
          "id": {
            "type": "string",
            "enum": ["status", "insolvency", "liquidation", "accounts", "confirmation_statement"],
            "description": "`status` — register status is active. `insolvency` — no insolvency cases on the register. `liquidation` — no liquidation in the record. `accounts` — accounts not overdue. `confirmation_statement` — confirmation statement not overdue."
          },
          "passed": {
            "type": ["boolean", "null"],
            "description": "`true` = the check passed. `false` = it failed. `null` = the data could not be retrieved, so the check was not performed. Never treat `null` as a pass."
          },
          "detail": {
            "type": "string",
            "description": "Plain-language explanation of the result, suitable for quoting."
          }
        },
        "required": ["id", "passed", "detail"]
      },

      "Health": {
        "type": "object",
        "properties": {
          "score": {
            "type": ["integer", "null"],
            "minimum": 0,
            "maximum": 100,
            "description": "Filing compliance score, 0 to 100. Computed only from checks that were actually performed. **`null` when the company is not active on the register** — see `score_available`. A null score is `not applicable`, not an error."
          },
          "score_available": {
            "type": "boolean",
            "description": "`true` when a score was produced. `false` when the register status is not `active`, in which case `score` is `null`."
          },
          "risk": {
            "type": "string",
            "enum": ["Low", "Medium", "High", "Not assessed"],
            "description": "Band derived from the score. `Not assessed` accompanies a null score."
          },
          "risk_level": {
            "type": "string",
            "description": "Readable form of `risk`, for example `Low Risk` or `Not assessed - register status is dissolved`."
          },
"recommendation": {
  "type": "string",
  "enum": [
    "Proceed",
    "Review",
    "Investigate",
    "Not applicable"
  ],
  "description": "Suggested outcome based on the filing compliance assessment."
},
          "checks_checked": { "type": "integer", "description": "How many checks were actually performed." },
          "checks_total": { "type": "integer", "description": "How many checks exist in total." },
          "checks_not_checked": {
            "type": "integer",
            "description": "How many checks could not be performed for lack of data. Distinguishes information that is missing from a negative finding."
          },
          "basis": { "type": "string", "description": "What the assessment is based on, and what it is not." },
          "checks": { "type": "array", "items": { "$ref": "#/components/schemas/Check" } },
          "reasons": {
            "type": "array",
            "items": { "type": "string" },
            "description": "The same checks as readable lines, prefixed `Pass`, `Fail` or `Not checked`."
          }
        },
        "required": ["score", "score_available", "risk", "risk_level", "checks"]
      },
      "Officer": {
        "type": "object",
        "properties": {
          "name": { "type": "string", "description": "Surname first, as recorded by Companies House." },
          "role": { "type": "string", "description": "For example `director` or `secretary`." },
          "appointed_on": { "type": ["string", "null"], "format": "date" },
          "resigned_on": { "type": ["string", "null"], "format": "date", "description": "Null for a current officer. Present in `/report` output only." }
        },
        "required": ["name", "role"]
      },
      "FilingEvent": {
        "type": "object",
        "properties": {
          "date": { "type": ["string", "null"], "format": "date" },
          "event": {
            "type": "string",
            "description": "Readable event where the description is mapped, otherwise the raw Companies House code, for example `gazette-dissolved-compulsory`."
          }
        },
        "required": ["date", "event"]
      },
      "ReportSummary": {
        "type": "object",
        "properties": {
          "company_name": { "type": "string" },
          "company_number": { "type": "string" },
          "company_status": { "$ref": "#/components/schemas/CompanyStatus" },
          "company_type": { "type": ["string", "null"], "description": "For example `ltd` or `plc`." },
          "can_file": { "type": ["boolean", "null"], "description": "Whether the company can still file with Companies House." },
          "next_accounts_due": { "type": ["string", "null"], "format": "date" },
          "days_until_accounts_due": { "type": ["integer", "null"], "description": "Negative when the date has passed." },
          "accounts_filing_urgency": { "type": ["string", "null"], "enum": ["High", "Medium", "Low", null] },
          "next_confirmation_statement_due": { "type": ["string", "null"], "format": "date" },
          "days_until_confirmation_statement_due": { "type": ["integer", "null"] },
          "confirmation_statement_urgency": { "type": ["string", "null"], "enum": ["High", "Medium", "Low", null] },
          "date_of_creation": { "type": ["string", "null"], "format": "date" },
          "company_age_years": {
            "type": ["integer", "null"],
            "description": "Completed years since incorporation, calculated from the full date. Null when the incorporation date is not held."
          },
          "jurisdiction": { "type": ["string", "null"] },
          "registered_office": {
            "type": ["string", "null"],
            "description": "Address assembled from the available address lines, or null when none are held."
          },
          "sic_codes": { "type": ["array", "null"], "items": { "type": "string" } },
          "primary_business": {
            "type": "string",
            "description": "Readable industry description for a recognised SIC code, otherwise `Business classification unavailable`."
          },
"previous_company_names": {
  "type": "array",
  "description": "Previous company names held by Companies House.",
  "items": {
    "type": "object",
    "properties": {
      "name": {
        "type": "string"
      }
    }
  }
},
        }
      },
      "Report": {
        "type": "object",
        "properties": {
          "generated_at": { "type": "string", "format": "date-time", "description": "When this response was assembled. Distinct from the dates of the filings it describes." },
          "snapshot": { "type": "string", "description": "One-line summary suitable for display." },
          "summary": { "$ref": "#/components/schemas/ReportSummary" },
          "health": { "$ref": "#/components/schemas/Health" },
          "analysis": {
            "type": "object",
            "properties": { "summary": { "type": "string" } },
            "required": ["summary"]
          },
          "alerts": {
            "type": "array",
            "items": { "type": "string" },
            "description": "Every applicable alert. Contains `No current alerts` when none apply."
          },
          "recent_filings": {
            "type": "array",
            "items": { "$ref": "#/components/schemas/FilingEvent" },
            "description": "Selected recent events, deduplicated by event type. Not a complete filing history."
          },
          "key_people": {
            "type": "array",
            "items": { "$ref": "#/components/schemas/Officer" },
            "description": "The first five current directors. Retained for compatibility; use `current_directors` for the full list."
          },
          "current_directors": {
            "type": "array",
            "items": { "$ref": "#/components/schemas/Officer" },
            "description": "Directors with no recorded resignation date."
          },
          "resigned_directors": {
            "type": "array",
            "items": { "$ref": "#/components/schemas/Officer" },
            "description": "Directors with a recorded resignation date."
          }
        },
        "required": ["generated_at", "snapshot", "summary", "health", "alerts"]
      }
    }
  }
} as const;

export default {
  async fetch(request: Request, env: any): Promise<Response> {

async function getFilings(
  companyNumber: string,
  auth: string
) {
  const response = await fetch(
    `https://api.company-information.service.gov.uk/company/${companyNumber}/filing-history`,
    {
      headers: {
        Authorization: `Basic ${auth}`
      },
      signal: AbortSignal.timeout(15000)
    }
  );

  return response.ok
    ? await response.json().catch(() => ({}))
    : {};
}

async function getOfficers(
  companyNumber: string,
  auth: string
) {
  const response = await fetch(
    `https://api.company-information.service.gov.uk/company/${companyNumber}/officers`,
    {
      headers: {
        Authorization: `Basic ${auth}`
      },
      signal: AbortSignal.timeout(15000)
    }
  );

  return response.ok
    ? await response.json().catch(() => ({}))
    : {};
}
async function getPsc(
  companyNumber: string,
  auth: string
) {
  const response = await fetch(
    `https://api.company-information.service.gov.uk/company/${companyNumber}/persons-with-significant-control`,
    {
      headers: {
        Authorization: `Basic ${auth}`
      },
      signal: AbortSignal.timeout(15000)
    }
  );

  return response.ok
    ? await response.json().catch(() => ({}))
    : {};
}
    const url = new URL(request.url);
    let pathname = url.pathname;
 const companyPageMatch =
  pathname.match(/^\/company\/([A-Za-z0-9]+)$/);

if (companyPageMatch) {
  url.searchParams.set(
    "number",
    companyPageMatch[1].toUpperCase()
  );
}

if (pathname === "/") {
  return new Response(
    `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>UK Company Intelligence</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: #f3f6fa;
      color: #172338;
      font-family: Arial, sans-serif;
      line-height: 1.6;
    }
    header {
      background: #10243a;
      color: white;
      padding: 24px;
    }
    .container {
      width: min(100% - 32px, 960px);
      margin: auto;
    }
    .brand { font-size: 20px; font-weight: bold; }
    main { padding: 48px 0; }
    h1 { font-size: clamp(30px, 5vw, 46px); line-height: 1.15; }
    h2 { margin-top: 0; }
    .intro { color: #526177; max-width: 640px; }
    .card {
      background: white;
      border: 1px solid #dce3ec;
      border-radius: 14px;
      padding: 24px;
      margin-top: 24px;
    }
    label { display: block; font-weight: bold; margin-bottom: 8px; }
    .search { display: flex; gap: 12px; }
    input {
      flex: 1;
      min-width: 0;
      padding: 14px;
      border: 1px solid #98a6b7;
      border-radius: 8px;
      font: inherit;

    }
    button {
      padding: 14px 22px;
      border: 0;
      border-radius: 8px;
      background: #086b61;
      color: white;
      font: inherit;
      font-weight: bold;
      cursor: pointer;
    }
    button:disabled { opacity: .6; cursor: wait; }
    input:focus-visible, button:focus-visible, a:focus-visible {
      outline: 3px solid #d18c00;
      outline-offset: 3px;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 16px;
    }
    dt { color: #526177; font-size: 14px; }
    dd { margin: 0 0 14px; font-weight: bold; overflow-wrap: anywhere; }
    li { margin-bottom: 12px; }
    a { color: #086b61; }
    .note, footer { color: #526177; font-size: 14px; }
    #message { margin-top: 16px; }
    #message.error { color: #a32222; }
    [hidden] { display: none !important; }
#summary-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin: 20px 0;
}
#metrics-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin: 20px 0;
}

#metrics-cards .summary-card {
  background: #f8fafc;
  border: 1px solid #dce3ec;
  color: #172338;
}

#metrics-cards .summary-value {
  color: #172338;
}

#metrics-cards .summary-label {
  color: #526177;
}

#summary-cards .summary-card {
  border-radius: 12px;
  padding: 18px;
  text-align: center;
  color: white;
}

#summary-cards .summary-card:nth-child(1) {
  background: #1e3a8a;
}

#summary-cards .summary-card:nth-child(2) {
  background: #0f766e;
}

#summary-cards .summary-card:nth-child(3) {
  background: #15803d;
}

#summary-cards .summary-card:nth-child(4) {
  background: #475569;
}

#summary-cards .summary-value {
  font-size: 30px;
  font-weight: bold;
  color: white;
  margin-bottom: 6px;
}
#summary-risk {
  color: #0f766e;
}

#summary-decision {
  color: #086b61;
}

#summary-status {
  text-transform: capitalize;
}

#summary-score {
  color: #10243a;
}

#summary-cards .summary-label {
  color: rgba(255,255,255,.85);
  font-size: 14px;
}
    @media (max-width: 540px) {
      .search { flex-direction: column; }
      main { padding-top: 24px; }
    }
  </style>
</head>
<body>
  <header>
    <div class="container brand">UK Company Intelligence</div>
  </header>

  <main class="container">
    <h1>Understand a UK company.</h1>
    <p class="intro">
  Instantly assess the filing risk of any UK company. Search by company name or number to view risk scores, alerts, directors and filing history.
</p>
<section class="card" aria-label="Company search">

  <form id="search-form">
    <label for="number">Company name or number</label>
    <div class="search">
      <input
        id="number"
        name="number"
        placeholder="For example, Google or 03977902"
        maxlength="160"
        minlength="2"
        autocomplete="off"
        spellcheck="false"
        required
      >
      <button id="search-button" type="submit">Search</button>
    </div>
  </form>

  <p class="note">
    Search by name, or enter the full eight-character company number.
  </p>

  <p id="message" role="status" aria-live="polite"></p>

</section>
     
      

    <section id="search-results" class="card" aria-labelledby="results-heading" hidden>
      <h2 id="results-heading">Matching companies</h2>
      <p id="results-summary" class="note"></p>
      <ul id="results-list"></ul>
    </section>

    <div id="report" hidden>
<section class="card" id="health-summary-card">
  <h2>Company Health Summary</h2>

  <div id="summary-cards">
    <div class="summary-card">
      <div class="summary-value" id="summary-score">-</div>
      <div class="summary-label">Score</div>
    </div>

    <div class="summary-card">
      <div class="summary-value" id="summary-risk">-</div>
      <div class="summary-label">Risk</div>
    </div>

    <div class="summary-card">
      <div class="summary-value" id="summary-decision">-</div>
     <div class="summary-label">Alerts</div>
    </div>

    <div class="summary-card">
      <div class="summary-value" id="summary-status">-</div>
      <div class="summary-label">Status</div>
    </div>
  </div>
</section>
      <section class="card">
        <h2 id="company-name"></h2>


     <dl id="overview" class="grid"></dl>
<a id="json-link">View API response</a>
<button id="copy-link" type="button">Copy API URL</button>

      </section>
    
      <section class="card">
        <h2>Filing deadlines</h2>
        <dl id="deadlines" class="grid"></dl>
      </section>

      <section class="card">
        <h2>Filing compliance assessment</h2>
        <p id="assessment-summary" class="note"></p>
        <div id="assessment"></div>
      </section>

      <section class="card">
        <h2>Alerts</h2>
        <ul id="alerts"></ul>
      </section>
 <section class="card">
  <h2>Insights</h2>
  <ul id="insights"></ul>
</section>
      <section class="card">

        <h2>Current directors</h2>
        <p class="note">
          Directors with no recorded resignation date.
        </p>
        <ul id="people"></ul>

        <h2>Resigned directors</h2>
        <p class="note">
          Directors with a recorded resignation date.
        </p>
        <ul id="people-resigned"></ul>
      </section>

      <section class="card">
        <h2>Selected recent filing events</h2>
        <p class="note">
          A summary of selected events, not a complete filing history.
        </p>
        <ul id="filings"></ul>
      </section>

      <p id="retrieved" class="note"></p>
    </div>
<div class="card">

  <h2>Tools</h2>

  <h3>Compare Companies</h3>

  <form action="/compare" method="get">

    <label for="compare-numbers">
      Company numbers (comma separated)
    </label>

    <input
      id="compare-numbers"
      name="numbers"
      placeholder="03977902,00445790"
    >

    <button type="submit">
      Compare
    </button>

  </form>

  <hr>

  <h3>Bulk Screening</h3>

  <form action="/bulk" method="get">

    <label for="bulk-numbers">
      Company numbers (comma separated)
    </label>

    <input
      id="bulk-numbers"
      name="numbers"
      placeholder="03977902,00445790,13508008"
    >

    <button type="submit">
      Run Screening
    </button>

  </form>

</div>
  </p>

</div>

    <footer class="card">
      Information sourced from Companies House. Registry information
      may be incomplete or out of date. This website does not provide
      a credit assessment or financial advice.
    </footer>
  </main>

  <script>
    const form = document.getElementById("search-form");
    const input = document.getElementById("number");
    const button = document.getElementById("search-button");
    const message = document.getElementById("message");
    const report = document.getElementById("report");
    const overview = document.getElementById("overview");

    function displayValue(value) {
      return value === null || value === undefined || value === ""
        ? "Not available"
        : String(value);
    }

    function addDetail(target, label, value) {
      const group = document.createElement("div");
      const term = document.createElement("dt");
      const description = document.createElement("dd");

      term.textContent = label;
      description.textContent = displayValue(value);
      group.append(term, description);
      target.append(group);
    }

    function showList(id, items, format, emptyMessage) {
      const list = document.getElementById(id);
      list.replaceChildren();

      if (!Array.isArray(items) || items.length === 0) {
        const item = document.createElement("li");
        item.textContent = emptyMessage;
        list.append(item);
        return;
      }

      for (const entry of items) {
        const item = document.createElement("li");
        item.textContent = format(entry);
        list.append(item);
      }
    }

    async function searchCompanies(query) {
      const results = document.getElementById("search-results");
      const list = document.getElementById("results-list");
      results.hidden = true;
      report.hidden = true;
      list.replaceChildren();
      message.className = "";
      if (query.length < 2 || query.length > 160) {
        message.className = "error";
        message.textContent = "Enter a company name between 2 and 160 characters.";
        return;
      }
      button.disabled = true;
      message.textContent = "Searching companies...";
      try {
        const response = await fetch("/search?q=" + encodeURIComponent(query));
        const data = await response.json();
        if (!response.ok || data.error || !Array.isArray(data.items)) {
          throw new Error(data.error || "Search unavailable");
        }
        for (const company of data.items) {
          const item = document.createElement("li");
          const link = document.createElement("a");
          link.href = "/?number=" +
  encodeURIComponent(company.company_number);
          link.textContent = displayValue(company.company_name);
          const details = document.createElement("p");
          details.className = "note";
          details.textContent = displayValue(company.company_number) + " - " +
            displayValue(company.company_status) + " - " + displayValue(company.address);
          item.append(link, details);
          list.append(item);
        }
        document.getElementById("results-summary").textContent = data.items.length
          ? "Showing " + data.items.length + " of " + displayValue(data.total_results) +
            " matches. Choose a company to view its report. Refine your search if needed."
          : "No matching companies found. Try a different name or a company number.";
        results.hidden = false;
        const pageUrl = new URL(window.location.href);
        pageUrl.searchParams.delete("number");
        pageUrl.searchParams.set("q", query);
        window.history.replaceState(null, "", pageUrl);
        message.textContent = data.items.length ? "Search complete." : "No matches found.";
      } catch (error) {
        message.className = "error";
        message.textContent = "Company search is temporarily unavailable. Please try again.";
      } finally {
        button.disabled = false;
      }
    }

    form.addEventListener("submit", async function (event) {
      event.preventDefault();

     
const query = input.value.trim();
const looksLikeNumber =
  /^[A-Za-z0-9]{8}$/.test(query) && /[0-9]/.test(query);

if (!looksLikeNumber) {
  await searchCompanies(query);
  return;
}

const number = query.toUpperCase();
      input.value = number;
      document.getElementById("search-results").hidden = true;

      if (!/^[A-Z0-9]{8}$/.test(number)) {
        message.className = "error";
        message.textContent = "Enter an eight-character company number.";
        return;
      }

      button.disabled = true;
      report.hidden = true;
      message.className = "";
      message.textContent = "Loading company information...";

      try {
        const endpoint = "/report?number=" + encodeURIComponent(number);
        const response = await fetch(endpoint);
        const data = await response.json();

        if (!response.ok || data.error || !data.summary?.company_name) {
          throw new Error("Report unavailable");
        }

        const summary = data.summary;
      const health = data.health || {};

document.getElementById("summary-score").textContent =
  health.score ?? "N/A";

document.getElementById("summary-risk").textContent =
  health.risk ?? "N/A";

const alertCount =
  Array.isArray(data.alerts) &&
  !(data.alerts.length === 1 &&
    data.alerts[0] === "No current alerts")
    ? data.alerts.length
    : 0;

document.getElementById("summary-decision").textContent =
  alertCount === 0
    ? "None"
    : String(alertCount);

document.getElementById("summary-status").textContent =
  summary.company_status ?? "N/A";


const scoreElement =
  document.getElementById("summary-score");

const riskElement =
  document.getElementById("summary-risk");

const decisionElement =
  document.getElementById("summary-decision");

const statusElement =
  document.getElementById("summary-status");

riskElement.style.color = "white";
decisionElement.style.color = "white";
statusElement.style.color = "white";
scoreElement.style.color = "white"

addDetail(
  overview,
  "Current Directors",
  data.current_directors?.length ?? 0
);

addDetail(
  overview,
  "Former Directors",
  data.resigned_directors?.length ?? 0
);
        addDetail(overview, "Company number", summary.company_number);
        addDetail(overview, "Status", summary.company_status);
        addDetail(overview, "Incorporated", summary.date_of_creation);
        addDetail(overview, "Company type", summary.company_type);
        addDetail(overview, "Jurisdiction", summary.jurisdiction);
        addDetail(overview, "Registered office", summary.registered_office);
        addDetail(
          overview,
          "SIC codes",
          Array.isArray(summary.sic_codes)
            ? summary.sic_codes.join(", ")
            : null
        );

        const deadlines = document.getElementById("deadlines");
        deadlines.replaceChildren();

        addDetail(deadlines, "Accounts due", summary.next_accounts_due);
        addDetail(
          deadlines,
          "Confirmation statement due",
          summary.next_confirmation_statement_due
        );
       
        showList(
          "people",
          data.current_directors,
          function (person) {
            return displayValue(person.name) + " - Appointed: " +
              displayValue(person.appointed_on);
          },
          "No current directors were included in this response."
        );

        showList(
          "people-resigned",
          data.resigned_directors,
          function (person) {
            return displayValue(person.name) + " - Appointed: " +
              displayValue(person.appointed_on) + " - Resigned: " +
              displayValue(person.resigned_on);
          },
          "No resigned directors were included in this response."
        );

        showList(
          "filings",
          data.recent_filings,
          function (filing) {
            return displayValue(filing.date) + " - " +
              displayValue(filing.event);
          },
          "No filing events were included in this response."
        );

        
        const checks = Array.isArray(health.checks) ? health.checks : [];
        const passed = checks.filter(function (check) {
          return check.passed === true;
        }).length;
        const notChecked = checks.filter(function (check) {
          return check.passed === null;
        }).length;

        document.getElementById("assessment-summary").textContent = checks.length
          ? "Score " + displayValue(health.score) + " of 100 from " +
            passed + " of " + checks.length + " checks" +
            (notChecked ? " (" + notChecked + " not checked)" : "") + ". " +
            displayValue(health.basis)
          : "No assessment was included in this response.";

        showList(
          "assessment",
          checks,
          function (check) {
            return check.passed === null
              ? "Not checked - " + displayValue(check.detail)
              : (check.passed ? "Passed" : "Failed") + " - " +
                displayValue(check.detail);
          },
          "No assessment detail was included in this response."
        );

        showList(
          "alerts",
          data.alerts,
          function (alert) {
            return displayValue(alert);
          },
          "No alerts were included in this response."
        );
        showList(
  "insights",
  data.insights,
  function (insight) {
    return displayValue(insight);
  },
  "No insights available."
);
       const jsonLink = document.getElementById("json-link");
jsonLink.href = endpoint;

const copyLink = document.getElementById("copy-link");

copyLink.onclick = async () => {
  try {
    await navigator.clipboard.writeText(
      window.location.origin + endpoint
    );

    copyLink.textContent = "Copied!";

    setTimeout(() => {
      copyLink.textContent = "Copy API URL";
    }, 2000);

  } catch (err) {
    prompt(
      "Copy this URL:",
      window.location.origin + endpoint
    );
  }
};
        document.getElementById("retrieved").textContent =
          "Report generated: " + displayValue(data.generated_at);

        const pageUrl = new URL(window.location.href);
        pageUrl.searchParams.delete("q");
        pageUrl.searchParams.set("number", number);
        window.history.replaceState(null, "", pageUrl);


report.hidden = false;



message.textContent = "Company report loaded.";
      } catch (error) {

        message.className = "error";
        message.textContent =
          "We could not load this report. Check the company number. " +
          "If it is correct, the service may be temporarily unavailable.";
      } finally {
        button.disabled = false;
      }
    });

 const savedNumber = new URLSearchParams(window.location.search)
  .get("number");

if (savedNumber && /^[A-Za-z0-9]{8}$/.test(savedNumber)) {
  input.value = savedNumber.toUpperCase();
  form.requestSubmit();
} else {
  const savedQuery = new URLSearchParams(window.location.search).get("q");

  if (
    savedQuery &&
    savedQuery.length >= 2 &&
    savedQuery.length <= 160
  ) {
    input.value = savedQuery;
    searchCompanies(savedQuery);
  }
}
  </script>
</body>
</html>`,
    {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store"
      }
    }
  );
}

if (pathname === "/openapi.json" || pathname === "/openapi") {
  return new Response(
    JSON.stringify(OPENAPI_SPEC),
    {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
        "Access-Control-Allow-Origin": "*"
      }
    }
  );
}

const companyNumber =
  url.searchParams.get("number") ||
  companyPageMatch?.[1]?.toUpperCase() ||
  null;
if (companyPageMatch) {
  pathname = "/company-page";
}
 const auth = btoa(`${env.CH_API_KEY}:`);

if (pathname === "/search") {
  const query = (url.searchParams.get("q") || "").trim();
  if (query.length < 2 || query.length > 160) {
    return Response.json({ error: "Enter a search term between 2 and 160 characters." }, { status: 400 });
  }
  if (!env.CH_API_KEY) {
    return Response.json({ error: "Company search is not configured." }, { status: 503 });
  }
  try {
    const searchUrl = new URL("https://api.company-information.service.gov.uk/search/companies");
    searchUrl.searchParams.set("q", query);
    searchUrl.searchParams.set("items_per_page", "20");
    const upstream = await fetch(searchUrl.toString(), {
      headers: {
       Authorization: `Basic ${auth}`
      },
      signal: AbortSignal.timeout(15000)
    });

    if (!upstream.ok) {
  
      return Response.json(
        { error: upstream.status === 429 ? "Search is busy. Please try again shortly." : "Company search is temporarily unavailable." },
        { status: upstream.status === 429 ? 429 : 502 }
      );
    }
    const data: any = await upstream.json();
    if (!Array.isArray(data.items)) {
      throw new Error("Invalid company search response");
    }
    return Response.json({
      total_results: data.total_results ?? data.items.length,
      items: data.items.map((item: any) => ({
        company_name: item.title,
        company_number: item.company_number,
        company_status: item.company_status,
        address: item.address_snippet ?? null
      }))
    });
  } catch (error) {
   
    return Response.json({ error: "Company search is temporarily unavailable." }, { status: 502 });
  }
}
if (pathname === "/bulk-csv") {

  const numbers = (url.searchParams.get("numbers") || "")
    .split(",")
    .map(n => n.trim())
    .filter(Boolean);

  const rows = [
    [
      "Company",
      "Number",
      "Status",
      "Score",
      "Risk",
      "Recommendation"
    ]
  ];

  for (const number of numbers) {

    try {

      const response = await fetch(
        `https://api.company-information.service.gov.uk/company/${number}`,
        {
          headers: {
            Authorization: `Basic ${auth}`
          }
        }
      );

      if (!response.ok) continue;

      const company = await response.json();

      const overdueAccounts =
        company.accounts?.overdue === true;

      const overdueStatement =
        company.confirmation_statement?.overdue === true;

      let score = 100;

      if (overdueAccounts) score -= 20;
      if (overdueStatement) score -= 20;

      const risk =
        score >= 90
          ? "Low"
          : score >= 70
          ? "Medium"
          : "High";

      const recommendation =
        score >= 90
          ? "Proceed"
          : score >= 70
          ? "Review"
          : "Investigate";

      rows.push([
        company.company_name,
        company.company_number,
        company.company_status,
        String(score),
        risk,
        recommendation
      ]);

    } catch {}
  }

  const csv = rows
    .map(row => row.join(","))
    .join("\n");

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition":
        'attachment; filename="bulk-screening.csv"'
    }
  });

}
if (pathname === "/watchlist-csv") {

  const numbers = (url.searchParams.get("numbers") || "")
    .split(",")
    .map(n => n.trim())
    .filter(Boolean);

  const rows = [
    [
      "Company",
      "Number",
      "Status",
      "Score",
      "Risk",
      "Recommendation"
    ]
  ];

  for (const number of numbers) {

    try {

      const response = await fetch(
        `https://api.company-information.service.gov.uk/company/${number}`,
        {
          headers: {
            Authorization: `Basic ${auth}`
          }
        }
      );

      if (!response.ok) continue;

      const company = await response.json();

      const overdueAccounts =
        company.accounts?.overdue === true;

      const overdueStatement =
        company.confirmation_statement?.overdue === true;

      let score = 100;

      if (overdueAccounts) score -= 20;
      if (overdueStatement) score -= 20;

      const risk =
        score >= 90
          ? "Low"
          : score >= 70
          ? "Medium"
          : "High";

      const recommendation =
        score >= 90
          ? "Proceed"
          : score >= 70
          ? "Review"
          : "Investigate";

      rows.push([
        company.company_name,
        company.company_number,
        company.company_status,
        String(score),
        risk,
        recommendation
      ]);

    } catch {}
  }

  const csv = rows
    .map(row => row.join(","))
    .join("\n");

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition":
        'attachment; filename="watchlist.csv"'
    }
  });

}
if (pathname === "/watchlist-report") {

  const numbers = (url.searchParams.get("numbers") || "")
    .split(",")
    .map(n => n.trim())
    .filter(Boolean);

  if (numbers.length === 0) {
    return Response.json(
      {
        error: "Provide at least one company number."
      },
      {
        status: 400
      }
    );
  }

  return Response.json({
    watchlist_name: "Default Watchlist",
    company_count: numbers.length,
    watchlist_url:
      "/watchlist?numbers=" + numbers.join(","),
    csv_url:
      "/watchlist-csv?numbers=" + numbers.join(","),
    generated_at: new Date().toISOString()
  });

}
if (pathname === "/watchlist") {

  const numbers = (url.searchParams.get("numbers") || "")
    .split(",")
    .map(n => n.trim())
    .filter(Boolean);

  if (numbers.length === 0) {
    return Response.json(
      {
        error: "Provide at least one company number."
      },
      {
        status: 400
      }
    );
  }

  const results = [];

  for (const number of numbers) {

    try {

      const response = await fetch(
        `https://api.company-information.service.gov.uk/company/${number}`,
        {
          headers: {
            Authorization: `Basic ${auth}`
          }
        }
      );

      if (!response.ok) {
        continue;
      }

      const company = await response.json();

      const overdueAccounts =
        company.accounts?.overdue === true;

      const overdueStatement =
        company.confirmation_statement?.overdue === true;

      let score = 100;

      if (overdueAccounts) score -= 20;
      if (overdueStatement) score -= 20;

      const risk =
        score >= 90
          ? "Low"
          : score >= 70
          ? "Medium"
          : "High";

      const recommendation =
        score >= 90
          ? "Proceed"
          : score >= 70
          ? "Review"
          : "Investigate";

      results.push({
        company_name: company.company_name,
        company_number: company.company_number,
        company_status: company.company_status,
        score,
        risk,
        recommendation
      });

    } catch {
      continue;
    }
  }

  const low = results.filter(
    c => c.risk === "Low"
  ).length;

  const medium = results.filter(
    c => c.risk === "Medium"
  ).length;

  const high = results.filter(
    c => c.risk === "High"
  ).length;

  const portfolioInsights = [];

  if (high > 0) {
    portfolioInsights.push(
      `${high} high-risk compan${high === 1 ? "y requires" : "ies require"} investigation`
    );
  }

  if (medium > 0) {
    portfolioInsights.push(
      `${medium} medium-risk compan${medium === 1 ? "y requires" : "ies require"} review`
    );
  }

  if (high === 0 && medium === 0) {
    portfolioInsights.push(
      "All screened companies are low risk"
    );
  }

  results.sort((a, b) => {

    const rank = {
      High: 3,
      Medium: 2,
      Low: 1
    };

    return rank[b.risk] - rank[a.risk];

  });

  return Response.json({
    watchlist_name: "Default Watchlist",
    total_companies: results.length,
    low_risk: low,
    medium_risk: medium,
    high_risk: high,
    portfolio_insights: portfolioInsights,
    companies: results
  });

}

if (pathname === "/bulk") {

  const numbers = (url.searchParams.get("numbers") || "")
    .split(",")
    .map(n => n.trim())
    .filter(Boolean);

  if (numbers.length === 0) {
    return Response.json(
      {
        error: "Provide at least one company number."
      },
      {
        status: 400
      }
    );
  }

  const results = [];

  for (const number of numbers) {

    try {

      const response = await fetch(
        `https://api.company-information.service.gov.uk/company/${number}`,
        {
          headers: {
            Authorization: `Basic ${auth}`
          }
        }
      );

      if (!response.ok) {
        continue;
      }

      const company = await response.json();

      const overdueAccounts =
  company.accounts?.overdue === true;

const overdueStatement =
  company.confirmation_statement?.overdue === true;

let score = 100;

if (overdueAccounts) score -= 20;
if (overdueStatement) score -= 20;

const risk =
  score >= 90
    ? "Low"
    : score >= 70
    ? "Medium"
    : "High";

const recommendation =
  score >= 90
    ? "Proceed"
    : score >= 70
    ? "Review"
    : "Investigate";

results.push({
  company_name: company.company_name,
  company_number: company.company_number,
  company_status: company.company_status,
  score,
  risk,
  recommendation
});

    } catch {
      continue;
    }
  }
const low = results.filter(
  c => c.risk === "Low"
).length;

const medium = results.filter(
  c => c.risk === "Medium"
).length;

const high = results.filter(
  c => c.risk === "High"
).length;
const portfolioInsights = [];

if (high > 0) {
  portfolioInsights.push(
    `${high} high-risk compan${high === 1 ? "y requires" : "ies require"} investigation`
  );
}

if (medium > 0) {
  portfolioInsights.push(
    `${medium} medium-risk compan${medium === 1 ? "y requires" : "ies require"} review`
  );
}

if (high === 0 && medium === 0) {
  portfolioInsights.push(
    "All screened companies are low risk"
  );
}
results.sort((a, b) => {

  const rank = {
    High: 3,
    Medium: 2,
    Low: 1
  };

  return rank[b.risk] - rank[a.risk];

});
  return Response.json({
  total_companies: results.length,
  low_risk: low,
  medium_risk: medium,
  high_risk: high,
  portfolio_insights: portfolioInsights,
  companies: results
});

}
if (pathname === "/compare") {

  const numbers = (url.searchParams.get("numbers") || "")
    .split(",")
    .map((n) => n.trim())
    .filter(Boolean);

  if (numbers.length < 2) {
    return Response.json(
      {
        error: "Provide at least two company numbers."
      },
      {
        status: 400
      }
    );
  }

const comparisons = await Promise.all(
  numbers.map(async (number) => {
    const response = await fetch(
      `https://api.company-information.service.gov.uk/company/${number}`,
      {
        headers: {
          Authorization: `Basic ${auth}`
        }
      }
    );

    if (!response.ok) {
      return null;
    }

    const company = await response.json();

    const accountsOverdue =
      company.accounts?.overdue === true;

    const statementOverdue =
      company.confirmation_statement?.overdue === true;

    let score = 100;

    if (accountsOverdue) score -= 20;
    if (statementOverdue) score -= 20;

    const ageYears =
      company.date_of_creation
        ? Math.floor(
            (Date.now() -
              new Date(company.date_of_creation).getTime())
            / (365.25 * 24 * 60 * 60 * 1000)
          )
        : null;


    return {
      company_name: company.company_name,
      company_number: company.company_number,
      company_status: company.company_status,
      company_type: company.type,
      date_of_creation: company.date_of_creation,
      company_age_years: ageYears,
      jurisdiction: company.jurisdiction,
      can_file: company.can_file,
      accounts_overdue: accountsOverdue,
      confirmation_statement_overdue: statementOverdue,
      risk:
        score >= 80
          ? "Low"
          : score >= 60
          ? "Medium"
          : "High",
      recommendation:
        score >= 80
          ? "Proceed"
          : score >= 60
          ? "Review"
          : "Investigate"
    };
  })
);

return Response.json({
  companies: comparisons.filter(Boolean)
});
}
if (!companyNumber) {

  return Response.json({
   message: "UK Company Intelligence API v1",
description:
  "AI-friendly company intelligence built on Companies House data",
    endpoints: [
      "/summary?number=00445790",
      "/filings?number=00445790",
      "/health?number=00445790",
      "/analysis?number=00445790",
      "/officers?number=00445790",
      "/alerts?number=00445790",
      "/search?q=Google",
      "/summary?number=00445790",
      "/filings?number=00445790",
      "/health?number=00445790",
      "/analysis?number=00445790",
      "/officers?number=00445790",
      "/alerts?number=00445790",
      "/report?number=00445790",
      "/compare?numbers=03977902,00445790",
      "/bulk?numbers=03977902,00445790,13508008",
      "/bulk?numbers=03977902,00445790,13508008",
"/bulk-csv?numbers=03977902,00445790,13508008",
"/watchlist?numbers=03977902,00445790,13508008",
    ]
  });

}

    

    const upstream = await fetch(
      `https://api.company-information.service.gov.uk/company/${companyNumber}`,
      {
        headers: {
          Authorization: `Basic ${auth}`
        }
      }
    );

    if (!upstream.ok) {
      return Response.json(
        {
          error:
            upstream.status === 401
              ? "Companies House rejected the API key."
              : "Company not found",
          company_number: companyNumber,
          upstream_status: upstream.status
        },
        { status: upstream.status === 401 ? 500 : upstream.status === 404 ? 404 : 502 }
      );
    }

    const company = await upstream.json();
    

    const insolvencyResponse = await fetch(
      `https://api.company-information.service.gov.uk/company/${companyNumber}/insolvency`,
      {
        headers: {
          Authorization: `Basic ${auth}`
        },
        signal: AbortSignal.timeout(15000)
      }
    );


    let insolvencyCases: any[] | null = [];

    if (insolvencyResponse.ok) {
      const insolvencyData: any = await insolvencyResponse.json().catch(() => ({}));
      insolvencyCases = Array.isArray(insolvencyData?.cases)
        ? insolvencyData.cases
        : [];
    } else if (insolvencyResponse.status !== 404) {
      insolvencyCases = null;
    }

    const overdueAccounts = company.accounts?.overdue === true;
    const overdueStatement = company.confirmation_statement?.overdue === true;

    const insolvencyChecked = insolvencyCases !== null;
    const insolvencyFound = insolvencyChecked && insolvencyCases.length > 0;

    const LIQUIDATION_STATUSES = [
      "liquidation",
      "receivership",
      "administration",
      "voluntary-arrangement",
      "insolvency-proceedings"
    ];
    const inInsolvencyProcess = LIQUIDATION_STATUSES.includes(
      company.company_status
    );

    const everLiquidated = company.has_been_liquidated === true;

    const checks = [
      {
        id: "status",
        passed: company.company_status === "active",
        detail: company.company_status === "active"
          ? "Active on the Companies House register"
          : `Register status is ${company.company_status}`
      },
      {
        id: "insolvency",
        passed: insolvencyChecked ? !insolvencyFound : null,
        detail: !insolvencyChecked
          ? "Insolvency records could not be checked"
          : insolvencyFound
          ? `${insolvencyCases.length} insolvency case(s) on record`
          : "No insolvency cases on record"
      },
      {
        id: "liquidation",
        passed: inInsolvencyProcess || everLiquidated ? false : true,
        detail: inInsolvencyProcess
          ? `Register status is ${company.company_status}`
          : everLiquidated
          ? "Companies House records a liquidation in this company's history"
          : "No liquidation in the Companies House record"
      },
      {
        id: "accounts",
        passed: !overdueAccounts,
        detail: overdueAccounts ? "Accounts are overdue" : "Accounts not overdue"
      },
      {
        id: "confirmation_statement",
        passed: !overdueStatement,
        detail: overdueStatement
          ? "Confirmation statement is overdue"
          : "Confirmation statement not overdue"
      }
    ];

    const passed = checks.filter((check) => check.passed === true).length;
    const notChecked = checks.filter((check) => check.passed === null).length;
    const checked = checks.length - notChecked;

    // A company that is not active on the register is not "filing late" or
    // "filing on time" - the question does not apply. Scoring it would let a
    // dissolved company outrank a trading one with an overdue filing, so the
    // compliance score is withheld and the register status reported instead.
    const registerActive = company.company_status === "active";

    const score = registerActive
      ? Math.round((passed / checked) * 100)
      : null;

const risk = registerActive
  ? score >= 90
    ? "Low"
    : score >= 70
    ? "Medium"
    : "High"
  : "Not assessed";

    const riskLevel = registerActive
      ? `${risk} Risk`
      : `Not assessed - register status is ${company.company_status}`;
 const recommendation =
  score === null
    ? "Not applicable"
    : score >= 90
    ? "Proceed"
    : score >= 70
    ? "Review"
    : "Investigate";
    const complianceBasis = registerActive
      ? "Based on register status and filing compliance. Not a Companies House assessment."
      : `No filing compliance score is produced for a company whose register status is ${company.company_status}. The checks below record what the register shows.`;

    const health = {
      score,
      score_available: registerActive,
      risk,
      risk_level: riskLevel,
      recommendation,
      checks_checked: checked,
      checks_total: checks.length,
      checks_not_checked: notChecked,
      basis: complianceBasis,
      checks,
      reasons: checks.map(
        (check: any) =>
          `${check.passed === null ? "Not checked" : check.passed ? "Pass" : "Fail"}: ${check.detail}`
      )
    };
const [filingsData, officersData, pscData] = await Promise.all([
  getFilings(companyNumber, auth),
  getOfficers(companyNumber, auth),
  getPsc(companyNumber, auth)
]);
const allOfficers = (Array.isArray(officersData.items) ? officersData.items : []).map(
  (officer: any) => ({
    name: officer.name,
    role: officer.officer_role,
    appointed_on: officer.appointed_on,
    resigned_on: officer.resigned_on || null
  })
);

const current_directors = allOfficers
  .filter((officer: any) => officer.role === "director" && officer.resigned_on === null)
  .slice(0, 20);

const resigned_directors = allOfficers
  .filter((officer: any) => officer.role === "director" && officer.resigned_on !== null)
  .slice(0, 20);
const strikeOffNotices = (
  Array.isArray(filingsData.items)
    ? filingsData.items
    : []
).filter(
  (item: any) =>
    item.description?.includes("strike-off") ||
    item.description?.includes("dissolved")
);
    const alerts: string[] = [];


    if (overdueAccounts) alerts.push("Accounts are overdue");
    if (overdueStatement) alerts.push("Confirmation statement is overdue");
    if (!registerActive)
      alerts.push(
        `Company is not active on the register (status: ${company.company_status})`
      );
    if (insolvencyFound)
      alerts.push(`Insolvency cases on record: ${insolvencyCases.length}`);
    if (inInsolvencyProcess)
      alerts.push(`Company status is ${company.company_status}`);
    if (everLiquidated)
      alerts.push("Liquidation recorded in the company history");
    if (!insolvencyChecked)
      alerts.push("Insolvency records could not be checked");
if (strikeOffNotices.length > 0) {
  alerts.push(
    `Strike-off or dissolution events found (${strikeOffNotices.length} filing${strikeOffNotices.length === 1 ? "" : "s"})`
  );
}
    if (alerts.length === 0) alerts.push("No current alerts");

    const ageYears = (() => {
      if (!company.date_of_creation) return null;
      const created = new Date(company.date_of_creation);
      const now = new Date();
      let years = now.getFullYear() - created.getFullYear();
      const beforeAnniversary =
        now.getMonth() < created.getMonth() ||
        (now.getMonth() === created.getMonth() &&
          now.getDate() < created.getDate());
      if (beforeAnniversary) years--;
      return years;
    })();

    const ageLine =
      ageYears === null
        ? "Company age is not available."
        : `Company has been operating for ${ageYears} years.`;
     const previousNamesSummary =
  company.previous_company_names?.length
    ? `Previous company names include ${company.previous_company_names
        .map((p: any) => p.name)
        .join(", ")}. `
    : "";
    const analysisSummary =
      `${company.company_name} has register status ${company.company_status}. ` +
      (registerActive
        ? `Filing compliance score is ${score} out of 100 ` +
          `(${passed} of ${checked} checks passed` +
          `${notChecked ? `, ${notChecked} not checked` : ""}). `
        : `No filing compliance score is produced, because the company is not active on the register. `) +
   checks.map((check: any) => `${check.detail}.`).join(" ") +
" " +
previousNamesSummary +
ageLine;
const previousNameCount = company.previous_company_names?.length ?? 0;

const snapshot = registerActive
  ? `${company.company_name} is a ${company.type} with a ` +
    `${risk.toLowerCase()} filing compliance profile (score ${score} of 100). ` +
    (previousNameCount
      ? `The company has operated under ${previousNameCount} previous name${previousNameCount === 1 ? "" : "s"}. `
      : "") +
    ageLine
  : `${company.company_name} is a ${company.type} whose register status is ` +
    `${company.company_status}, so no filing compliance score is produced. ` +
    (previousNameCount
      ? `The company has operated under ${previousNameCount} previous name${previousNameCount === 1 ? "" : "s"}. `
      : "") +
    ageLine;
if (pathname === "/summary") {

  return Response.json({
    company_name: company.company_name,
    company_number: company.company_number,
    company_status: company.company_status,
    date_of_creation: company.date_of_creation,
    jurisdiction: company.jurisdiction,
    sic_codes: company.sic_codes ?? null,
    previous_company_names: company.previous_company_names ?? []
  });

}


if (pathname === "/filings") {
  const simplifiedFilings = (
    Array.isArray(filingsData.items)
      ? filingsData.items
      : []
  )
    .slice(0, 20)
    .map((item: any) => ({
      date: item.date,
      category: item.category,
      description: item.description
    }));

  return Response.json(simplifiedFilings);

}

 
 
if (pathname === "/health") {

  return Response.json({
    company: company.company_name,
    company_status: company.company_status,
    ...health
  });

}
if (pathname === "/analysis") {

  return Response.json({
    company: company.company_name,
    company_status: company.company_status,
    ...health,
    summary: analysisSummary
  });

}
const SIC_MAP: Record<string, string> = {
  "47110": "Retail sale in non-specialised stores",
  "62020": "Information technology consultancy activities",
  "62012": "Business and domestic software development",
  "70100": "Activities of head offices",
  "82990": "Other business support services",
  "64209": "Activities of other holding companies"
};
if (pathname === "/company-page") {
  const bannerStyle =
  risk === "Low"
    ? "background:#f0fdf4;border:1px solid #86efac;"
    : risk === "Medium"
    ? "background:#fffbeb;border:1px solid #fcd34d;"
    : risk === "High"
    ? "background:#fef2f2;border:1px solid #fca5a5;"
    : "background:#f8fafc;border:1px solid #cbd5e1;";
  return new Response(
    `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${company.company_name} | UK Company Intelligence</title>
<meta
  name="description"
  content="${company.company_name} company profile, directors, filing history, risk assessment and company intelligence."
>

<style>
body{
  font-family:Arial,sans-serif;
  max-width:1000px;
  margin:40px auto;
  padding:20px;
  background:#f5f7fa;
  color:#172338;
}

.card{
  background:white;
  padding:24px;
  border-radius:12px;
  margin-bottom:20px;
  box-shadow:0 1px 4px rgba(0,0,0,.08);
}

.good{
  color:#0f7b0f;
  font-weight:bold;
}

ul{
  margin:0;
  padding-left:20px;
}
</style>
</head>

<body>

<p>
<a href="/">← Search another company</a>
</p>

<div class="card">
<h1>${company.company_name}</h1>

<div style="
${bannerStyle}
padding:16px;
border-radius:8px;
margin-bottom:20px;
">
<h2 style="margin-top:0;">
${risk === "Low" ? "🟢" :
  risk === "Medium" ? "🟠" :
  risk === "High" ? "🔴" : "⚪"}
${risk} Risk
</h2>

<p>
Decision: ${recommendation}
<p>
<a href="/report?number=${company.company_number}">
View Full JSON Report
</a>
</p>
</p>


</div>



<ul>
<li>Company Number: ${company.company_number}</li>
<li>Status: ${company.company_status}</li>
<li>Incorporated: ${company.date_of_creation}</li>
<li>Jurisdiction: ${company.jurisdiction}</li>
<li>Age: ${ageYears ?? "Unknown"} years</li>
<li>Previous Names: ${company.previous_company_names?.length ?? 0}</li>
</ul>
</div>

<div class="card" style="
background:#f0fdf4;
border:1px solid #86efac;
">

<h2>Strengths</h2>

<ul>
${
  score === 100
    ? "<li>All filing compliance checks passed</li>"
    : ""
}
${
  registerActive
    ? "<li>Active on the Companies House register</li>"
    : ""
}
${
  !overdueAccounts
    ? "<li>Accounts filings are up to date</li>"
    : ""
}
${
  !overdueStatement
    ? "<li>Confirmation statements are up to date</li>"
    : ""
}
${
  ageYears !== null && ageYears >= 10
    ? `<li>${ageYears} years of operating history</li>`
    : ""
}
</ul>

</div>
</ul>
</div>

<div class="card" style="
background:#fef2f2;
border:1px solid #fca5a5;
">
<h2>Red Flags</h2>

<ul>
${
  overdueAccounts
    ? "<li>Accounts are overdue</li>"
    : ""
}
${
  overdueStatement
    ? "<li>Confirmation statement is overdue</li>"
    : ""
}
${
  everLiquidated
    ? "<li>Historic liquidation recorded</li>"
    : ""
}
${
  current_directors.length > 0 &&
  resigned_directors.length / current_directors.length > 3
    ? "<li>High director turnover</li>"
    : ""
}
${
  !overdueAccounts &&
  !overdueStatement &&
  !everLiquidated &&
  !(
    current_directors.length > 0 &&
    (resigned_directors.length / current_directors.length) > 3
  )
    ? "<li>No significant red flags identified</li>"
    : ""
}
</ul>
</div>
<div class="card">
<h2>Current Directors</h2>

<ul>
${
  current_directors
    .map(
      director =>
        `<li>${director.name} (appointed ${director.appointed_on ?? "Unknown"})</li>`
    )
    .join("")
}
</ul>

</div>
<div class="card">
<h2>Company Timeline</h2>

<ul>

<li>
${company.date_of_creation}
 - Company incorporated
</li>

${
  current_directors
    .map(
      (director: any) =>
        `<li>${director.appointed_on ?? ""} - ${director.name} appointed director</li>`
    )
    .join("")
}

</ul>

</div>
<div class="card">
<h2>Recent Filing Events</h2>

<ul>
${
  (Array.isArray(filingsData.items) ? filingsData.items : [])
    .slice(0, 5)
    .map((f: any) => {

      const event =
        f.description === "accounts-with-accounts-type-full"
          ? "Annual accounts filed"
          : f.description === "accounts-with-accounts-type-group"
          ? "Annual accounts filed"
          : f.description === "confirmation-statement-with-no-updates"
          ? "Confirmation statement filed"
          : f.description === "confirmation-statement-with-updates"
          ? "Confirmation statement filed"
          : f.description === "appoint-person-director-company-with-name-date"
          ? "Director appointed"
          : f.description === "termination-director-company-with-name-termination-date"
          ? "Director resigned"
          : f.description === "appoint-corporate-secretary-company-with-name-date"
          ? "Company secretary appointed"
          : f.description === "termination-secretary-company-with-name-termination-date"
          ? "Company secretary resigned"
          : f.description === "change-sail-address-company-with-old-address-new-address"
          ? "SAIL address changed"
          : f.description === "change-registered-office-address-company-with-date-old-address-new-address"
          ? "Registered office changed"
          : f.description;

      return `<li>${f.date ?? ""} - ${event}</li>`;

    })
    .join("")
}
</ul>
</div>

</body>
</html>
`,
    {
      headers: {
        "Content-Type": "text/html;charset=UTF-8"
      }
    }
  );

}
if (pathname === "/report") {

const summary = {
  company_name: company.company_name,
  company_number: company.company_number,
  company_status: company.company_status,
  company_type: company.type,
  can_file: company.can_file,
  next_accounts_due: company.accounts?.next_due,
  days_until_accounts_due: company.accounts?.next_due
    ? Math.ceil(
        (new Date(company.accounts.next_due).getTime() - Date.now()) /
          (1000 * 60 * 60 * 24)
      )
    : null,
  days_until_confirmation_statement_due: company.confirmation_statement?.next_due
    ? Math.ceil(
        (new Date(company.confirmation_statement.next_due).getTime() - Date.now()) /
          (1000 * 60 * 60 * 24)
      )
    : null,
  accounts_filing_urgency: company.accounts?.next_due
    ? (() => {
        const d = Math.ceil(
          (new Date(company.accounts.next_due).getTime() - Date.now()) /
            (1000 * 60 * 60 * 24)
        );
        return d < 30 ? "High" : d < 90 ? "Medium" : "Low";
      })()
    : null,
  confirmation_statement_urgency: company.confirmation_statement?.next_due
    ? (() => {
        const d = Math.ceil(
          (new Date(company.confirmation_statement.next_due).getTime() - Date.now()) /
            (1000 * 60 * 60 * 24)
        );
        return d < 30 ? "High" : d < 90 ? "Medium" : "Low";
      })()
    : null,
  next_confirmation_statement_due: company.confirmation_statement?.next_due,
  date_of_creation: company.date_of_creation,
  company_age_years: ageYears,
  jurisdiction: company.jurisdiction,
  registered_office: company.registered_office_address
    ? [
        company.registered_office_address.address_line_1,
        company.registered_office_address.address_line_2,
        company.registered_office_address.locality,
        company.registered_office_address.postal_code
      ]
        .filter(Boolean)
        .join(", ")
    : null,
   sic_codes: company.sic_codes,
  previous_company_names: company.previous_company_names ?? [],
monitoring_signals: {
  company_status: company.company_status,
  accounts_overdue: overdueAccounts,
  confirmation_statement_overdue: overdueStatement,
  insolvency_cases: insolvencyCases?.length ?? 0,
  has_been_liquidated: everLiquidated,
  current_director_count: current_directors.length,
  resigned_director_count: resigned_directors.length
},
primary_business:
  company.sic_codes?.length
    ? SIC_MAP[company.sic_codes[0]] ??
      "Business classification unavailable"
    : "Business classification unavailable"
};

const seenEvents = new Set<string>();

const recent_filings = (Array.isArray(filingsData.items) ? filingsData.items : [])
  .map((item: any) => {
    const event =
      item.description === "appoint-person-director-company-with-name-date"
        ? "Director appointed"
        : item.description === "accounts-with-accounts-type-group"
        ? "Annual accounts filed"
        : item.description === "accounts-with-accounts-type-full"
        ? "Annual accounts filed"
        : item.description === "confirmation-statement-with-no-updates"
        ? "Confirmation statement filed"
        : item.description === "capital-cancellation-shares"
        ? "Share cancellation"
        : item.description === "capital-return-purchase-own-shares"
        ? "Share buyback"
        : item.description === "change-sail-address-company-with-old-address-new-address"
        ? "SAIL address changed"
        : item.description === "termination-secretary-company-with-name-termination-date"
        ? "Company secretary resigned"
        : item.description === "appoint-corporate-secretary-company-with-name-date"
        ? "Company secretary appointed"
        : item.description === "resolution"
        ? "Company resolution filed"
        : item.description;

    return { date: item.date, event };
  })
  .filter((item: any) => {
    if (seenEvents.has(item.event)) return false;
    seenEvents.add(item.event);
    return true;
  })
  .slice(0, 5);



const key_people = current_directors.slice(0, 5);
const verdict = {
  traffic_light:
    score === null
      ? "Grey"
      : score >= 80
      ? "Green"
      : score >= 60
      ? "Amber"
      : "Red",

  headline:
    score === null
      ? "Not assessed"
      : score >= 80
      ? "Low filing risk"
      : score >= 60
      ? "Moderate filing risk"
      : "High filing risk",

  reason:
    score === null
      ? `Register status is ${company.company_status}`
      : alerts.length === 1 &&
        alerts[0] === "No current alerts"
      ? "No adverse filing indicators were identified."
      : alerts[0]
};
const director_turnover = {
  current: current_directors.length,
  resigned: resigned_directors.length,
  turnover_ratio:
    current_directors.length > 0
      ? Number(
          (
            resigned_directors.length /
            current_directors.length
          ).toFixed(2)
        )
      : null
};
const insights: string[] = [];
const company_story = [
  `${company.company_name} was incorporated on ${company.date_of_creation}.`,
  previousNameCount > 0
    ? `The company has operated under ${previousNameCount} previous name${previousNameCount === 1 ? "" : "s"}.`
    : null,
  ageYears !== null
    ? `The company has been operating for ${ageYears} years.`
    : null,
  current_directors.length > 0
    ? `${current_directors.length} current director${current_directors.length === 1 ? "" : "s"} are recorded.`
    : null,
  company.previous_company_names?.length
    ? `The most recent previous name was ${company.previous_company_names[0].name}.`
    : null
].filter(Boolean);
if (registerActive) {
  insights.push("Company is active on the Companies House register.");
}

if (score !== null && score >= 80) {
  insights.push("Company shows strong filing compliance.");
}

if (alerts.length === 1 && alerts[0] === "No current alerts") {
  insights.push("No warning indicators detected.");
}

if (ageYears !== null && ageYears >= 10) {
  insights.push(
    `Company has traded for ${ageYears} years.`
  );
}

if (previousNameCount > 0) {
  insights.push(
    `Company has changed its name ${previousNameCount} time${previousNameCount === 1 ? "" : "s"}.`
  );
}

if (score === 100) {
  insights.push(
    "All filing compliance checks passed with no adverse findings."
  );
}

if (strikeOffNotices.length > 0) {
  insights.push(
    `${strikeOffNotices.length} strike-off or dissolution filing event(s) detected.`
  );
}

if (everLiquidated) {
  insights.push(
    "A historic liquidation event exists on the Companies House record."
  );
}
if (ageYears && ageYears >= 20) {
  insights.push(
    `Established company with ${ageYears} years of trading history.`
  );
}


if (current_directors.length <= 3) {
  insights.push(
    "Director structure appears relatively stable."
  );
}
if (
  director_turnover.turnover_ratio !== null &&
  director_turnover.turnover_ratio > 3
) {
  insights.push(
    "High historic director turnover detected."
  );
}
if (current_directors.length >= 8) {
  insights.push(
    "Large board of directors identified."
  );
}

if (!registerActive) {
  insights.push(
    `Company status is ${company.company_status}.`
  );
}
const pscs = (
  Array.isArray(pscData.items)
    ? pscData.items
    : []
).map((psc: any) => ({
  name: psc.name,
  kind: psc.kind,
  notified_on: psc.notified_on ?? null,
  ceased_on: psc.ceased_on ?? null
}));
return Response.json({
  generated_at: new Date().toISOString(),

  snapshot,
  verdict,
  company_story,
  director_turnover,
  insights,
  summary,
  health,
  analysis: {
    summary: analysisSummary
  },
  alerts,
  recent_filings,
  key_people,
  current_directors,
  resigned_directors,
  pscs,

});
}
if (pathname === "/officers") {

  const officersData: any = await getOfficers(
    companyNumber,
    auth
  );

  const officers = officersData.items?.slice(0, 20).map((officer: any) => ({
    name: officer.name,
    role: officer.officer_role,
    appointed_on: officer.appointed_on
  }));

  return Response.json({
    total: officersData.total_results,
    officers
  });

}
if (pathname === "/directors") {

  return Response.json({
    current_directors,
    resigned_directors
  });

}
if (pathname === "/psc") {

  const pscs = (
    Array.isArray(pscData.items)
      ? pscData.items
      : []
  ).map((psc: any) => ({
    name: psc.name,
    kind: psc.kind,
    notified_on: psc.notified_on ?? null,
    ceased_on: psc.ceased_on ?? null
  }));

  return Response.json({
    total: pscs.length,
    pscs
  });

}
if (pathname === "/timeline") {

  const timeline: any[] = [];

  if (company.date_of_creation) {
    timeline.push({
      date: company.date_of_creation,
      event: "Company incorporated"
    });
  }

const pscs = (
  Array.isArray(pscData.items)
    ? pscData.items
    : []
);

  for (const psc of pscs) {
    if (psc.notified_on) {
      timeline.push({
        date: psc.notified_on,
        event: `${psc.name} became a person with significant control`
      });
    }
  }

  for (const director of current_directors) {
    if (director.appointed_on) {
      timeline.push({
        date: director.appointed_on,
        event: `${director.name} appointed director`
      });
    }
  }

for (const filing of (Array.isArray(filingsData.items) ? filingsData.items : []).slice(0, 25)) {

  const event =
    filing.description === "accounts-with-accounts-type-full"
      ? "Annual accounts filed"
      : filing.description === "accounts-with-accounts-type-group"
      ? "Annual accounts filed"
      : filing.description === "confirmation-statement-with-no-updates"
      ? "Confirmation statement filed"
      : filing.description === "confirmation-statement-with-updates"
      ? "Confirmation statement filed"
      : filing.description === "appoint-person-director-company-with-name-date"
      ? "Director appointed"
      : filing.description === "termination-director-company-with-name-termination-date"
      ? "Director resigned"
      : filing.description === "change-registered-office-address-company-with-date-old-address-new-address"
      ? "Registered office changed"
      : filing.description === "change-sail-address-company-with-old-address-new-address"
      ? "SAIL address changed"
      : filing.description === "appoint-corporate-secretary-company-with-name-date"
      ? "Company secretary appointed"
      : filing.description === "termination-secretary-company-with-name-termination-date"
      ? "Company secretary resigned"
      : filing.description;

  if (filing.date) {
    timeline.push({
      date: filing.date,
      event
    });
  }
}
timeline.sort((a, b) =>
  new Date(b.date).getTime() -
  new Date(a.date).getTime()
);
  

  return Response.json({
    company_name: company.company_name,
    company_number: company.company_number,
    timeline
  });

}
if (pathname === "/redflags") {

  const redflags: string[] = [];

  if (overdueAccounts) {
    redflags.push("Accounts are overdue");
  }

  if (overdueStatement) {
    redflags.push("Confirmation statement is overdue");
  }

  if (insolvencyFound) {
    redflags.push(
      `${insolvencyCases.length} insolvency case(s) found`
    );
  }

  if (everLiquidated) {
    redflags.push(
      "Historic liquidation recorded"
    );
  }

  if (!registerActive) {
    redflags.push(
      `Company status is ${company.company_status}`
    );
  }

const turnoverRatio =
  current_directors.length > 0
    ? resigned_directors.length /
      current_directors.length
    : null;

if (
  turnoverRatio !== null &&
  turnoverRatio > 3
) {
  redflags.push(
    "High director turnover"
  );
}

  return Response.json({
    company_name: company.company_name,
    company_number: company.company_number,
    redflags:
      redflags.length > 0
        ? redflags
        : ["No red flags identified"]
  });

}
if (pathname === "/strengths") {

  const strengths: string[] = [];

  if (score === 100) {
    strengths.push(
      "All filing compliance checks passed"
    );
  }

  if (registerActive) {
    strengths.push(
      "Active on the Companies House register"
    );
  }

  if (!overdueAccounts) {
    strengths.push(
      "Accounts filings are up to date"
    );
  }

  if (!overdueStatement) {
    strengths.push(
      "Confirmation statements are up to date"
    );
  }

  if (!everLiquidated) {
    strengths.push(
      "No liquidation history recorded"
    );
  }

  if (
    ageYears !== null &&
    ageYears >= 10
  ) {
    strengths.push(
      `${ageYears} years of operating history`
    );
  }

  return Response.json({
    company_name: company.company_name,
    company_number: company.company_number,
    strengths:
      strengths.length > 0
        ? strengths
        : ["No notable strengths identified"]
  });

}
if (pathname === "/decision") {

  const strengths: string[] = [];
  const redflags: string[] = [];

  if (score === 100) {
    strengths.push(
      "All filing compliance checks passed"
    );
  }

  if (registerActive) {
    strengths.push(
      "Active on the Companies House register"
    );
  }

  if (!overdueAccounts) {
    strengths.push(
      "Accounts filings are up to date"
    );
  }

  if (!overdueStatement) {
    strengths.push(
      "Confirmation statements are up to date"
    );
  }

  if (ageYears !== null && ageYears >= 10) {
    strengths.push(
      `${ageYears} years of operating history`
    );
  }

  const turnoverRatio =
    current_directors.length > 0
      ? resigned_directors.length /
        current_directors.length
      : null;

  if (overdueAccounts) {
    redflags.push(
      "Accounts are overdue"
    );
  }

  if (overdueStatement) {
    redflags.push(
      "Confirmation statement is overdue"
    );
  }

  if (everLiquidated) {
    redflags.push(
      "Historic liquidation recorded"
    );
  }

  if (
    turnoverRatio !== null &&
    turnoverRatio > 3
  ) {
    redflags.push(
      "High director turnover"
    );
  }

  return Response.json({
    company_name: company.company_name,
    company_number: company.company_number,
    decision: recommendation,
    confidence:
      score === null
        ? "Low"
        : score >= 80
        ? "High"
        : score >= 60
        ? "Medium"
        : "Low",
    strengths,
    redflags
  });

}
if (pathname === "/alerts") {

  return Response.json({
    company: company.company_name,
    company_status: company.company_status,
    alerts
  });

}
return Response.json({
  message: "UK Company Intelligence API",
  endpoints: [
    "/search?q=Google",
    "/summary?number=00445790",
    "/filings?number=00445790",
    "/health?number=00445790",
    "/analysis?number=00445790",
    "/officers?number=00445790",
    "/alerts?number=00445790",
    "/report?number=00445790",
    "/compare?numbers=03977902,00445790",
    "/directors?number=00445790",
    "/psc?number=00445790",
    "/timeline?number=00445790",
    "/redflags?number=00445790",
    "/strengths?number=00445790",
    "/decision?number=00445790",
  ]
});

}}