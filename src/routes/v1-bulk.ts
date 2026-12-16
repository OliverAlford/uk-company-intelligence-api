// POST/GET /v1/company/risk/bulk — full evidence risk verdicts for a shortlist.
// Cap 10 unique numbers (Worker CH subrequest budget ≈ 45; full risk is 2–4 calls each).
// Names resolve via /search (best single hit); ambiguous names are returned, not guessed.

import type { CompaniesHouse } from "../lib/companies-house";
import { CONCERN_RANK } from "../lib/concern";
import { csvCell, errorJson, json } from "../lib/http";
import { failureResponse, HttpError, mapLimit } from "../lib/load";
import { normaliseCompanyNumber, parseNumberList } from "../lib/numbers";
import { loadRiskVerdict, RISK_DISCLAIMER, type RiskVerdictPayload } from "../lib/risk-verdict";
import { parseXlsxColumnA } from "../lib/xlsx-read";
import { buildXlsx } from "../lib/xlsx-zip";

/** Full-evidence bulk limit (legacy /bulk stays at 20 with lighter loaders). */
export const V1_BULK_LIMIT = 10;
export const V1_BULK_NAME_LIMIT = 5;
const CONCURRENCY = 2;

export type BulkFormat = "json" | "csv" | "xlsx";

export interface BulkInput {
  numbers: string[];
  names: string[];
  format: BulkFormat;
}

interface ResolvedName {
  query: string;
  company_number: string | null;
  status: "resolved" | "ambiguous" | "not_found" | "error";
  candidates?: { company_number: string; company_name: string; company_status: string }[];
  error?: string;
}

interface BulkRow {
  input: string;
  input_kind: "number" | "name";
  company_number: string | null;
  result: RiskVerdictPayload | null;
  error: { code: string; message: string } | null;
}

function splitList(raw: string | null | undefined): string[] {
  if (!raw) return [];
  return String(raw)
    .split(/[\n,;]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Parse pasted/CSV text into company numbers and leftover name queries. */
export function extractNumbersAndNames(text: string): { numbers: string[]; names: string[] } {
  const lines = text
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const numbers: string[] = [];
  const names: string[] = [];
  const seenN = new Set<string>();
  const seenName = new Set<string>();

  // Header-aware: prefer a company_number / number column when present.
  let numberCol = -1;
  let nameCol = -1;
  if (lines[0] && /company|number|name/i.test(lines[0])) {
    const headers = splitCsvLine(lines[0]).map((h) => h.toLowerCase());
    numberCol = headers.findIndex((h) => /^(company_?number|number|co_?no|crn)$/.test(h));
    nameCol = headers.findIndex((h) => /^(company_?name|name|title)$/.test(h));
    lines.shift();
  }

  for (const line of lines) {
    const cols = splitCsvLine(line);
    if (numberCol >= 0 && cols[numberCol]) {
      const n = normaliseCompanyNumber(cols[numberCol]);
      if (n && !seenN.has(n)) {
        seenN.add(n);
        numbers.push(n);
      } else if (!n && nameCol >= 0 && cols[nameCol]) {
        const q = cols[nameCol].trim();
        if (q.length >= 2 && !seenName.has(q.toLowerCase())) {
          seenName.add(q.toLowerCase());
          names.push(q);
        }
      }
      continue;
    }
    // Cell-scan: first token that looks like a company number wins; else treat as name.
    let found = false;
    for (const cell of cols) {
      const n = normaliseCompanyNumber(cell);
      if (n) {
        if (!seenN.has(n)) {
          seenN.add(n);
          numbers.push(n);
        }
        found = true;
        break;
      }
    }
    if (!found) {
      const q = (cols[nameCol >= 0 ? nameCol : 0] || line).trim();
      if (q.length >= 2 && !seenName.has(q.toLowerCase())) {
        seenName.add(q.toLowerCase());
        names.push(q);
      }
    }
  }
  return { numbers, names };
}

function splitCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = "";
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQ) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') inQ = false;
      else cur += ch;
    } else if (ch === '"') inQ = true;
    else if (ch === ",") {
      out.push(cur.trim());
      cur = "";
    } else cur += ch;
  }
  out.push(cur.trim());
  return out;
}

export function parseBulkQuery(url: URL): BulkInput {
  const list = parseNumberList(url.searchParams.get("numbers"));
  const names = splitList(url.searchParams.get("names"));
  const format = parseFormat(url.searchParams.get("format"));
  return { numbers: list.valid, names, format };
}

function parseFormat(raw: string | null): BulkFormat {
  const f = (raw || "json").toLowerCase();
  if (f === "csv" || f === "xlsx" || f === "json") return f;
  return "json";
}

export async function parseBulkRequest(request: Request, url: URL): Promise<BulkInput | { error: Response }> {
  const method = request.method.toUpperCase();
  if (method === "GET") return parseBulkQuery(url);

  const ct = (request.headers.get("Content-Type") || "").toLowerCase();
  try {
    if (ct.includes("application/json")) {
      const body = (await request.json()) as {
        numbers?: unknown;
        names?: unknown;
        format?: unknown;
        csv?: unknown;
      };
      const numbers: string[] = [];
      const names: string[] = [];
      if (typeof body.csv === "string" && body.csv.trim()) {
        const extracted = extractNumbersAndNames(body.csv);
        numbers.push(...extracted.numbers);
        names.push(...extracted.names);
      }
      if (Array.isArray(body.numbers)) {
        for (const x of body.numbers) {
          const n = normaliseCompanyNumber(String(x));
          if (n) numbers.push(n);
        }
      } else if (typeof body.numbers === "string") {
        numbers.push(...parseNumberList(body.numbers).valid);
      }
      if (Array.isArray(body.names)) {
        for (const x of body.names) {
          const q = String(x).trim();
          if (q.length >= 2) names.push(q);
        }
      } else if (typeof body.names === "string") {
        names.push(...splitList(body.names));
      }
      return {
        numbers: dedupe(numbers),
        names: dedupeNames(names),
        format: parseFormat(typeof body.format === "string" ? body.format : url.searchParams.get("format")),
      };
    }

    if (ct.includes("text/csv") || ct.includes("text/plain")) {
      const text = await request.text();
      const extracted = extractNumbersAndNames(text);
      return { ...extracted, format: parseFormat(url.searchParams.get("format")) };
    }

    if (ct.includes("multipart/form-data")) {
      const form = await request.formData();
      const file = form.get("file") ?? form.get("csv") ?? form.get("upload");
      let text = "";
      if (typeof file === "string") text = file;
      else if (file && typeof (file as Blob).arrayBuffer === "function") {
        const name = ((file as File).name || "").toLowerCase();
        if (name.endsWith(".xlsx")) {
          try {
            const values = await parseXlsxColumnA(await (file as Blob).arrayBuffer());
            text = values.join("\n");
          } catch (e) {
            return {
              error: errorJson(
                400,
                "xlsx_parse_failed",
                e instanceof Error ? e.message : "Could not read Excel column A. Save as CSV (UTF-8) or paste numbers.",
                { accepted: ["text/csv", "application/json", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"] }
              ),
            };
          }
        } else if (name.endsWith(".xls")) {
          return {
            error: errorJson(
              400,
              "xls_upload_unsupported",
              "Legacy .xls is not supported. Save as .xlsx or CSV (UTF-8).",
              { accepted: ["text/csv", "application/json", ".xlsx"] }
            ),
          };
        } else if (typeof (file as Blob).text === "function") {
          text = await (file as Blob).text();
        }
      }
      const numbersField = form.get("numbers");
      const namesField = form.get("names");
      const extracted = text ? extractNumbersAndNames(text) : { numbers: [], names: [] };
      if (typeof numbersField === "string") extracted.numbers.push(...parseNumberList(numbersField).valid);
      if (typeof namesField === "string") extracted.names.push(...splitList(namesField));
      return {
        numbers: dedupe(extracted.numbers),
        names: dedupeNames(extracted.names),
        format: parseFormat(typeof form.get("format") === "string" ? String(form.get("format")) : url.searchParams.get("format")),
      };
    }
  } catch {
    return { error: errorJson(400, "invalid_body", "Could not parse request body. Send JSON, CSV text, or multipart form fields.") };
  }

  return {
    error: errorJson(415, "unsupported_media_type", "Use application/json, text/csv, or multipart/form-data.", {
      example: { numbers: ["00445790", "13508008"], format: "json" },
    }),
  };
}

function dedupe(nums: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const n of nums) {
    if (seen.has(n)) continue;
    seen.add(n);
    out.push(n);
  }
  return out;
}

function dedupeNames(names: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const n of names) {
    const k = n.toLowerCase();
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(n);
  }
  return out;
}

async function resolveNames(ch: CompaniesHouse, names: string[]): Promise<ResolvedName[]> {
  const out: ResolvedName[] = [];
  for (const query of names.slice(0, V1_BULK_NAME_LIMIT)) {
    const r = await ch.search(query);
    if (!r.ok) {
      if (r.kind === "rate_limited" || r.kind === "not_configured") throw new HttpError(failureResponse(r));
      out.push({ query, company_number: null, status: "error", error: r.kind });
      continue;
    }
    const items = Array.isArray(r.data?.items) ? r.data.items : [];
    if (items.length === 0) {
      out.push({ query, company_number: null, status: "not_found" });
      continue;
    }
    if (items.length === 1) {
      out.push({
        query,
        company_number: String(items[0].company_number),
        status: "resolved",
        candidates: [
          {
            company_number: String(items[0].company_number),
            company_name: String(items[0].title || ""),
            company_status: String(items[0].company_status || ""),
          },
        ],
      });
      continue;
    }
    // Prefer exact case-insensitive name match; otherwise ambiguous.
    const exact = items.filter((it: any) => String(it.title || "").toLowerCase() === query.toLowerCase());
    if (exact.length === 1) {
      out.push({
        query,
        company_number: String(exact[0].company_number),
        status: "resolved",
        candidates: exact.slice(0, 5).map((it: any) => ({
          company_number: String(it.company_number),
          company_name: String(it.title || ""),
          company_status: String(it.company_status || ""),
        })),
      });
    } else {
      out.push({
        query,
        company_number: null,
        status: "ambiguous",
        candidates: items.slice(0, 5).map((it: any) => ({
          company_number: String(it.company_number),
          company_name: String(it.title || ""),
          company_status: String(it.company_status || ""),
        })),
      });
    }
  }
  return out;
}

async function screenNumbers(ch: CompaniesHouse, numbers: string[], now: Date): Promise<BulkRow[]> {
  return mapLimit(numbers, CONCURRENCY, async (n) => {
    try {
      const result = await loadRiskVerdict(ch, n, now);
      return { input: n, input_kind: "number" as const, company_number: n, result, error: null };
    } catch (e) {
      if (e instanceof HttpError) {
        const status = e.response.status;
        if (status === 429 || status === 503) throw e;
        let code = "error";
        let message = "Lookup failed";
        try {
          const body = (await e.response.clone().json()) as { code?: string; error?: string };
          code = body.code || code;
          message = body.error || message;
        } catch {
          /* ignore */
        }
        if (status === 404) {
          return {
            input: n,
            input_kind: "number" as const,
            company_number: n,
            result: null,
            error: { code: "not_found", message: "Company not found" },
          };
        }
        return {
          input: n,
          input_kind: "number" as const,
          company_number: n,
          result: null,
          error: { code, message },
        };
      }
      throw e;
    }
  });
}

function tableRows(rows: BulkRow[]): string[][] {
  const header = [
    "Company number",
    "Company name",
    "Status",
    "Concern",
    "Action",
    "Headline",
    "Key flags",
    "Evidence (top)",
    "Register page",
  ];
  const out = [header];
  for (const row of rows) {
    if (!row.result) {
      out.push([
        row.company_number || "",
        "",
        row.error?.code || "error",
        "",
        "",
        row.error?.message || "",
        "",
        "",
        "",
      ]);
      continue;
    }
    const r = row.result;
    const flags = r.flags
      .filter((f) => f.severity !== "info")
      .slice(0, 8)
      .map((f) => f.code)
      .join("; ");
    const evidence = r.flags
      .filter((f) => f.severity !== "info")
      .slice(0, 3)
      .map((f) => {
        const ev = f.evidence?.[0];
        return ev ? `${f.code}:${ev.source}${ev.field ? "." + ev.field : ""}` : f.code;
      })
      .join("; ");
    out.push([
      r.company.company_number,
      r.company.company_name,
      r.company.company_status,
      r.verdict.concern,
      r.verdict.action,
      r.verdict.headline,
      flags,
      evidence,
      r.sources.register_page,
    ]);
  }
  return out;
}

function csvResponse(rows: string[][], filename: string): Response {
  const csv = rows.map((row) => row.map(csvCell).join(",")).join("\n");
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}

function xlsxResponse(rows: string[][], filename: string): Response {
  const bytes = buildXlsx(rows);
  return new Response(bytes, {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}

export async function companyRiskBulk(
  request: Request,
  url: URL,
  ch: CompaniesHouse,
  now: Date,
  pathFormat?: BulkFormat
): Promise<Response> {
  const parsed = await parseBulkRequest(request, url);
  if ("error" in parsed) return parsed.error;

  const format = pathFormat || parsed.format;
  const names = parsed.names.slice(0, V1_BULK_NAME_LIMIT);
  const namesOmitted = Math.max(0, parsed.names.length - names.length);

  if (parsed.numbers.length === 0 && names.length === 0) {
    return errorJson(400, "missing_inputs", "Provide company numbers and/or company names.", {
      example: { numbers: ["00445790", "13508008"], names: ["TESCO PLC"], format: "json" },
      limits: { numbers: V1_BULK_LIMIT, names: V1_BULK_NAME_LIMIT },
    });
  }

  const resolved = names.length ? await resolveNames(ch, names) : [];
  const fromNames = resolved.filter((r) => r.company_number).map((r) => r.company_number!) as string[];
  const numbers = dedupe([...parsed.numbers, ...fromNames]);

  if (numbers.length > V1_BULK_LIMIT) {
    return errorJson(400, "too_many_numbers", `At most ${V1_BULK_LIMIT} unique company numbers per v1 bulk request (full evidence load).`, {
      limit: V1_BULK_LIMIT,
      supplied_unique: numbers.length,
      hint: "Split the list, or use legacy GET /bulk for lighter 20-company triage without filing evidence.",
    });
  }

  const screened = numbers.length ? await screenNumbers(ch, numbers, now) : [];
  const nameRows: BulkRow[] = resolved
    .filter((r) => !r.company_number)
    .map((r) => ({
      input: r.query,
      input_kind: "name" as const,
      company_number: null,
      result: null,
      error: {
        code: r.status,
        message:
          r.status === "ambiguous"
            ? "Multiple Companies House matches — pass a company number"
            : r.status === "not_found"
              ? "No Companies House match"
              : r.error || "Name resolution failed",
      },
    }));

  const rows = [...screened, ...nameRows].sort((a, b) => {
    const ca = a.result?.verdict.concern || "";
    const cb = b.result?.verdict.concern || "";
    return (CONCERN_RANK[cb] || 0) - (CONCERN_RANK[ca] || 0);
  });

  if (format === "csv") return csvResponse(tableRows(screened), "ukci-bulk-risk.csv");
  if (format === "xlsx") return xlsxResponse(tableRows(screened), "ukci-bulk-risk.xlsx");

  const by_concern: Record<string, number> = {};
  for (const row of screened) {
    const c = row.result?.verdict.concern || "error";
    by_concern[c] = (by_concern[c] || 0) + 1;
  }

  return json({
    api_version: "1",
    generated_at: now.toISOString(),
    limits: { numbers: V1_BULK_LIMIT, names: V1_BULK_NAME_LIMIT, concurrency: CONCURRENCY },
    summary: {
      screened: screened.filter((r) => r.result).length,
      errors: screened.filter((r) => r.error).length + nameRows.length,
      by_concern,
      names_resolved: resolved.filter((r) => r.status === "resolved").length,
      names_ambiguous: resolved.filter((r) => r.status === "ambiguous").length,
      names_not_found: resolved.filter((r) => r.status === "not_found").length,
      names_omitted: namesOmitted,
    },
    name_resolution: resolved,
    results: rows.map((row) => ({
      input: row.input,
      input_kind: row.input_kind,
      company_number: row.company_number,
      error: row.error,
      ...(row.result
        ? {
            company: row.result.company,
            verdict: row.result.verdict,
            flags: row.result.flags
              .filter((f) => f.severity !== "info")
              .slice(0, 12)
              .map(({ why_it_matters: _w, sources: _s, ...rest }) => rest),
            coverage: {
              filings_examined: row.result.coverage.filings_examined,
              not_covered: row.result.coverage.not_covered,
            },
            sources: row.result.sources,
          }
        : {}),
    })),
    downloads: {
      csv: `/v1/company/risk/bulk.csv?numbers=${encodeURIComponent(numbers.join(","))}`,
      xlsx: `/v1/company/risk/bulk.xlsx?numbers=${encodeURIComponent(numbers.join(","))}`,
    },
    disclaimer: RISK_DISCLAIMER,
  });
}
