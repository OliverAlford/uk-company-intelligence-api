// T058 — batch routes must agree with /v1/company/risk semantics for concern/risk.
import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { getJson, installMockFetch, reset } from "./mock-ch";

const LIQ = "13508008";
const TESCO = "00445790";
const GOOGLE = "03977902";
const DISSOLVED = "06481087";
const STRIKE = "12345678";
const LATE = "87654321";

beforeAll(() => installMockFetch());
beforeEach(() => reset());

async function v1(number: string) {
  return (await getJson(`/v1/company/risk?number=${number}`)).body;
}

async function bulkRow(number: string) {
  const { body } = await getJson(`/bulk?numbers=${number}`);
  return body.companies.find((c: any) => c.company_number === number);
}

describe("batch /v1 risk semantics contract", () => {
  it("liquidation: bulk concern/risk matches v1 (never Low/Proceed)", async () => {
    const v = await v1(LIQ);
    reset();
    const b = await bulkRow(LIQ);
    expect(v.verdict.concern).toBe("severe");
    expect(b.concern).toBe(v.verdict.concern);
    expect(b.risk).toBe(v.compliance.risk);
    expect(b.risk).not.toBe("Low");
    expect(b.recommendation).not.toBe("Proceed");
    expect(b.flags).toEqual(expect.arrayContaining(["in_insolvency_process", "insolvency_cases"]));
  });

  it("active healthy: bulk concern aligns with v1", async () => {
    for (const n of [TESCO, GOOGLE]) {
      reset();
      const v = await v1(n);
      reset();
      const b = await bulkRow(n);
      expect(b.concern).toBe(v.verdict.concern);
      expect(b.risk).toBe(v.compliance.risk);
      expect(b.recommendation).toBe(v.compliance.recommendation);
      expect(b.score).toBe(v.compliance.score);
    }
  });

  it("dissolved: not_trading / Not assessed on both surfaces", async () => {
    const v = await v1(DISSOLVED);
    reset();
    const b = await bulkRow(DISSOLVED);
    expect(v.verdict.concern).toBe("not_trading");
    expect(b.concern).toBe("not_trading");
    expect(b.risk).toBe("Not assessed");
    expect(b.score).toBeNull();
  });

  it("strike-off proposal: shared concern; profile flag on both; filing-only flag on v1", async () => {
    const v = await v1(STRIKE);
    reset();
    const b = await bulkRow(STRIKE);
    expect(v.verdict.concern).toBe("severe");
    expect(b.concern).toBe(v.verdict.concern);
    expect(b.risk).toBe(v.compliance.risk);
    // Profile-derived flag is available to batch (profile + insolvency only).
    expect(b.flags).toContain("proposal_to_strike_off");
    expect(v.flags.map((f: any) => f.code)).toContain("proposal_to_strike_off");
    // Filing-history flags exist on /v1/company/risk; batch screen does not fetch filings.
    expect(v.flags.map((f: any) => f.code)).toContain("compulsory_strike_off_notice");
    expect(b.flags).not.toContain("compulsory_strike_off_notice");
  });

  it("overdue accounts: compare and bulk match v1 risk band", async () => {
    const v = await v1(LATE);
    reset();
    const b = await bulkRow(LATE);
    reset();
    const c = (await getJson(`/compare?numbers=${LATE},${TESCO}`)).body.companies.find(
      (x: any) => x.company_number === LATE
    );
    expect(v.compliance.risk).not.toBe("Low");
    expect(b.risk).toBe(v.compliance.risk);
    expect(c.risk).toBe(v.compliance.risk);
    expect(b.concern).toBe(v.verdict.concern);
    expect(c.concern).toBe(v.verdict.concern);
  });

  it("watchlist uses the same screening semantics as bulk for mixed bag", async () => {
    const numbers = `${LIQ},${TESCO},${DISSOLVED}`;
    const bulk = (await getJson(`/bulk?numbers=${numbers}`)).body;
    reset();
    const watch = (await getJson(`/watchlist?numbers=${numbers}`)).body;
    expect(watch.companies.map((c: any) => [c.company_number, c.concern, c.risk])).toEqual(
      bulk.companies.map((c: any) => [c.company_number, c.concern, c.risk])
    );
  });
});
