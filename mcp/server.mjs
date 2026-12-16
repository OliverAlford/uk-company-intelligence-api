#!/usr/bin/env node
/**
 * Minimal MCP stdio server for UK Company Intelligence (T045).
 * Tools: uk_company_search, uk_company_risk, uk_company_changes. No secrets; no payment tools.
 */
import { createInterface } from "node:readline";

const BASE = (process.env.UKCI_BASE_URL || "https://api.ukcompanyintelligence.com").replace(/\/$/, "");

const TOOLS = [
  {
    name: "uk_company_search",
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
  const res = await fetch(`${BASE}${path}`, { headers: { Accept: "application/json" } });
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
        serverInfo: { name: "uk-company-intelligence", version: "0.2.0" },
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
  Promise.resolve(handle(msg)).catch((e) => {
    if (msg && msg.id != null) fail(msg.id, -32603, e.message || String(e));
  });
});

process.stdin.on("end", () => process.exit(0));
