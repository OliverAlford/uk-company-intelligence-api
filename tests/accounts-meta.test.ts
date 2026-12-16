import { describe, expect, it } from "vitest";
import { buildAccountsMeta } from "../src/lib/accounts-meta";

const NOW = new Date("2026-12-16T00:00:00Z");
const aa = (date: string, madeUp: string, type = "micro-entity", id = "T" + date) => ({
  category: "accounts",
  type: "AA",
  date,
  description: `accounts-with-accounts-type-${type}`,
  description_values: { made_up_date: madeUp },
  transaction_id: id,
});
const ltd = (over: any = {}) => ({
  type: "ltd",
  date_of_creation: "2012-03-01",
  sic_codes: ["62020"],
  accounts: {
    accounting_reference_date: { day: "31", month: "03" },
    last_accounts: { made_up_to: "2026-03-31", period_start_on: "2025-04-01", type: "micro-entity" },
    next_due: "2027-12-31",
    next_made_up_to: "2027-03-31",
    overdue: false,
  },
  ...over,
});

describe("accounts metadata", () => {
  it("reports type, age, filing date and next due for filed accounts", () => {
    const m = buildAccountsMeta(ltd(), [aa("2026-09-01", "2026-03-31")], NOW);
    expect(m.availability).toBe("filed");
    expect(m.accounts_type).toBe("micro-entity");
    expect(m.accounts_type_label).toBe("Micro-entity accounts");
    expect(m.accounting_reference_date).toBe("31/3");
    expect(m.latest_accounts).toMatchObject({ made_up_to: "2026-03-31", age_days: 260, age_months: 8, filed_on: "2026-09-01" });
    expect(m.next_accounts).toMatchObject({ due_on: "2027-12-31", overdue: false, days_overdue: null });
    expect(m.dormant).toEqual({ indicated: false, basis: [] });
  });

  it("computes timing against the 9-month private deadline and flags nothing when on time", () => {
    const m = buildAccountsMeta(ltd(), [aa("2025-12-30", "2025-03-31")], NOW);
    const t = m.filing_timing.recent[0];
    expect(t.statutory_deadline).toBe("2025-12-31");
    expect(t.days_vs_deadline).toBe(-1);
    expect(t.timing).toBe("on_time");
    expect(m.filing_timing.after_deadline).toBe(0);
  });

  it("detects filings after the deadline and counts them historically", () => {
    const m = buildAccountsMeta(ltd(), [aa("2026-02-10", "2025-03-31"), aa("2025-12-01", "2024-03-31"), aa("2024-12-31", "2023-03-31")], NOW);
    expect(m.filing_timing.recent.map((r) => r.timing)).toEqual(["after_deadline", "after_deadline", "after_deadline"]);
    expect(m.filing_timing.recent[0].days_vs_deadline).toBe(41);
    expect(m.filing_timing.after_deadline).toBe(3);
    expect(m.filing_timing.determinable).toBe(3);
  });

  it("uses six months for public companies", () => {
    const m = buildAccountsMeta(ltd({ type: "plc" }), [aa("2025-10-02", "2025-03-31")], NOW);
    expect(m.filing_timing.recent[0].statutory_deadline).toBe("2025-09-30");
    expect(m.filing_timing.recent[0].timing).toBe("after_deadline");
  });

  it("does not compute timing for unsupported types, first accounts or the 2020-21 relief window", () => {
    const unsupported = buildAccountsMeta(ltd({ type: "registered-society-non-jurisdictional" }), [aa("2025-12-01", "2025-03-31")], NOW);
    expect(unsupported.filing_timing.recent[0]).toMatchObject({ timing: "unknown", days_vs_deadline: null });
    const first = buildAccountsMeta(ltd({ date_of_creation: "2024-06-01" }), [aa("2025-12-01", "2025-06-30")], NOW);
    expect(first.filing_timing.recent[0].timing).toBe("unknown");
    expect(first.filing_timing.recent[0].reason).toMatch(/first accounts/);
    const relief = buildAccountsMeta(ltd(), [aa("2021-02-01", "2020-06-30")], NOW);
    expect(relief.filing_timing.recent[0].timing).toBe("unknown");
    expect(relief.filing_timing.recent[0].reason).toMatch(/relief/);
    expect(relief.unavailable.some((u) => u.field === "filing_timing")).toBe(true);
  });

  it("flags dormant indicators from accounts type and SIC 99999 only", () => {
    const d1 = buildAccountsMeta(ltd({ accounts: { ...ltd().accounts, last_accounts: { made_up_to: "2026-03-31", type: "dormant" } } }), [], NOW);
    expect(d1.dormant.indicated).toBe(true);
    expect(d1.dormant.basis[0]).toMatch(/dormant company accounts/);
    const d2 = buildAccountsMeta(ltd({ sic_codes: ["99999"] }), [], NOW);
    expect(d2.dormant.indicated).toBe(true);
    expect(d2.dormant.basis).toEqual(["SIC code 99999 (dormant company)"]);
  });

  it("treats a newly formed company with no accounts as unavailable, not negative", () => {
    const m = buildAccountsMeta(
      { type: "ltd", date_of_creation: "2026-10-01", accounts: { next_due: "2028-07-01", overdue: false, accounting_reference_date: { day: "31", month: "10" } } },
      [],
      NOW
    );
    expect(m.availability).toBe("none_filed_yet");
    expect(m.latest_accounts).toBeNull();
    expect(m.dormant.indicated).toBeNull();
    expect(m.accounts_type).toBeNull();
    expect(m.statement).toMatch(/expected for a newly formed company/);
    expect(m.unavailable.map((u) => u.field)).toEqual(expect.arrayContaining(["latest_accounts", "accounts_type", "dormant"]));
    expect(m.next_accounts?.overdue).toBe(false);
  });

  it("reports overdue days when Companies House marks accounts overdue", () => {
    const m = buildAccountsMeta(ltd({ accounts: { ...ltd().accounts, next_due: "2026-11-16", overdue: true } }), [], NOW);
    expect(m.next_accounts).toMatchObject({ overdue: true, days_overdue: 30 });
  });

  it("is honest when there is no accounts information or no filing history", () => {
    const none = buildAccountsMeta({ type: "ltd" }, null, NOW);
    expect(none.availability).toBe("not_reported");
    expect(none.statement).toMatch(/not a negative finding/);
    expect(none.unavailable.find((u) => u.field === "filing_timing")?.reason).toMatch(/could not be loaded/);
    const noHistory = buildAccountsMeta(ltd(), null, NOW);
    expect(noHistory.latest_accounts?.filed_on).toBeNull();
    expect(noHistory.unavailable.some((u) => u.field === "latest_accounts.filed_on")).toBe(true);
  });
});

describe("accounts metadata in the risk API and UI", () => {
  it("is present, additive, and does not change the verdict", async () => {
    const { call, getJson, installMockFetch } = await import("./mock-ch");
    installMockFetch();
    const { body } = await getJson("/v1/company/risk?number=13508008");
    const b = body as any;
    expect(b.accounts).toBeTruthy();
    expect(["filed", "none_filed_yet", "not_reported"]).toContain(b.accounts.availability);
    expect(Array.isArray(b.accounts.display)).toBe(true);
    expect(b.accounts.statement).toBeTruthy();
    expect(b.accounts.unavailable.every((u: any) => u.field && u.reason)).toBe(true);
    expect(b.summary.plain_verdict).toMatch(/Financial position not assessed/);
    const page = await (await call("/company/13508008")).text();
    expect(page).toContain("<h2>Accounts information</h2>");
    expect(page).toContain("Not available means the information could not be determined");
  });

  it("is documented, with unavailable described as not negative", async () => {
    const { OPENAPI_SPEC } = await import("../src/openapi");
    const s = JSON.stringify(OPENAPI_SPEC);
    expect(s).toContain("unavailable is not a negative finding");
  });

  it("home page and client script render accounts information", async () => {
    const { HOME_HTML } = await import("../src/pages/home");
    const { APP_JS } = await import("../src/pages/app-js");
    expect(HOME_HTML).toContain('id="v-accounts"');
    expect(APP_JS).toContain("function accountsInfo(d)");
    expect(APP_JS).toContain("it is not a negative finding");
  });
});
