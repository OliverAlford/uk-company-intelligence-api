import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { call, getJson, installMockFetch, reset } from "./mock-ch";

const TESCO = "00445790";
const LIQ = "13508008";
const CHURN = "22222222";

beforeAll(() => {
  installMockFetch();
});
beforeEach(() => reset());

const since365 = () => {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - 365);
  return d.toISOString().slice(0, 10);
};

describe("GET /v1/company/changes", () => {
  it("returns ranked insolvency steps for a liquidated company", async () => {
    const since = since365();
    const { res, body } = await getJson(`/v1/company/changes?number=${LIQ}&since=${since}`);
    expect(res.status).toBe(200);
    expect(body.since).toBe(since);
    expect(body.summary.total).toBeGreaterThan(0);
    const codes = body.changes.map((c: any) => c.code);
    expect(codes).toContain("insolvency_step");
    expect(codes).toContain("register_status_liquidation");
    expect(body.changes[0].severity).toBe("critical");
    expect(body.changes[0].category).toBeTruthy();
    expect(body.changes[0].recommended_follow_up).toBe("escalate");
    expect(body.summary.by_follow_up.escalate).toBeGreaterThan(0);
  });

  it("defaults since to ~90 days when omitted", async () => {
    const { body } = await getJson(`/v1/company/changes?number=${TESCO}`);
    expect(body.since).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(body.window.from).toBe(body.since);
    expect(typeof body.coverage.filings_window_truncated).toBe("boolean");
    expect(body.coverage.profile_overdue_signals).toBe("current_register_state");
    expect(body.coverage.poll_hint).toMatch(/no webhooks/i);
  });

  it("rejects invalid since", async () => {
    const { res, body } = await getJson(`/v1/company/changes?number=${TESCO}&since=not-a-date`);
    expect(res.status).toBe(400);
    expect(body.code).toBe("invalid_since");
  });

  it("rejects since older than 730 days", async () => {
    const { res, body } = await getJson(`/v1/company/changes?number=${TESCO}&since=2019-01-01`);
    expect(res.status).toBe(400);
    expect(body.code).toBe("invalid_since");
  });

  it("includes new charges in the window for Tesco", async () => {
    const { body } = await getJson(`/v1/company/changes?number=${TESCO}&since=${since365()}`);
    const codes = body.changes.map((c: any) => c.code);
    expect(codes.some((c: string) => c.includes("charge"))).toBe(true);
  });

  it("surfaces director and office changes for the churn fixture", async () => {
    const { body } = await getJson(`/v1/company/changes?number=${CHURN}&since=${since365()}`);
    const codes = body.changes.map((c: any) => c.code);
    expect(codes).toContain("director_termination");
    expect(codes).toContain("registered_office_change");
  });

  it("HEAD is not allowed on the data route", async () => {
    const res = await call(`/v1/company/changes?number=${TESCO}`, { method: "HEAD" });
    expect(res.status).toBe(405);
  });
});

describe("flag coverage for charges and churn", () => {
  it("/v1/company/risk flags outstanding_charges for Tesco", async () => {
    const { body } = await getJson(`/v1/company/risk?number=${TESCO}`);
    const codes = body.flags.map((f: any) => f.code);
    expect(codes).toContain("outstanding_charges");
    expect(codes).toContain("new_charge_recent");
  });

  it("/v1/company/risk flags director_churn and registered_office_churn", async () => {
    const { body } = await getJson(`/v1/company/risk?number=${CHURN}`);
    const codes = body.flags.map((f: any) => f.code);
    expect(codes).toContain("director_churn");
    expect(codes).toContain("registered_office_churn");
    expect(body.verdict.concern).not.toBe("severe");
  });
});

describe("SEO static landers", () => {
  it("serves sitemap and use-case pages", async () => {
    const sm = await call(`/sitemap.xml`);
    expect(sm.status).toBe(200);
    const smText = await sm.text();
    expect(smText).toContain("/use-cases/supplier-vetting");
    expect(smText).toContain("/guides/uk-gazette-notice-company-check");
    const page = await call(`/use-cases/supplier-vetting`);
    expect(page.status).toBe(200);
    const html = await page.text();
    expect(html).toContain("Supplier vetting");
    expect(html).toContain("Try a risk check");
    expect(html).toContain("Monitor with changes");
    const gazette = await call(`/guides/uk-gazette-notice-company-check`);
    expect(gazette.status).toBe(200);
    const robots = await (await call(`/robots.txt`)).text();
    expect(robots).toMatch(/Sitemap: https?:\/\/.+\/sitemap\.xml/);
  });
});
