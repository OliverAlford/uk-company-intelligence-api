// Material-change digest for GET /v1/company/changes.
// Ranks filings and register facts since a given date. Does not invent
// scores; it lists evidence-backed events monitoring agents can poll.

export type ChangeSeverity = "critical" | "high" | "medium" | "info";

export interface ChangeItem {
  code: string;
  severity: ChangeSeverity;
  title: string;
  detail: string;
  /** Why this event is material for a counterparty gate (polling agents). */
  why_material: string;
  observed_on: string | null;
  evidence: Array<Record<string, unknown>>;
}

const SEVERITY_RANK: Record<ChangeSeverity, number> = {
  critical: 0,
  high: 1,
  medium: 2,
  info: 3,
};

function onOrAfter(date: string | null | undefined, since: string): boolean {
  if (!date) return false;
  return String(date).slice(0, 10) >= since.slice(0, 10);
}

function filingEvidence(f: any) {
  return {
    source: "filing-history",
    date: f.date ?? null,
    description: f.description,
    transaction_id: f.transaction_id,
    category: f.category,
  };
}

function item(
  code: string,
  severity: ChangeSeverity,
  title: string,
  detail: string,
  why_material: string,
  observed_on: string | null,
  evidence: Array<Record<string, unknown>>
): ChangeItem {
  return { code, severity, title, detail, why_material, observed_on, evidence };
}

function classifyFiling(f: any): ChangeItem | null {
  const desc = String(f.description || "");
  const cat = String(f.category || "");
  const date = f.date ?? null;
  const ev = [filingEvidence(f)];

  if (cat === "insolvency" || desc.startsWith("liquidation-") || desc.includes("winding-up")) {
    return item(
      "insolvency_step",
      "critical",
      "Insolvency filing",
      desc || "Insolvency-category filing on the register",
      "Insolvency steps can invalidate a counterparty commitment; escalate before proceeding.",
      date,
      ev
    );
  }
  if (desc.includes("administration") || desc.startsWith("appointment-of-administrator")) {
    return item(
      "administration_step",
      "critical",
      "Administration filing",
      desc,
      "Administration means the company is under insolvency protection — not a normal trading counterparty.",
      date,
      ev
    );
  }
  if (desc.includes("receivership") || desc.includes("administrative-receiver")) {
    return item(
      "receivership_step",
      "critical",
      "Receivership filing",
      desc,
      "Receivership signals secured-creditor control — treat as severe counterparty risk.",
      date,
      ev
    );
  }
  if (desc.startsWith("gazette-notice-compulsory") || desc.includes("compulsory-strike-off")) {
    return item(
      "compulsory_strike_off_notice",
      "high",
      "Compulsory strike-off Gazette notice",
      desc,
      "Compulsory strike-off can end the company without voluntary wind-down — gate new exposure.",
      date,
      ev
    );
  }
  if (desc.startsWith("gazette-notice-voluntary") || desc.includes("voluntary-strike-off") || desc.startsWith("application-to-strike-off")) {
    return item(
      "voluntary_strike_off",
      "high",
      "Voluntary strike-off activity",
      desc,
      "Strike-off activity means the company may soon leave the register.",
      date,
      ev
    );
  }
  if (desc.startsWith("termination-director")) {
    return item(
      "director_termination",
      "medium",
      "Director resignation/termination",
      desc,
      "Director churn can signal control or governance change worth reviewing.",
      date,
      ev
    );
  }
  if (desc.startsWith("appointment-director") || (cat === "officers" && desc.startsWith("appointment"))) {
    return item(
      "director_appointment",
      "medium",
      "Director appointment",
      desc,
      "New directors change who can bind the company.",
      date,
      ev
    );
  }
  if (desc.startsWith("change-registered-office-address")) {
    return item(
      "registered_office_change",
      "medium",
      "Registered office address changed",
      desc,
      "Office moves are often material for KYB and correspondence risk.",
      date,
      ev
    );
  }
  if (cat === "change-of-name" || desc.startsWith("change-of-name")) {
    return item(
      "name_change",
      "medium",
      "Company name changed",
      desc,
      "Name changes break naive string matching and can mask identity shifts.",
      date,
      ev
    );
  }
  if (cat === "persons-with-significant-control" || desc.includes("psc") || desc.includes("significant-control")) {
    return item(
      "control_change",
      "medium",
      "Persons with significant control change",
      desc,
      "PSC changes alter beneficial ownership — relevant for KYB gates.",
      date,
      ev
    );
  }
  if (desc.includes("accounts") && (desc.includes("overdue") || desc.includes("late"))) {
    return item(
      "late_accounts_filing",
      "high",
      "Late or overdue accounts filing signal",
      desc,
      "Late accounts are a compliance red flag for onboarding and ongoing monitoring.",
      date,
      ev
    );
  }
  return null;
}

export interface ChangesInput {
  company: any;
  filings: any[] | null;
  /** Total filing-history results reported by CH when available. */
  filings_total?: number | null;
  charges: { items: any[] } | null;
  since: string;
  now: Date;
}

export function digestChanges(input: ChangesInput): {
  changes: ChangeItem[];
  coverage: {
    filings_examined: number;
    filings_total_available: number | null;
    filings_window_truncated: boolean;
    charges_examined: number;
    not_checked: string[];
    profile_overdue_signals: "current_register_state";
    poll_hint: string;
  };
} {
  const changes: ChangeItem[] = [];
  const not_checked: string[] = [];
  const since = input.since.slice(0, 10);

  let filingsExamined = 0;
  let filingsTotal: number | null = input.filings_total ?? null;
  let filingsTruncated = false;
  if (input.filings == null) {
    not_checked.push("Filing history could not be retrieved");
  } else {
    filingsExamined = input.filings.length;
    if (filingsTotal != null && filingsExamined < filingsTotal) filingsTruncated = true;
    // CH page size for this Worker is 100 — treat a full page as possibly truncated when total unknown.
    if (filingsExamined >= 100 && (filingsTotal == null || filingsTotal > filingsExamined)) {
      filingsTruncated = true;
    }
    if (filingsTruncated) {
      not_checked.push(
        "Filing history may be truncated to the newest ~100 items — older material events in the window can be missing"
      );
    }
    for (const f of input.filings) {
      if (!onOrAfter(f.date, since)) continue;
      const item = classifyFiling(f);
      if (item) changes.push(item);
    }
  }

  let chargesExamined = 0;
  if (input.charges == null) {
    not_checked.push("Charges could not be retrieved");
  } else {
    chargesExamined = input.charges.items.length;
    for (const c of input.charges.items) {
      const created = c.created_on || c.delivered_on;
      if (!onOrAfter(created, since)) continue;
      const outstanding = c.status === "outstanding" || c.status === "part-satisfied";
      changes.push(
        item(
          outstanding ? "new_outstanding_charge" : "new_charge",
          outstanding ? "medium" : "info",
          outstanding ? "New outstanding charge registered" : "New charge registered",
          outstanding
            ? "Secured lending registered against the company in the window."
            : "A charge was filed in the window (satisfied or other status).",
          outstanding
            ? "Outstanding charges increase secured-creditor exposure for counterparties."
            : "New charges are worth noting even when satisfied.",
          created ? String(created).slice(0, 10) : null,
          [
            {
              source: "charges",
              date: created ?? null,
              status: c.status,
              value: c.persons_entitled?.map((p: any) => p.name).join(", "),
            },
          ]
        )
      );
    }
  }

  const company = input.company;
  const status = String(company?.company_status || "").toLowerCase();
  if (status === "administration" || status === "in administration") {
    changes.push(
      item(
        "register_status_administration",
        "critical",
        "Company is in administration",
        "Register status reports administration.",
        "Administration is a severe register state — do not treat as a healthy counterparty.",
        null,
        [{ source: "company-profile", field: "company_status", value: company.company_status }]
      )
    );
  }
  if (status.includes("receiver")) {
    changes.push(
      item(
        "register_status_receivership",
        "critical",
        "Company is in receivership",
        "Register status reports receivership.",
        "Receivership is a severe register state — escalate before any commitment.",
        null,
        [{ source: "company-profile", field: "company_status", value: company.company_status }]
      )
    );
  }
  if (company?.accounts?.overdue === true) {
    changes.push(
      item(
        "accounts_overdue",
        "high",
        "Accounts overdue on the register",
        "Company profile reports overdue accounts.",
        "Overdue accounts are a current compliance failure on the register (not dated to the since window).",
        company.accounts?.next_due ?? null,
        [{ source: "company-profile", field: "accounts.overdue", value: true }]
      )
    );
  }
  if (company?.confirmation_statement?.overdue === true) {
    changes.push(
      item(
        "confirmation_statement_overdue",
        "medium",
        "Confirmation statement overdue",
        "Company profile reports an overdue confirmation statement.",
        "Overdue confirmation statements are a current compliance signal on the profile.",
        company.confirmation_statement?.next_due ?? null,
        [{ source: "company-profile", field: "confirmation_statement.overdue", value: true }]
      )
    );
  }
  if (String(company?.company_status_detail || "").includes("strike-off")) {
    changes.push(
      item(
        "strike_off_status",
        "high",
        "Strike-off status detail on profile",
        String(company.company_status_detail),
        "Strike-off detail on the profile means the company may leave the register soon.",
        null,
        [
          {
            source: "company-profile",
            field: "company_status_detail",
            value: company.company_status_detail,
          },
        ]
      )
    );
  }

  changes.sort((a, b) => {
    const sr = SEVERITY_RANK[a.severity] - SEVERITY_RANK[b.severity];
    if (sr !== 0) return sr;
    return String(b.observed_on || "").localeCompare(String(a.observed_on || ""));
  });

  return {
    changes,
    coverage: {
      filings_examined: filingsExamined,
      filings_total_available: filingsTotal,
      filings_window_truncated: filingsTruncated,
      charges_examined: chargesExamined,
      not_checked,
      profile_overdue_signals: "current_register_state",
      poll_hint:
        "Poll daily or after onboarding; there are no webhooks in beta. Max lookback 730 days (default since = last 90 days).",
    },
  };
}

/** Stable fingerprint for poll clients (If-None-Match / skip reprocessing). */
export function changesDigestFingerprint(changes: ChangeItem[], since: string): string {
  const parts = changes.map((c) => `${c.code}|${c.severity}|${c.observed_on || ""}|${c.title}`);
  const raw = `${since}|${parts.join(";")}`;
  let h = 2166136261;
  for (let i = 0; i < raw.length; i++) {
    h ^= raw.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `W/"chg-${(h >>> 0).toString(16)}-${changes.length.toString(16)}"`;
}

/** Parse `since=YYYY-MM-DD`. Returns null if invalid. */
export function parseSince(raw: string | null, now: Date): { since: string } | { error: string } {
  if (!raw || !raw.trim()) {
    const d = new Date(now.getTime() - 90 * 86_400_000);
    return { since: d.toISOString().slice(0, 10) };
  }
  const s = raw.trim().slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) {
    return { error: "since must be an ISO date YYYY-MM-DD" };
  }
  const t = Date.parse(`${s}T00:00:00Z`);
  if (Number.isNaN(t)) return { error: "since is not a valid date" };
  if (t > now.getTime()) return { error: "since cannot be in the future" };
  const maxAgeDays = 730;
  if (now.getTime() - t > maxAgeDays * 86_400_000) {
    return { error: `since cannot be more than ${maxAgeDays} days ago` };
  }
  return { since: s };
}
