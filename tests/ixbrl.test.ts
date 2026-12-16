import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { extractFinancials, MAX_DOCUMENT_CHARS } from "../src/lib/ixbrl";

interface F {
  tag: string;
  ctx: string;
  text: string;
  unit?: string;
  scale?: number;
  sign?: "-";
  decimals?: string;
  format?: string;
}

const CUR = "2025-12-31";
const PRI = "2024-12-31";

function doc(opts: { number?: string; facts: F[]; units?: string; extraCtx?: string; balanceSheetDate?: string; regNo?: string | null }): string {
  const num = opts.number ?? "00020100";
  const ident = `<xbrli:entity><xbrli:identifier scheme="http://www.companieshouse.gov.uk/">${num}</xbrli:identifier></xbrli:entity>`;
  const ctx = (id: string, period: string, dim = "") =>
    `<xbrli:context id="${id}">${ident.replace("</xbrli:entity>", dim ? `<xbrli:segment>${dim}</xbrli:segment></xbrli:entity>` : "</xbrli:entity>")}<xbrli:period>${period}</xbrli:period></xbrli:context>`;
  const dimMember = (m: string) => `<xbrldi:explicitMember dimension="bus:MaturitiesOrExpirationPeriodsDimension">bus:${m}\n</xbrldi:explicitMember>`;
  const bs = opts.balanceSheetDate ?? CUR;
  const regNo = opts.regNo === undefined ? num : opts.regNo;
  return `<?xml version="1.0"?><html xmlns:ix="http://www.xbrl.org/2013/inlineXBRL" xmlns:xbrli="http://www.xbrl.org/2003/instance" xmlns="http://www.w3.org/1999/xhtml"><body>
<ix:header><ix:hidden>
${regNo ? `<ix:nonNumeric name="bus:UKCompaniesHouseRegisteredNumber" contextRef="FY1">${regNo}</ix:nonNumeric>` : ""}
<ix:nonNumeric name="bus:EntityCurrentLegalOrRegisteredName" contextRef="FY1">Test Co Limited</ix:nonNumeric>
<ix:nonNumeric name="bus:BalanceSheetDate" contextRef="E1">${bs}</ix:nonNumeric>
</ix:hidden><ix:resources>
${ctx("E1", `<xbrli:instant>${CUR}</xbrli:instant>`)}
${ctx("E0", `<xbrli:instant>${PRI}</xbrli:instant>`)}
${ctx("E1W", `<xbrli:instant>${CUR}</xbrli:instant>`, dimMember("WithinOneYear"))}
${ctx("E0W", `<xbrli:instant>${PRI}</xbrli:instant>`, dimMember("WithinOneYear"))}
${ctx("E1A", `<xbrli:instant>${CUR}</xbrli:instant>`, dimMember("AfterOneYear"))}
${ctx("E1S", `<xbrli:instant>${CUR}</xbrli:instant>`, `<xbrldi:explicitMember dimension="bus:EquityClassesDimension">bus:ShareCapital</xbrldi:explicitMember>`)}
${ctx("D1", `<xbrli:startDate>2025-01-01</xbrli:startDate><xbrli:endDate>${CUR}</xbrli:endDate>`)}
${ctx("D0", `<xbrli:startDate>2024-01-01</xbrli:startDate><xbrli:endDate>${PRI}</xbrli:endDate>`)}
${opts.extraCtx ?? ""}
<xbrli:unit id="GBP"><xbrli:measure>iso4217:GBP</xbrli:measure></xbrli:unit>
<xbrli:unit id="u1"><xbrli:measure>iso4217:GBP</xbrli:measure></xbrli:unit>
<xbrli:unit id="EUR"><xbrli:measure>iso4217:EUR</xbrli:measure></xbrli:unit>
<xbrli:unit id="Pure"><xbrli:measure>xbrli:pure</xbrli:measure></xbrli:unit>
${opts.units ?? ""}
</ix:resources></ix:header>
<table>${opts.facts
    .map(
      (f) =>
        `<tr><td><ix:nonFraction name="core:${f.tag}" contextRef="${f.ctx}" unitRef="${f.unit ?? "GBP"}" decimals="${f.decimals ?? "0"}"${f.scale !== undefined ? ` scale="${f.scale}"` : ""}${f.sign ? ` sign="${f.sign}"` : ""} format="${f.format ?? "ixt:numcommadot"}">${f.text}</ix:nonFraction></td></tr>`
    )
    .join("\n")}</table></body></html>`;
}

const base: F[] = [
  { tag: "FixedAssets", ctx: "E1", text: "100,000" },
  { tag: "FixedAssets", ctx: "E0", text: "90,000" },
  { tag: "CurrentAssets", ctx: "E1", text: "50,000" },
  { tag: "CurrentAssets", ctx: "E0", text: "40,000" },
  { tag: "Creditors", ctx: "E1W", text: "30,000" },
  { tag: "Creditors", ctx: "E0W", text: "35,000" },
  { tag: "NetCurrentAssetsLiabilities", ctx: "E1", text: "20,000" },
  { tag: "NetCurrentAssetsLiabilities", ctx: "E0", text: "5,000" },
  { tag: "TotalAssetsLessCurrentLiabilities", ctx: "E1", text: "120,000" },
  { tag: "TotalAssetsLessCurrentLiabilities", ctx: "E0", text: "95,000" },
  { tag: "NetAssetsLiabilities", ctx: "E1", text: "120,000" },
  { tag: "NetAssetsLiabilities", ctx: "E0", text: "95,000" },
  { tag: "Equity", ctx: "E1", text: "120,000" },
  { tag: "Equity", ctx: "E0", text: "95,000" },
];

const ok = (html: string, n = "20100") => {
  const r = extractFinancials(html, { expectedCompanyNumber: n });
  if (!r.ok) throw new Error("expected ok, got " + r.reason);
  return r;
};

describe("iXBRL balance-sheet extraction (as filed)", () => {
  it("extracts figures from a trimmed real Companies House filing", () => {
    const html = readFileSync(new URL("./fixtures/ixbrl/real-00020100-trimmed.html", import.meta.url), "utf8");
    const r = ok(html);
    expect(r.basis).toBe("as_filed");
    expect(r.company_number).toBe("00020100");
    expect(r.entity_name).toBe("Chelmsford Club Limited");
    expect(r.period_end).toBe("2025-12-31");
    expect(r.prior_period_end).toBe("2024-12-31");
    expect(r.figures.net_assets?.current?.value).toBe(197922);
    expect(r.figures.net_assets?.prior?.value).toBe(177426);
    expect(r.figures.net_current_assets?.current?.value).toBe(-36293);
    expect(r.figures.employees?.current?.value).toBe(5);
    expect(r.comparison).toMatchObject({ valid: true, annual: true, days_between: 365 });
    expect(r.comparison?.changes.net_assets).toMatchObject({ absolute: 20496, percent: 11.55 });
    expect(r.checks.every((c) => c.status === "passed")).toBe(true);
  });

  it("extracts and compares two periods, preserving dates, units and tags", () => {
    const r = ok(doc({ facts: base }));
    expect(r.figures.net_assets?.current).toMatchObject({ value: 120000, unit: "GBP", period_end: CUR, tag: "core:NetAssetsLiabilities" });
    expect(r.figures.creditors_within_one_year?.current?.value).toBe(30000);
    expect(r.figures.creditors_after_one_year).toBeUndefined();
    expect(r.comparison?.changes.net_assets).toMatchObject({ current: 120000, prior: 95000, absolute: 25000, percent: 26.32 });
    expect(r.checks.map((c) => c.id)).toEqual(expect.arrayContaining(["net_assets_equals_equity", "fixed_plus_net_current", "current_less_creditors"]));
    expect(r.rejected).toEqual([]);
  });

  it("applies scale and sign and resolves units by measure, not by id", () => {
    const r = ok(
      doc({
        facts: [
          { tag: "NetAssetsLiabilities", ctx: "E1", text: "1,234", scale: 3, sign: "-", decimals: "-3", unit: "u1" },
          { tag: "NetAssetsLiabilities", ctx: "E0", text: "2,000", scale: 3, decimals: "-3", unit: "u1" },
        ],
      })
    );
    expect(r.figures.net_assets?.current?.value).toBe(-1_234_000);
    expect(r.figures.net_assets?.prior?.value).toBe(2_000_000);
    expect(r.comparison?.changes.net_assets?.percent).toBe(-161.7);
  });

  it("treats dash formats as zero and never invents values for missing facts", () => {
    const r = ok(
      doc({
        facts: [
          { tag: "FixedAssets", ctx: "E1", text: "-", format: "ixt2:zerodash" },
          { tag: "NetAssetsLiabilities", ctx: "E1", text: "10", },
        ],
      })
    );
    expect(r.figures.fixed_assets?.current?.value).toBe(0);
    expect(r.figures.cash).toBeUndefined();
    expect(r.figures.current_assets).toBeUndefined();
    expect(r.comparison).toBeNull();
  });

  it("does not extract or infer profit or turnover even if tagged", () => {
    const r = ok(doc({ facts: [...base, { tag: "ProfitLoss", ctx: "D1", text: "9,999" }, { tag: "TurnoverRevenue", ctx: "D1", text: "88,888" }] }));
    expect(JSON.stringify(r.figures)).not.toMatch(/ProfitLoss|Turnover|9999|88888/);
    expect(r.not_extracted).toEqual(expect.arrayContaining(["turnover", "profit_or_loss"]));
  });

  it("rejects documents for a different company or with no verifiable identity", () => {
    const wrong = extractFinancials(doc({ facts: base, number: "12345678", regNo: "12345678" }), { expectedCompanyNumber: "00020100" });
    expect(wrong).toMatchObject({ ok: false, reason: "company_number_mismatch" });
    const mismatchedFact = extractFinancials(doc({ facts: base, regNo: "99999999" }), { expectedCompanyNumber: "20100" });
    expect(mismatchedFact).toMatchObject({ ok: false, reason: "company_number_mismatch" });
    const none = extractFinancials(doc({ facts: base }).replace(/companieshouse/g, "example"), { expectedCompanyNumber: "20100" });
    expect(none).toMatchObject({ ok: false, reason: "company_number_not_found" });
  });

  it("rejects non-GBP currency, never converting", () => {
    const r = ok(doc({ facts: [{ tag: "NetAssetsLiabilities", ctx: "E1", text: "500", unit: "EUR" }, { tag: "CurrentAssets", ctx: "E1", text: "10" }] }));
    expect(r.figures.net_assets).toBeUndefined();
    expect(r.rejected).toContainEqual({ metric: "net_assets", period_end: CUR, reason: "unit is iso4217:EUR, not GBP" });
  });

  it("rejects conflicting duplicates but accepts identical repeats", () => {
    const conflict = ok(doc({ facts: [{ tag: "CurrentAssets", ctx: "E1", text: "10" }, { tag: "CurrentAssets", ctx: "E1", text: "11" }, { tag: "FixedAssets", ctx: "E1", text: "5" }] }));
    expect(conflict.figures.current_assets).toBeUndefined();
    expect(conflict.rejected.some((x) => x.metric === "current_assets" && /conflicting/.test(x.reason))).toBe(true);
    const same = ok(doc({ facts: [{ tag: "CurrentAssets", ctx: "E1", text: "10" }, { tag: "CurrentAssets", ctx: "E1", text: "10" }] }));
    expect(same.figures.current_assets?.current?.value).toBe(10);
  });

  it("rejects figures that fail the balance-sheet identities", () => {
    const bad = base.map((f) => (f.tag === "TotalAssetsLessCurrentLiabilities" && f.ctx === "E1" ? { ...f, text: "121,000" } : f));
    const r = ok(doc({ facts: bad }));
    expect(r.checks.find((c) => c.id === "fixed_plus_net_current" && c.period_end === CUR)?.status).toBe("failed");
    expect(r.figures.total_assets_less_current_liabilities?.current).toBeNull();
    expect(r.figures.fixed_assets?.current).toBeNull();
    expect(r.figures.net_assets?.current?.value).toBe(120000);
    expect(r.figures.fixed_assets?.prior?.value).toBe(90000);
    expect(r.rejected.some((x) => x.reason.startsWith("inconsistent with filed figures"))).toBe(true);
  });

  it("rejects net assets that disagree with equity", () => {
    const r = ok(doc({ facts: base.map((f) => (f.tag === "Equity" && f.ctx === "E1" ? { ...f, text: "119,000" } : f)) }));
    expect(r.figures.net_assets?.current).toBeNull();
    expect(r.figures.equity?.current).toBeNull();
  });

  it("tolerates rounding when figures are reported in thousands", () => {
    const f: F[] = [
      { tag: "FixedAssets", ctx: "E1", text: "100", scale: 3, decimals: "-3" },
      { tag: "NetCurrentAssetsLiabilities", ctx: "E1", text: "20", scale: 3, decimals: "-3" },
      { tag: "TotalAssetsLessCurrentLiabilities", ctx: "E1", text: "121", scale: 3, decimals: "-3" },
    ];
    const r = ok(doc({ facts: f }));
    expect(r.figures.total_assets_less_current_liabilities?.current?.value).toBe(121000);
    expect(r.checks[0].status).toBe("passed");
  });

  it("only uses maturity-dimension creditors and ignores other dimensions", () => {
    const r = ok(doc({ facts: [{ tag: "Creditors", ctx: "E1A", text: "7" }, { tag: "Creditors", ctx: "E1S", text: "999" }, { tag: "Equity", ctx: "E1S", text: "55" }, { tag: "FixedAssets", ctx: "E1", text: "1" }] }));
    expect(r.figures.creditors_after_one_year?.current?.value).toBe(7);
    expect(r.figures.creditors_within_one_year).toBeUndefined();
    expect(r.figures.equity).toBeUndefined();
  });

  it("flags non-annual gaps and refuses to compare unordered or empty overlaps", () => {
    const short = doc({ facts: base }).replace(`<xbrli:instant>${PRI}</xbrli:instant>`, "<xbrli:instant>2025-06-30</xbrli:instant>");
    const r = ok(short);
    expect(r.comparison).toMatchObject({ annual: false, days_between: 184 });
  });

  it("rejects negative creditors, unsupported formats and unparseable text", () => {
    const r = ok(
      doc({
        facts: [
          { tag: "Creditors", ctx: "E1W", text: "5", sign: "-" },
          { tag: "CurrentAssets", ctx: "E1", text: "1.000,5", format: "ixt:numcommadecimal-x" },
          { tag: "CashBankOnHand", ctx: "E1", text: "12 ish" },
          { tag: "FixedAssets", ctx: "E1", text: "1" },
        ],
      })
    );
    expect(r.figures.creditors_within_one_year).toBeUndefined();
    expect(r.figures.current_assets).toBeUndefined();
    expect(r.figures.cash).toBeUndefined();
    expect(r.rejected.map((x) => x.metric).sort()).toEqual(["cash", "creditors_within_one_year", "current_assets"]);
  });

  it("rejects period mismatches, non-iXBRL and oversized input", () => {
    expect(extractFinancials(doc({ facts: base, balanceSheetDate: "2025-03-31" }), { expectedCompanyNumber: "20100" })).toMatchObject({ ok: false, reason: "period_mismatch" });
    expect(extractFinancials("<html><body>PDF text</body></html>", { expectedCompanyNumber: "20100" })).toMatchObject({ ok: false, reason: "not_inline_xbrl" });
    expect(extractFinancials("", { expectedCompanyNumber: "20100" })).toMatchObject({ ok: false, reason: "empty_document" });
    expect(extractFinancials("x".repeat(MAX_DOCUMENT_CHARS + 1), { expectedCompanyNumber: "20100" })).toMatchObject({ ok: false, reason: "document_too_large" });
  });
});
