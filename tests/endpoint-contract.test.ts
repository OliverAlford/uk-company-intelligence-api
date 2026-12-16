// Production-grade endpoint contract: risk/changes/search/compare/bulk/report
// plus liquidation / dissolution / missing-data invariants.
import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { call, getJson, installMockFetch, reset } from "./mock-ch";
import { resetUpstreamGuardForTests } from "../src/lib/upstream-guard";
import { resetMetricsForTests } from "../src/lib/metrics";

const TESCO = "00445790";
const LIQ = "13508008";
const DISSOLVED = "06481087";

beforeAll(() => installMockFetch());
beforeEach(() => {
  reset();
  resetMetricsForTests();
  resetUpstreamGuardForTests();
});

describe("endpoint contract matrix", () => {
  it("search → risk chain resolves Tesco", async () => {
    const search = await getJson(`/search?q=Tesco`);
    expect(search.res.status).toBe(200);
    expect(search.body.items[0].company_number).toBe(TESCO);
    const risk = await getJson(`/v1/company/risk?number=${search.body.items[0].company_number}`);
    expect(risk.res.status).toBe(200);
    expect(risk.body.verdict.concern).toBeTruthy();
    expect(risk.body.coverage).toBeTruthy();
  });

  it("changes returns why_material + digest_etag and honours If-None-Match", async () => {
    const since = new Date(Date.now() - 365 * 86_400_000).toISOString().slice(0, 10);
    const first = await call(`/v1/company/changes?number=${LIQ}&since=${since}`);
    expect(first.status).toBe(200);
    const etag = first.headers.get("ETag");
    expect(etag).toMatch(/^W\/"chg-/);
    const body = (await first.json()) as {
      digest_etag?: string;
      changes: Array<{ why_material?: string }>;
    };
    expect(body.digest_etag).toBe(etag);
    expect(body.changes[0]!.why_material).toMatch(/./);
    const again = await call(`/v1/company/changes?number=${LIQ}&since=${since}`, {
      headers: { "If-None-Match": etag! },
    });
    expect(again.status).toBe(304);
  });

  it("compare and legacy bulk return companies without inventing Low for liquidation", async () => {
    const compare = await getJson(`/compare?numbers=${LIQ},${TESCO}`);
    expect(compare.res.status).toBe(200);
    const liq = compare.body.companies.find((c: any) => c.company_number === LIQ);
    expect(liq.risk).not.toBe("Low");
    expect(liq.recommendation).not.toBe("Proceed");

    const bulk = await getJson(`/bulk?numbers=${LIQ},${TESCO}`);
    expect(bulk.res.status).toBe(200);
    const row = bulk.body.companies.find((c: any) => c.company_number === LIQ);
    expect(row.risk).not.toBe("Low");
  });

  it("report and v1 risk agree liquidation is severe / not Low", async () => {
    const report = await getJson(`/report?number=${LIQ}`);
    const risk = await getJson(`/v1/company/risk?number=${LIQ}`);
    expect(report.res.status).toBe(200);
    expect(risk.res.status).toBe(200);
    expect(risk.body.verdict.concern).toBe("severe");
    expect(risk.body.compliance.risk).not.toBe("Low");
    expect(report.body.verdict.concern).toBe("severe");
  });

  it("dissolved is not_trading / not assessed — never low", async () => {
    const risk = await getJson(`/v1/company/risk?number=${DISSOLVED}`);
    expect(risk.body.verdict.concern).toBe("not_trading");
    expect(risk.body.compliance.score).toBeNull();
    expect(risk.body.compliance.risk).not.toBe("Low");
  });

  it("upstream 429 never returns a healthy Low concern body", async () => {
    reset("rate_limited");
    for (const path of [
      `/v1/company/risk?number=${TESCO}`,
      `/v1/company/changes?number=${TESCO}`,
      `/search?q=Tesco`,
      `/report?number=${TESCO}`,
    ]) {
      const { res, body } = await getJson(path);
      expect(res.status).toBe(429);
      expect(body.verdict?.concern).not.toBe("low");
      expect(body.upstream).toBe("companies_house");
      reset("rate_limited");
    }
  });

  it("v1 bulk full-evidence stays severe for liquidation", async () => {
    const { res, body } = await getJson(`/v1/company/risk/bulk?numbers=${LIQ}`);
    expect(res.status).toBe(200);
    expect(body.results[0].verdict.concern).toBe("severe");
  });

  it("prior_concern returns concern_delta without storing history", async () => {
    const { res, body } = await getJson(`/v1/company/risk?number=${LIQ}&prior_concern=low`);
    expect(res.status).toBe(200);
    expect(body.snapshot.concern).toBe("severe");
    expect(body.concern_delta.prior).toBe("low");
    expect(body.concern_delta.current).toBe("severe");
    expect(body.concern_delta.changed).toBe(true);
    expect(body.concern_delta.direction).toBe("worsened");
    expect(Array.isArray(body.concern_delta.why)).toBe(true);
    expect(body.concern_delta.why.length).toBeGreaterThan(0);
    const bad = await getJson(`/v1/company/risk?number=${LIQ}&prior_concern=banana`);
    expect(bad.res.status).toBe(400);
    expect(bad.body.code).toBe("invalid_prior_concern");
  });

  it("include_changes attaches material_changes without extra semantics errors", async () => {
    const { res, body } = await getJson(
      `/v1/company/risk?number=${LIQ}&prior_concern=low&include_changes=1`
    );
    expect(res.status).toBe(200);
    expect(Array.isArray(body.material_changes)).toBe(true);
    expect(body.material_changes.length).toBeGreaterThan(0);
    expect(body.material_changes[0].category).toBeTruthy();
    expect(body.material_changes[0].recommended_follow_up).toBeTruthy();
    expect(body.changes_summary.total).toBeGreaterThan(0);
    expect(body.concern_delta.direction).toBe("worsened");
  });
});
