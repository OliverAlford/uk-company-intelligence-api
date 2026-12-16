/**
 * Accounts metadata derived only from the company profile and filing history
 * that the risk assessment has already loaded. It makes no extra upstream
 * calls and never reads figures from the accounts themselves.
 *
 * Every field that cannot be determined is null and is listed in
 * `unavailable` with a reason, so "not known" is never presented as a
 * negative finding. This block is descriptive and does not change the verdict.
 */

const DAY = 86_400_000;

export interface AccountsFilingTiming {
  filed_on: string;
  made_up_to: string | null;
  type_label: string | null;
  statutory_deadline: string | null;
  days_vs_deadline: number | null;
  timing: "on_time" | "after_deadline" | "unknown";
  reason?: string;
  transaction_id?: string;
}

export interface AccountsMeta {
  availability: "filed" | "none_filed_yet" | "not_reported";
  accounts_type: string | null;
  accounts_type_label: string | null;
  accounting_reference_date: string | null;
  latest_accounts: {
    made_up_to: string;
    period_start_on: string | null;
    age_days: number;
    age_months: number;
    filed_on: string | null;
  } | null;
  next_accounts: {
    due_on: string | null;
    period_end_on: string | null;
    overdue: boolean | null;
    days_overdue: number | null;
  } | null;
  dormant: { indicated: boolean | null; basis: string[] };
  filing_timing: {
    examined_accounts_filings: number;
    determinable: number;
    after_deadline: number;
    recent: AccountsFilingTiming[];
    basis: string;
  };
  unavailable: { field: string; reason: string }[];
  display: { label: string; value: string; tone: "info" | "unavailable" | "note" }[];
  statement: string;
}

const TYPE_LABELS: Record<string, string> = {
  full: "Full accounts",
  small: "Small company accounts",
  medium: "Medium company accounts",
  group: "Group accounts",
  dormant: "Dormant company accounts",
  "micro-entity": "Micro-entity accounts",
  "total-exemption-full": "Total exemption (full)",
  "total-exemption-small": "Total exemption (small)",
  "partial-exemption": "Partial exemption",
  "unaudited-abridged": "Unaudited abridged accounts",
  "audit-exemption-subsidiary": "Audit exemption (subsidiary)",
  "filing-exemption-subsidiary": "Filing exemption (subsidiary)",
  interim: "Interim accounts",
  initial: "Initial accounts",
  "accounts-type-not-available": "Not stated",
};

/** Filing-history descriptions look like `accounts-with-accounts-type-micro-entity`. */
function typeFromDescription(desc: unknown): string | null {
  if (typeof desc !== "string") return null;
  const m = /^accounts-with-accounts-type-(.+)$/.exec(desc);
  return m ? m[1] : null;
}

function normaliseType(t: unknown): string | null {
  if (typeof t !== "string" || !t || t === "null_type") return null;
  return t;
}

function parseDate(s: unknown): Date | null {
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}/.test(s)) return null;
  const d = new Date(s.slice(0, 10) + "T00:00:00Z");
  return isNaN(d.getTime()) ? null : d;
}

function iso(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function addMonths(d: Date, months: number): Date {
  const y = d.getUTCFullYear();
  const m = d.getUTCMonth() + months;
  const day = d.getUTCDate();
  const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m, Math.min(day, last)));
}

function diffDays(a: Date, b: Date): number {
  return Math.round((a.getTime() - b.getTime()) / DAY);
}

const NINE_MONTH_TYPES = new Set([
  "ltd",
  "private-unlimited",
  "private-limited-guarant-nsc",
  "private-limited-guarant-nsc-limited-exemption",
  "private-unlimited-nsc",
  "llp",
]);

/** Months allowed after the period end, or null where the rule is not supported. */
function deadlineMonths(companyType: unknown): number | null {
  if (typeof companyType !== "string") return null;
  if (NINE_MONTH_TYPES.has(companyType)) return 9;
  if (companyType === "plc") return 6;
  return null;
}

// Deadlines falling in this window were extended by temporary filing relief.
const RELIEF_START = new Date(Date.UTC(2020, 2, 27));
const RELIEF_END = new Date(Date.UTC(2021, 11, 31));

function timing(filing: any, company: any): AccountsFilingTiming {
  const filed = parseDate(filing.date);
  const madeUp = parseDate(filing.description_values?.made_up_date ?? filing.action_date);
  const typeKey = typeFromDescription(filing.description);
  const base: AccountsFilingTiming = {
    filed_on: filed ? iso(filed) : String(filing.date ?? ""),
    made_up_to: madeUp ? iso(madeUp) : null,
    type_label: typeKey ? TYPE_LABELS[typeKey] ?? typeKey : null,
    statutory_deadline: null,
    days_vs_deadline: null,
    timing: "unknown",
    ...(filing.transaction_id ? { transaction_id: String(filing.transaction_id) } : {}),
  };
  if (!filed || !madeUp) return { ...base, reason: "filing date or period end not stated" };
  const months = deadlineMonths(company?.type);
  if (months === null) return { ...base, reason: "deadline rule not supported for this company type" };
  const created = parseDate(company?.date_of_creation);
  if (created && madeUp.getTime() - created.getTime() <= 19 * 31 * DAY) {
    return { ...base, reason: "possible first accounts; different deadline rule, not computed" };
  }
  const deadline = addMonths(madeUp, months);
  if (deadline >= RELIEF_START && deadline <= RELIEF_END) {
    return { ...base, reason: "deadline fell in the 2020-21 temporary filing relief window, not computed" };
  }
  const days = diffDays(filed, deadline);
  return {
    ...base,
    statutory_deadline: iso(deadline),
    days_vs_deadline: days,
    timing: days > 0 ? "after_deadline" : "on_time",
  };
}

export function buildAccountsMeta(company: any, filings: any[] | null, now: Date): AccountsMeta {
  const acc = company?.accounts ?? null;
  const last = acc?.last_accounts ?? null;
  const unavailable: { field: string; reason: string }[] = [];

  const accountsFilings = (filings ?? [])
    .filter((f) => f?.category === "accounts" && (f.type === "AA" || typeFromDescription(f.description) !== null))
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));

  const madeUp = parseDate(last?.made_up_to);
  const profileType = normaliseType(last?.type);
  const latestFilingType = accountsFilings.length ? typeFromDescription(accountsFilings[0].description) : null;
  const accountsType = profileType ?? latestFilingType;

  let availability: AccountsMeta["availability"];
  if (madeUp) availability = "filed";
  else if (acc && (acc.next_due || acc.next_accounts)) availability = "none_filed_yet";
  else availability = "not_reported";

  if (availability === "not_reported") {
    unavailable.push({ field: "accounts", reason: "Companies House does not report accounts information for this company" });
  }

  let latestAccounts: AccountsMeta["latest_accounts"] = null;
  if (madeUp) {
    const ageDays = Math.max(0, diffDays(now, madeUp));
    const sameFiling = accountsFilings.find((f) => {
      const m = parseDate(f.description_values?.made_up_date ?? f.action_date);
      return m && iso(m) === iso(madeUp);
    });
    const filedOn = sameFiling ? parseDate(sameFiling.date) : null;
    if (!sameFiling) {
      unavailable.push({ field: "latest_accounts.filed_on", reason: "filing not within the most recent filings examined" });
    }
    latestAccounts = {
      made_up_to: iso(madeUp),
      period_start_on: parseDate(last?.period_start_on) ? iso(parseDate(last.period_start_on)!) : null,
      age_days: ageDays,
      age_months: Math.floor(ageDays / 30.4375),
      filed_on: filedOn ? iso(filedOn) : null,
    };
  } else if (availability === "none_filed_yet") {
    unavailable.push({ field: "latest_accounts", reason: "No accounts recorded as filed yet" });
  }

  if (!accountsType) {
    unavailable.push({ field: "accounts_type", reason: availability === "filed" ? "type not stated by Companies House" : "no accounts filed to classify" });
  }

  let nextAccounts: AccountsMeta["next_accounts"] = null;
  if (acc && (acc.next_due || acc.next_accounts)) {
    const due = parseDate(acc.next_due ?? acc.next_accounts?.due_on);
    const overdue = typeof acc.overdue === "boolean" ? acc.overdue : typeof acc.next_accounts?.overdue === "boolean" ? acc.next_accounts.overdue : null;
    nextAccounts = {
      due_on: due ? iso(due) : null,
      period_end_on: parseDate(acc.next_made_up_to ?? acc.next_accounts?.period_end_on) ? iso(parseDate(acc.next_made_up_to ?? acc.next_accounts?.period_end_on)!) : null,
      overdue,
      days_overdue: overdue === true && due ? Math.max(0, diffDays(now, due)) : null,
    };
    if (overdue === null) unavailable.push({ field: "next_accounts.overdue", reason: "overdue flag not reported" });
  } else if (availability !== "not_reported") {
    unavailable.push({ field: "next_accounts", reason: "no next accounts due date reported" });
  }

  const sic: string[] = Array.isArray(company?.sic_codes) ? company.sic_codes : [];
  const basis: string[] = [];
  if (accountsType === "dormant") basis.push("latest accounts are dormant company accounts");
  if (sic.includes("99999")) basis.push("SIC code 99999 (dormant company)");
  const dormant: AccountsMeta["dormant"] = {
    indicated: basis.length ? true : accountsType ? false : null,
    basis,
  };
  if (dormant.indicated === null) unavailable.push({ field: "dormant", reason: "no accounts type available to assess" });

  const recent = accountsFilings.slice(0, 5).map((f) => timing(f, company));
  const determinable = recent.filter((r) => r.timing !== "unknown").length;
  const afterDeadline = recent.filter((r) => r.timing === "after_deadline").length;
  if (filings === null) {
    unavailable.push({ field: "filing_timing", reason: "filing history could not be loaded" });
  } else if (recent.length === 0) {
    unavailable.push({ field: "filing_timing", reason: "no accounts filings within the most recent filings examined" });
  } else if (determinable === 0) {
    unavailable.push({ field: "filing_timing", reason: "deadline could not be determined for the examined filings" });
  }

  const statement =
    availability === "filed" && latestAccounts
      ? `Latest accounts made up to ${latestAccounts.made_up_to} (${latestAccounts.age_months} months ago)${accountsType ? `, type: ${TYPE_LABELS[accountsType] ?? accountsType}` : ""}. Figures in the accounts are not analysed.`
      : availability === "none_filed_yet"
      ? (() => {
          const created = parseDate(company?.date_of_creation);
          const recent = created ? diffDays(now, created) < 21 * 31 : false;
          return recent
            ? "No accounts recorded as filed yet. That is expected for a newly formed company before its first deadline."
            : "No filed accounts are recorded in the company profile. Check the filing history at source.";
        })()
      : "Accounts information is not reported by Companies House for this company. That is not a negative finding.";

  const ard = acc?.accounting_reference_date;
  const meta: Omit<AccountsMeta, "display"> = {
    availability,
    accounts_type: accountsType,
    accounts_type_label: accountsType ? TYPE_LABELS[accountsType] ?? accountsType : null,
    accounting_reference_date: ard && ard.day && ard.month ? `${Number(ard.day)}/${Number(ard.month)}` : null,
    latest_accounts: latestAccounts,
    next_accounts: nextAccounts,
    dormant,
    filing_timing: {
      examined_accounts_filings: accountsFilings.length,
      determinable,
      after_deadline: afterDeadline,
      recent,
      basis:
        "Standard deadline: 9 months after the period end for private companies and LLPs, 6 months for public companies. Companies House extensions are not visible in public data. Only the most recent 100 filings are examined.",
    },
    unavailable,
    statement,
  };
  return { ...meta, display: accountsDisplay(meta) };
}

function accountsDisplay(m: Omit<AccountsMeta, "display">): AccountsMeta["display"] {
  const rows: AccountsMeta["display"] = [];
  const un = (label: string, value: string) => rows.push({ label, value, tone: "unavailable" });
  const info = (label: string, value: string) => rows.push({ label, value, tone: "info" });
  const uf = (f: string) => m.unavailable.find((u) => u.field === f)?.reason;

  if (m.latest_accounts) {
    info("Latest accounts", `made up to ${m.latest_accounts.made_up_to} (${m.latest_accounts.age_months} months ago)${m.latest_accounts.filed_on ? `, filed ${m.latest_accounts.filed_on}` : ""}`);
  } else {
    un("Latest accounts", uf("latest_accounts") ?? uf("accounts") ?? "not available");
  }
  if (m.accounts_type_label) info("Accounts type", m.accounts_type_label);
  else un("Accounts type", uf("accounts_type") ?? "not available");

  if (m.next_accounts?.due_on) {
    info(
      "Next accounts due",
      `${m.next_accounts.due_on}${m.next_accounts.overdue === true ? ` (overdue by ${m.next_accounts.days_overdue ?? "?"} days)` : m.next_accounts.overdue === false ? " (not overdue)" : ""}`
    );
  } else {
    un("Next accounts due", uf("next_accounts") ?? uf("accounts") ?? "not available");
  }

  if (m.dormant.indicated === true) info("Dormant indicator", `present: ${m.dormant.basis.join("; ")}`);
  else if (m.dormant.indicated === false) info("Dormant indicator", "none found");
  else un("Dormant indicator", uf("dormant") ?? "not available");

  const ft = m.filing_timing;
  if (ft.determinable > 0) {
    info(
      "Filing timing",
      ft.after_deadline === 0
        ? `last ${ft.determinable} accounts filing${ft.determinable === 1 ? "" : "s"} with a determinable deadline made on or before the standard deadline`
        : `${ft.after_deadline} of the last ${ft.determinable} accounts filings with a determinable deadline made after the standard deadline`
    );
  } else {
    un("Filing timing", uf("filing_timing") ?? "not available");
  }
  return rows;
}
