import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { call, getJson, installMockFetch, reset, upstream } from "./mock-ch";

const LIQ = "13508008";
const TESCO = "00445790";
const GOOGLE = "03977902";
const DISSOLVED = "06481087";

beforeAll(() => {
  installMockFetch();
});
beforeEach(() => reset());

const bad = (risk: string, rec: string) => risk === "Low" || rec === "Proceed";

describe("13508008 (in liquidation) is never Low or Proceed anywhere", () => {
  it("/compare", async () => {
    const { res, body } = await getJson(`/compare?numbers=${LIQ},${TESCO}`);
    expect(res.status).toBe(200);
    const c = body.companies.find((x: any) => x.company_number === LIQ);
    expect(bad(c.risk, c.recommendation)).toBe(false);
    expect(c.risk).toBe("Not assessed");
    expect(c.score).toBeNull();
  });
  it("/bulk and /watchlist", async () => {
    for (const p of ["/bulk", "/watchlist"]) {
      reset();
      const { body } = await getJson(`${p}?numbers=${LIQ},${TESCO},${GOOGLE}`);
      const c = body.companies.find((x: any) => x.company_number === LIQ);
      expect(bad(c.risk, c.recommendation)).toBe(false);
      expect(c.recommendation).toBe("Not applicable");
      expect(body.not_assessed).toBe(1);
      expect(body.companies[0].company_number).toBe(LIQ); // not-active listed first
      expect(body.portfolio_insights.join(" ")).not.toContain("All screened companies are low risk");
    }
  });
  it("/bulk-csv and /watchlist-csv", async () => {
    for (const p of ["/bulk-csv", "/watchlist-csv"]) {
      reset();
      const res = await call(`${p}?numbers=${LIQ}`);
      const csv = await res.text();
      const row = csv.split("\n").find((l) => l.includes(LIQ))!;
      expect(row).toContain("Not assessed");
      expect(row).not.toMatch(/,Low,|Proceed/);
    }
  });
  it("/health, /analysis, /decision, /report, /redflags, /strengths", async () => {
    const h = (await getJson(`/health?number=${LIQ}`)).body;
    expect(h.score).toBeNull();
    expect(bad(h.risk, h.recommendation)).toBe(false);
    const an = (await getJson(`/analysis?number=${LIQ}`)).body;
    expect(bad(an.risk, an.recommendation)).toBe(false);
    const d = (await getJson(`/decision?number=${LIQ}`)).body;
    expect(d.decision).not.toBe("Proceed");
    expect(d.redflags).toContain("Company status is liquidation");
    expect(d.redflags.some((x: string) => /insolvency case/.test(x))).toBe(true);
    expect(d.strengths).toEqual([]); // no "filings up to date" reassurance for a liquidated company
    const r = (await getJson(`/report?number=${LIQ}`)).body;
    expect(bad(r.health.risk, r.health.recommendation)).toBe(false);
    expect(r.verdict.traffic_light).toBe("Grey");
    expect(r.verdict.concern).toBe("severe");
    const rf = (await getJson(`/redflags?number=${LIQ}`)).body;
    expect(rf.redflags).toContain("Company status is liquidation");
    const s = (await getJson(`/strengths?number=${LIQ}`)).body;
    expect(s.strengths).toEqual(["No notable strengths identified"]);
  });
  it("/v1/company/risk", async () => {
    const { body } = await getJson(`/v1/company/risk?number=${LIQ}`);
    expect(body.verdict.concern).toBe("severe");
    expect(body.verdict.action).toBe("escalate");
    expect(bad(body.compliance.risk, body.compliance.recommendation)).toBe(false);
    const codes = body.flags.map((f: any) => f.code);
    expect(codes).toContain("in_insolvency_process");
    expect(codes).toContain("insolvency_cases");
  });
  it("/company-page HTML does not say Low or Proceed", async () => {
    const html = await (await call(`/company/${LIQ}`)).text();
    expect(html).not.toMatch(/Risk: <strong>Low|Proceed/);
    expect(html).toContain("Not assessed");
  });
});

describe("active companies still get a real assessment", () => {
  it("Tesco and Google are scored Low / Proceed with full coverage", async () => {
    for (const n of [TESCO, GOOGLE]) {
      reset();
      const h = (await getJson(`/health?number=${n}`)).body;
      expect(h.score).toBe(100);
      expect(h.risk).toBe("Low");
      expect(h.recommendation).toBe("Proceed");
      expect(h.confidence).toBe("High");
      const v = (await getJson(`/v1/company/risk?number=${n}`)).body;
      expect(["low", "elevated"]).toContain(v.verdict.concern);
      expect(v.compliance.score).toBe(100);
    }
  });
  it("all endpoints agree for the same company", async () => {
    const h = (await getJson(`/health?number=${TESCO}`)).body;
    const c = (await getJson(`/compare?numbers=${TESCO},${GOOGLE}`)).body.companies.find((x: any) => x.company_number === TESCO);
    const b = (await getJson(`/bulk?numbers=${TESCO}`)).body.companies[0];
    const d = (await getJson(`/decision?number=${TESCO}`)).body;
    const r = (await getJson(`/report?number=${TESCO}`)).body;
    for (const x of [c, b]) {
      expect(x.score).toBe(h.score);
      expect(x.risk).toBe(h.risk);
      expect(x.recommendation).toBe(h.recommendation);
    }
    expect(d.decision).toBe(h.recommendation);
    expect(r.health.risk).toBe(h.risk);
    expect(r.verdict.traffic_light).toBe("Green");
  });
  it("overdue accounts are not Low and agree across compare/bulk/health", async () => {
    const h = (await getJson(`/health?number=87654321`)).body;
    expect(h.risk).not.toBe("Low");
    const c = (await getJson(`/compare?numbers=87654321,${TESCO}`)).body.companies.find((x: any) => x.company_number === "87654321");
    expect(c.risk).toBe(h.risk);
    expect(c.recommendation).toBe(h.recommendation);
  });
  it("a strike-off proposal and compulsory Gazette notice force High / escalate", async () => {
    const h = (await getJson(`/health?number=12345678`)).body;
    expect(h.risk).toBe("High");
    expect(h.recommendation).toBe("Investigate");
    const v = (await getJson(`/v1/company/risk?number=12345678`)).body;
    const codes = v.flags.map((f: any) => f.code);
    expect(codes).toContain("proposal_to_strike_off");
    expect(codes).toContain("compulsory_strike_off_notice");
    const g = v.flags.find((f: any) => f.code === "compulsory_strike_off_notice");
    expect(g.evidence[0]).toMatchObject({ source: "filing-history", description: "gazette-notice-compulsory", transaction_id: "G1" });
    expect(v.verdict.concern).toBe("severe");
  });
});

describe("dissolved company is not assessed, not failed", () => {
  it("06481087", async () => {
    const h = (await getJson(`/health?number=${DISSOLVED}`)).body;
    expect(h.score).toBeNull();
    expect(h.score_available).toBe(false);
    expect(h.risk).toBe("Not assessed");
    expect(h.recommendation).toBe("Not applicable");
    expect(h.risk).not.toBe("High");
    const v = (await getJson(`/v1/company/risk?number=${DISSOLVED}`)).body;
    expect(v.verdict.concern).toBe("not_trading");
    expect(v.compliance.score).toBeNull();
    const b = (await getJson(`/bulk?numbers=${DISSOLVED}`)).body.companies[0];
    expect(b.risk).toBe("Not assessed");
  });
});

describe("quota: each route fetches only what it needs", () => {
  it("/summary makes exactly one upstream call", async () => {
    await call(`/summary?number=${TESCO}`);
    expect(upstream.paths).toEqual([`/company/${TESCO}`]);
  });
  it("/health skips the insolvency call when the profile says there is no history", async () => {
    await call(`/health?number=${TESCO}`);
    expect(upstream.paths).toEqual([`/company/${TESCO}`]);
  });
  it("/officers fetches officers once and nothing else", async () => {
    await call(`/officers?number=${TESCO}`);
    expect(upstream.paths.length).toBe(1);
    expect(upstream.paths[0]).toMatch(/^\/company\/00445790\/officers\?/);
  });
  it("bulk de-duplicates and caches repeated numbers", async () => {
    const { body } = await getJson(`/bulk?numbers=${TESCO},${TESCO},${TESCO},00445790`);
    expect(body.total_companies).toBe(1);
    expect(body.duplicates_removed).toBe(3);
    expect(upstream.paths.filter((p) => p === `/company/${TESCO}`).length).toBe(1);
  });
  it("in-isolate cache: second request does not call Companies House again", async () => {
    await call(`/summary?number=${GOOGLE}`);
    await call(`/summary?number=${GOOGLE}`);
    expect(upstream.paths.length).toBe(1);
  });
});
