#!/usr/bin/env node
/**
 * MCP stdio server for UK Company Intelligence.
 * Tools: uk_company_search, uk_company_risk, uk_company_changes, uk_company_risk_bulk.
 * No API key, no secrets, no payment tools. Proxies the public HTTPS API.
 */
import { readFileSync } from "node:fs";
import { createInterface } from "node:readline";

const PKG = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));
const VERSION = PKG.version;
const BASE = (process.env.UKCI_BASE_URL || "https://api.ukcompanyintelligence.com").replace(/\/$/, "");
const REQUEST_TIMEOUT_MS = 25_000;
const BULK_MAX = 10;
const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true };

if (process.argv.includes("--version") || process.argv.includes("-v")) {
  console.log(VERSION);
  process.exit(0);
}
if (process.argv.includes("--help") || process.argv.includes("-h")) {
  console.log(`${PKG.name} ${VERSION}
MCP stdio server for UK company counterparty risk (Companies House register data).

Usage:  npx -y ${PKG.name}
Env:    UKCI_BASE_URL  API base (default https://api.ukcompanyintelligence.com)
Tools:  uk_company_search, uk_company_risk, uk_company_changes, uk_company_risk_bulk
Docs:   ${PKG.homepage}`);
  process.exit(0);
}

const TOOLS = [
  {
    name: "uk_company_search",
    title: "Search UK companies by name",
    annotations: READ_ONLY,
    description:
      "Resolve a UK company name (or partial name) to Companies House numbers via GET /search. Use before uk_company_risk when you only have a name. Returns company_name, company_number, company_status, address.",
    inputSchema: {
      type: "object",
      properties: {
        q: {
          type: "string",
          description: "Company name or search term (2–160 characters), e.g. Tesco or ACME LTD.",
        },
      },
      required: ["q"],
    },
  },
  {
    name: "uk_company_risk",
    title: "UK company risk verdict",
    annotations: READ_ONLY,
    description:
      "UK company counterparty risk verdict. Returns concern, action, flags, coverage, and snapshot for next poll. Optional prior_concern → concern_delta (direction + why). Optional include_changes attaches material_changes from the same load. Not a credit score. Prefer uk_company_search first when you only have a name.",
    inputSchema: {
      type: "object",
      properties: {
        number: {
          type: "string",
          description: "Companies House company number (8 chars, e.g. 00445790 or SC123456).",
        },
        prior_concern: {
          type: "string",
          enum: ["low", "elevated", "high", "severe", "not_trading", "not_assessed"],
          description: "Optional previous concern for concern_delta. Not stored server-side.",
        },
        include_changes: {
          type: "boolean",
          description: "When true, attach material_changes (cap 10) + changes_summary from the same CH load.",
        },
        since: {
          type: "string",
          description: "ISO date for include_changes window (default last 90 days).",
        },
      },
      required: ["number"],
    },
  },
  {
    name: "uk_company_changes",
    title: "UK company material changes",
    annotations: READ_ONLY,
    description:
      "Material UK company register/filing changes since a date (poll; no webhooks). Each change has category, severity, why_material, recommended_follow_up, and evidence. Defaults to last 90 days if since omitted.",
    inputSchema: {
      type: "object",
      properties: {
        number: { type: "string", description: "Companies House company number." },
        since: {
          type: "string",
          description: "ISO date YYYY-MM-DD. Optional; max lookback 730 days.",
        },
      },
      required: ["number"],
    },
  },
  {
    name: "uk_company_risk_bulk",
    title: "UK company risk verdicts for a shortlist",
    annotations: READ_ONLY,
    description:
      "Full-evidence risk verdicts for up to 10 UK companies in one call (supplier or customer shortlist). Each row has the same concern, action, flags and coverage as uk_company_risk. More than 10 numbers is rejected. Use uk_company_search first to resolve names to numbers.",
    inputSchema: {
      type: "object",
      properties: {
        numbers: {
          type: "array",
          items: { type: "string" },
          minItems: 1,
          maxItems: BULK_MAX,
          description: "Companies House company numbers (1-10), e.g. [\"00445790\", \"SC123456\"].",
        },
      },
      required: ["numbers"],
    },
  },
];

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

function ok(id, result) {
  send({ jsonrpc: "2.0", id, result });
}

function fail(id, code, message) {
  send({ jsonrpc: "2.0", id, error: { code, message } });
}

async function fetchJson(path) {
  const res = await fetch(`${BASE}${path}`, {
    headers: {
      Accept: "application/json",
      "User-Agent": `${PKG.name}/${VERSION}`,
      "X-UKCI-Client": `mcp/${VERSION}`,
    },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  const text = await res.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    body = { raw: text };
  }
  if (!res.ok) {
    const err = new Error((body && body.error) || `HTTP ${res.status}`);
    err.status = res.status;
    err.body = body;
    throw err;
  }
  return body;
}

async function callTool(name, args = {}) {
  if (name === "uk_company_search") {
    const q = String(args.q || "").trim();
    if (q.length < 2 || q.length > 160) throw new Error("q must be 2–160 characters");
    return fetchJson(`/search?q=${encodeURIComponent(q)}`);
  }
  if (name === "uk_company_risk_bulk") {
    const list = Array.isArray(args.numbers) ? args.numbers : [];
    const numbers = [...new Set(list.map((n) => String(n).trim().toUpperCase()).filter(Boolean))];
    if (numbers.length === 0) throw new Error("numbers must contain at least one company number");
    if (numbers.length > BULK_MAX) throw new Error(`At most ${BULK_MAX} unique company numbers per bulk call`);
    return fetchJson(`/v1/company/risk/bulk?numbers=${encodeURIComponent(numbers.join(","))}`);
  }
  const number = String(args.number || "").trim().toUpperCase();
  if (!number) throw new Error("number is required");
  if (name === "uk_company_risk") {
    const q = new URLSearchParams({ number });
    if (args.prior_concern) q.set("prior_concern", String(args.prior_concern));
    if (args.include_changes === true || args.include_changes === "1" || args.include_changes === "true") {
      q.set("include_changes", "1");
    }
    if (args.since) q.set("since", String(args.since));
    return fetchJson(`/v1/company/risk?${q}`);
  }
  if (name === "uk_company_changes") {
    const q = new URLSearchParams({ number });
    if (args.since) q.set("since", String(args.since));
    return fetchJson(`/v1/company/changes?${q}`);
  }
  throw new Error(`Unknown tool: ${name}`);
}

async function handle(msg) {
  if (!msg || msg.jsonrpc !== "2.0") return;
  const { id, method, params } = msg;
  if (id === undefined || id === null) return; // notification

  try {
    if (method === "initialize") {
      return ok(id, {
        protocolVersion: params?.protocolVersion || "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: "uk-company-intelligence", title: "UK Company Intelligence", version: VERSION },
      });
    }
    if (method === "ping") return ok(id, {});
    if (method === "tools/list") return ok(id, { tools: TOOLS });
    if (method === "tools/call") {
      const name = params?.name;
      const args = params?.arguments || {};
      const data = await callTool(name, args);
      return ok(id, {
        content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
        structuredContent: data,
      });
    }
    return fail(id, -32601, `Method not found: ${method}`);
  } catch (e) {
    if (method === "tools/call") {
      return ok(id, {
        isError: true,
        content: [
          {
            type: "text",
            text: JSON.stringify(
              { error: e.message, status: e.status || null, body: e.body || null, base: BASE },
              null,
              2
            ),
          },
        ],
      });
    }
    return fail(id, -32000, e.message || String(e));
  }
}

const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch {
    return;
  }
  pending += 1;
  Promise.resolve(handle(msg))
    .catch((e) => {
      if (msg && msg.id != null) fail(msg.id, -32603, e.message || String(e));
    })
    .finally(() => {
      pending -= 1;
      if (closed && pending === 0) process.exit(0);
    });
});

let pending = 0;
let closed = false;
process.stdin.on("end", () => {
  closed = true;
  if (pending === 0) process.exit(0);
});
