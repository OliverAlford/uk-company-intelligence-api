// Material-change digest for GET /v1/company/changes.
// Ranks filings and register facts since a given date. Does not invent
// scores; it lists evidence-backed events monitoring agents can poll.

export type ChangeSeverity = "critical" | "high" | "medium" | "info";

export interface ChangeItem {
  code: string;
  severity: ChangeSeverity;
  title: string;
  detail: string;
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

function classifyFiling(f: any): ChangeItem | null {
  const desc = String(f.description || "");
  const cat = String(f.category || "");
  const date = f.date ?? null;

  if (cat === "insolvency" || desc.startsWith("liquidation-")) {
    return {
      code: "insolvency_step",
      severity: "critical",
      title: "Insolvency filing",
      detail: desc || "Insolvency-category filing on the register",
      observed_on: date,
      evidence: [filingEvidence(f)],
    };
  }
  if (desc.startsWith("gazette-notice-compulsory") || desc.includes("compulsory-strike-off")) {
    return {
      code: "compulsory_strike_off_notice",
      severity: "high",
      title: "Compulsory strike-off Gazette notice",
      detail: desc,
      observed_on: date,
      evidence: [filingEvidence(f)],
    };
  }
  if (desc.startsWith("gazette-notice-voluntary") || desc.includes("voluntary-strike-off") || desc.startsWith("application-to-strike-off")) {
    return {
      code: "voluntary_strike_off",
      severity: "high",
      title: "Voluntary strike-off activity",
      detail: desc,
      observed_on: date,
      evidence: [filingEvidence(f)],
    };
  }
  if (desc.startsWith("termination-director")) {
    return {
      code: "director_termination",
      severity: "medium",
      title: "Director resignation/termination",
      detail: desc,
      observed_on: date,
      evidence: [filingEvidence(f)],
    };
  }
  if (desc.startsWith("appointment-director") || (cat === "officers" && desc.startsWith("appointment"))) {
    return {
      code: "director_appointment",
      severity: "medium",
      title: "Director appointment",
      detail: desc,
      observed_on: date,
      evidence: [filingEvidence(f)],
    };
  }
  if (desc.startsWith("change-registered-office-address")) {
    return {
      code: "registered_office_change",
      severity: "medium",
      title: "Registered office address changed",
      detail: desc,
      observed_on: date,
      evidence: [filingEvidence(f)],
    };
  }
  if (cat === "change-of-name" || desc.startsWith("change-of-name")) {
    return {
      code: "name_change",
      severity: "medium",
      title: "Company name changed",
      detail: desc,
      observed_on: date,
      evidence: [filingEvidence(f)],
    };
  }
  if (cat === "persons-with-significant-control" || desc.includes("psc") || desc.includes("significant-control")) {
    return {
      code: "control_change",
      severity: "medium",
      title: "Persons with significant control change",
      detail: desc,
      observed_on: date,
      evidence: [filingEvidence(f)],
    };
  }
  if (desc.includes("accounts") && (desc.includes("overdue") || desc.includes("late"))) {
    return {
      code: "late_accounts_filing",
      severity: "high",
      title: "Late or overdue accounts filing signal",
      detail: desc,
      observed_on: date,
      evidence: [filingEvidence(f)],
    };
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
      changes.push({
        code: outstanding ? "new_outstanding_charge" : "new_charge",
        severity: outstanding ? "medium" : "info",
        title: outstanding ? "New outstanding charge registered" : "New charge registered",
        detail: outstanding
          ? "Secured lending registered against the company in the window."
          : "A charge was filed in the window (satisfied or other status).",
        observed_on: created ? String(created).slice(0, 10) : null,
        evidence: [
          {
            source: "charges",
            date: created ?? null,
            status: c.status,
            value: c.persons_entitled?.map((p: any) => p.name).join(", "),
          },
        ],
      });
    }
  }

  const company = input.company;
  if (company?.accounts?.overdue === true) {
    changes.push({
      code: "accounts_overdue",
      severity: "high",
      title: "Accounts overdue on the register",
      detail: "Company profile reports overdue accounts.",
      observed_on: company.accounts?.next_due ?? null,
      evidence: [{ source: "company-profile", field: "accounts.overdue", value: true }],
    });
  }
  if (company?.confirmation_statement?.overdue === true) {
    changes.push({
      code: "confirmation_statement_overdue",
      severity: "medium",
      title: "Confirmation statement overdue",
      detail: "Company profile reports an overdue confirmation statement.",
      observed_on: company.confirmation_statement?.next_due ?? null,
      evidence: [{ source: "company-profile", field: "confirmation_statement.overdue", value: true }],
    });
  }
  if (String(company?.company_status_detail || "").includes("strike-off")) {
    changes.push({
      code: "strike_off_status",
      severity: "high",
      title: "Strike-off status detail on profile",
      detail: String(company.company_status_detail),
      observed_on: null,
      evidence: [
        {
          source: "company-profile",
          field: "company_status_detail",
          value: company.company_status_detail,
        },
      ],
    });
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
