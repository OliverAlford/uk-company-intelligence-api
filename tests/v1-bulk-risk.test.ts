import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { call, getJson, installMockFetch, reset } from "./mock-ch";
import { extractNumbersAndNames } from "../src/routes/v1-bulk";
import { buildXlsx } from "../src/lib/xlsx-zip";

const LIQ = "13508008";
const TESCO = "00445790";

beforeAll(() => installMockFetch());
beforeEach(() => reset());

describe("extractNumbersAndNames", () => {
  it("parses CSV with header and numbers", () => {
    const { numbers, names } = extractNumbersAndNames("company_number,company_name\n00445790,Tesco\n13508008,Global\n");
    expect(numbers).toEqual([TESCO, LIQ]);
    expect(names).toEqual([]);
  });

  it("treats non-number lines as names", () => {
    const { numbers, names } = extractNumbersAndNames("00445790\nTESCO PLC\n");
    expect(numbers).toEqual([TESCO]);
    expect(names).toEqual(["TESCO PLC"]);
  });
});

describe("buildXlsx", () => {
  it("emits a ZIP local header signature", () => {
    const bytes = buildXlsx([
      ["A", "B"],
      ["1", "2"],
    ]);
    expect(bytes[0]).toBe(0x50); // P
    expect(bytes[1]).toBe(0x4b); // K
    expect(bytes.length).toBeGreaterThan(100);
  });
});

describe("GET /v1/company/risk/bulk", () => {
  it("returns concern/action aligned with single risk", async () => {
    const single = (await getJson(`/v1/company/risk?number=${LIQ}`)).body;
    reset();
    const { res, body } = await getJson(`/v1/company/risk/bulk?numbers=${LIQ},${TESCO}`);
    expect(res.status).toBe(200);
    expect(body.results).toHaveLength(2);
    const liq = body.results.find((r: any) => r.company_number === LIQ);
    expect(liq.verdict.concern).toBe(single.verdict.concern);
    expect(liq.verdict.action).toBe(single.verdict.action);
    expect(liq.flags.some((f: any) => f.code === "in_insolvency_process")).toBe(true);
    expect(body.downloads.csv).toContain("/v1/company/risk/bulk.csv");
    expect(body.downloads.xlsx).toContain("/v1/company/risk/bulk.xlsx");
  });

  it("caps at 10 unique numbers", async () => {
    const nums = Array.from({ length: 11 }, (_, i) => String(10000000 + i)).join(",");
    const { res, body } = await getJson(`/v1/company/risk/bulk?numbers=${nums}`);
    expect(res.status).toBe(400);
    expect(body.code).toBe("too_many_numbers");
  });

  it("CSV download includes concern and action columns", async () => {
    const res = await call(`/v1/company/risk/bulk.csv?numbers=${LIQ}`);
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toContain("text/csv");
    const text = await res.text();
    expect(text).toContain("Concern");
    expect(text).toContain("Action");
    expect(text).toContain(LIQ);
  });

  it("XLSX download is application/vnd...sheet", async () => {
    const res = await call(`/v1/company/risk/bulk.xlsx?numbers=${TESCO}`);
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toContain("spreadsheetml.sheet");
    const buf = new Uint8Array(await res.arrayBuffer());
    expect(buf[0]).toBe(0x50);
    expect(buf[1]).toBe(0x4b);
  });
});

describe("POST /v1/company/risk/bulk", () => {
  it("accepts JSON numbers", async () => {
    const res = await call(`/v1/company/risk/bulk`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ numbers: [LIQ, TESCO] }),
    });
    expect(res.status).toBe(200);
    const body = (await res.json()) as any;
    expect(body.summary.screened).toBe(2);
  });

  it("accepts CSV text body", async () => {
    const res = await call(`/v1/company/risk/bulk`, {
      method: "POST",
      headers: { "Content-Type": "text/csv" },
      body: `company_number\n${LIQ}\n`,
    });
    expect(res.status).toBe(200);
    const body = (await res.json()) as any;
    expect(body.results[0].verdict.concern).toBe("severe");
  });

  it("accepts .xlsx multipart (column A)", async () => {
    const bytes = buildXlsx([["Company Number"], [LIQ], [TESCO]]);
    const form = new FormData();
    form.append(
      "file",
      new File([bytes], "list.xlsx", {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      })
    );
    const res = await call(`/v1/company/risk/bulk`, { method: "POST", body: form });
    expect(res.status).toBe(200);
    const body = (await res.json()) as any;
    expect(body.summary.screened).toBe(2);
    expect(body.results.some((r: any) => r.company_number === LIQ && r.verdict.concern === "severe")).toBe(true);
  });

  it("rejects corrupt .xlsx with parse error", async () => {
    const form = new FormData();
    form.append("file", new File(["PK\u0003\u0004fake"], "list.xlsx", { type: "application/vnd.ms-excel" }));
    const res = await call(`/v1/company/risk/bulk`, { method: "POST", body: form });
    expect(res.status).toBe(400);
    const body = (await res.json()) as any;
    expect(body.code).toBe("xlsx_parse_failed");
  });
});


describe("bulk tool UI", () => {
  it("serves noindex tool page and script with CSV/Excel/paste/run CTAs", async () => {
    const html = await call(`/tools/bulk-screen`);
    expect(html.status).toBe(200);
    const text = await html.text();
    expect(text).toContain("noindex");
    expect(text).toContain("/tools/bulk-screen.js");
    expect(text).toContain("Upload CSV");
    expect(text).toContain("Upload Excel");
    expect(text).toContain("Paste numbers");
    expect(text).toContain("Run bulk check");
    expect(text).toContain("Download CSV");
    expect(text).toContain("Download XLSX");
    const js = await call(`/tools/bulk-screen.js`);
    expect(js.status).toBe(200);
    const script = await js.text();
    expect(script).toContain("readXlsx");
  });
});

describe("product tools hub", () => {
  it("serves tools hub and sibling tool UIs (noindex, not in sitemap)", async () => {
    for (const path of ["/tools", "/tools/changes", "/tools/compare", "/tools/watchlist", "/tools/report", "/tools/search", "/tools/agents"]) {
      const res = await call(path);
      expect(res.status, path).toBe(200);
      expect(await res.text()).toContain("noindex");
    }
    const sitemap = await (await call(`/sitemap.xml`)).text();
    expect(sitemap).not.toContain("/tools/bulk-screen");
    expect(sitemap).not.toContain("/tools/changes");
  });
});

describe("sitemap excludes tool", () => {
  it("does not list /tools/bulk-screen", async () => {
    const res = await call(`/sitemap.xml`);
    const xml = await res.text();
    expect(xml).not.toContain("/tools/bulk-screen");
  });
});

