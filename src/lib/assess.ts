// THE single assessment function. Every endpoint that returns a score, risk,
// recommendation, decision, verdict, traffic light, red flags or strengths
// gets them from assess(). Do not add scoring logic anywhere else.
//
// Principles (unchanged from the original product, now enforced everywhere):
// - Missing data is never a pass: checks are passed true | false | null.
// - A company that is not active on the register gets score null
//   ("not assessed"), never Low risk and never Proceed.
// - This is register and filing-compliance risk from Companies House public
//   data. It is not a credit score and not financial advice.

export const INSOLVENCY_PROCESS_STATUSES = [
  "liquidation",
  "receivership",
  "administration",
  "voluntary-arrangement",
  "insolvency-proceedings",
];
export const CLOSED_STATUSES = ["dissolved", "closed", "converted-closed", "removed"];

export type Severity = "critical" | "high" | "medium" | "info";
export type RegisterCategory = "active" | "insolvency_process" | "closed" | "other";

export interface Evidence {
  source: string; // Companies House resource the fact came from
  field?: string;
  value?: unknown;
  date?: string | null;
  description?: string;
  transaction_id?: string;
}

export interface Flag {
  code: string;
  severity: Severity;
  title: string;
  detail: string;
  observed_on: string | null;
  evidence: Evidence[];
}

export interface Check {
  id: string;
  passed: boolean | null;
  detail: string;
}

/** Facts gathered by a route. `undefined` = not fetched for this route; `null` = fetch failed. */
export interface Facts {
  company: any;
  insolvency:
    | { checked: true; cases: any[]; source: "insolvency_endpoint" | "profile_flag" }
    | { checked: false; reason: string };
  filings?: any[] | null;
  charges?: { items: any[]; source: "charges_endpoint" | "profile_flag" } | null;
  officers?: any[] | null;
}

export interface Assessment {
  register: { status: string; status_detail: string | null; category: RegisterCategory };
  score: number | null;
  score_available: boolean;
  risk: "Low" | "Medium" | "High" | "Not assessed";
  risk_level: string;
  recommendation: "Proceed" | "Review" | "Investigate" | "Not applicable";
  confidence: "High" | "Medium" | "Low";
  traffic_light: "Green" | "Amber" | "Red" | "Grey";
  headline: string;
  basis: string;
  checks: Check[];
  checks_checked: number;
  checks_total: number;
  checks_not_checked: number;
  reasons: string[];
  flags: Flag[];
  concern: "low" | "elevated" | "high" | "severe" | "not_trading" | "not_assessed";
  action: "standard_checks" | "review" | "escalate";
  alerts: string[];
  redflags: string[];
  strengths: string[];
  coverage: { checked: string[]; not_checked: { check: string; reason: string }[] };
}

export const THRESHOLDS = { low: 90, medium: 70 } as const;

const DAY = 86_400_000;

export function categoriseStatus(status: string | undefined): RegisterCategory {
  if (status === "active") return "active";
  if (status && INSOLVENCY_PROCESS_STATUSES.includes(status)) return "insolvency_process";
  if (status && CLOSED_STATUSES.includes(status)) return "closed";
  return "other";
}

export function companyAgeYears(dateOfCreation: string | undefined, now: Date): number | null {
  if (!dateOfCreation) return null;
  const created = new Date(dateOfCreation);
  if (isNaN(created.getTime())) return null;
  let years = now.getUTCFullYear() - created.getUTCFullYear();
  const before =
    now.getUTCMonth() < created.getUTCMonth() ||
    (now.getUTCMonth() === created.getUTCMonth() && now.getUTCDate() < created.getUTCDate());
  if (before) years--;
  return years;
}

function within(date: string | undefined, now: Date, days: number): boolean {
  if (!date) return false;
  const t = new Date(date).getTime();
  return !isNaN(t) && now.getTime() - t <= days * DAY && t <= now.getTime() + DAY;
}

function filingEvidence(f: any): Evidence {
  return {
    source: "filing-history",
    date: f.date ?? null,
    description: f.description,
    transaction_id: f.transaction_id,
  };
}

// Filing-history description slugs used by Companies House.
const DISCONTINUANCE_RE = /(brought-up-to-date|discontinu|withdraw|suspended)/;

export function assess(f: Facts, now: Date = new Date()): Assessment {
  const c = f.company || {};
  const status: string = c.company_status ?? "unknown";
  const statusDetail: string | null = c.company_status_detail ?? null;
  const category = categoriseStatus(status);
  const registerActive = category === "active";
  const overdueAccounts = c.accounts?.overdue === true;
  const overdueStatement = c.confirmation_statement?.overdue === true;
  const everLiquidated = c.has_been_liquidated === true;
  const strikeOffProposed = statusDetail === "active-proposal-to-strike-off";
  const insolvencyChecked = f.insolvency.checked;
  const cases = f.insolvency.checked ? f.insolvency.cases : [];
  const insolvencyFound = insolvencyChecked && cases.length > 0;

  // ---------------- scored checks (profile + insolvency only) ----------------
  const checks: Check[] = [
    {
      id: "status",
      passed: registerActive,
      detail: registerActive ? "Active on the Companies House register" : `Register status is ${status}`,
    },
    {
      id: "strike_off_proposal",
      passed: !strikeOffProposed,
      detail: strikeOffProposed
        ? "Companies House shows an active proposal to strike the company off the register"
        : "No proposal to strike off shown on the register",
    },
    {
      id: "insolvency",
      passed: insolvencyChecked ? !insolvencyFound : null,
      detail: !insolvencyChecked
        ? "Insolvency records could not be checked"
        : insolvencyFound
        ? `${cases.length} insolvency case(s) on record`
        : "No insolvency cases on record",
    },
    {
      id: "liquidation",
      passed: !(category === "insolvency_process" || everLiquidated),
      detail:
        category === "insolvency_process"
          ? `Register status is ${status}`
          : everLiquidated
          ? "Companies House records a liquidation in this company's history"
          : "No liquidation in the Companies House record",
    },
    {
      id: "accounts",
      passed: !overdueAccounts,
      detail: overdueAccounts ? "Accounts are overdue" : "Accounts not overdue",
    },
    {
      id: "confirmation_statement",
      passed: !overdueStatement,
      detail: overdueStatement ? "Confirmation statement is overdue" : "Confirmation statement not overdue",
    },
  ];
  const passed = checks.filter((x) => x.passed === true).length;
  const notChecked = checks.filter((x) => x.passed === null).length;
  const checked = checks.length - notChecked;

  // ---------------- evidence-linked flags ----------------
  const flags: Flag[] = [];
  const add = (fl: Flag) => flags.push(fl);
  const profileEv = (field: string, value: unknown): Evidence => ({ source: "company-profile", field, value });

  if (category === "insolvency_process") {
    add({
      code: "in_insolvency_process",
      severity: "critical",
      title: `Company is in ${status}`,
      detail: `The register status is ${status}, a formal insolvency process.`,
      observed_on: null,
      evidence: [profileEv("company_status", status)],
    });
  } else if (category === "closed") {
    add({
      code: "register_closed",
      severity: "critical",
      title: `Company is ${status}`,
      detail: `The register status is ${status}; the company no longer exists as an active legal entity.`,
      observed_on: c.date_of_cessation ?? null,
      evidence: [profileEv("company_status", status)],
    });
  } else if (category === "other") {
    add({
      code: "register_status_unusual",
      severity: "high",
      title: `Register status is ${status}`,
      detail: "The register status is not 'active'; no compliance score is produced.",
      observed_on: null,
      evidence: [profileEv("company_status", status)],
    });
  }
  if (strikeOffProposed) {
    add({
      code: "proposal_to_strike_off",
      severity: "critical",
      title: "Proposal to strike off",
      detail: "Companies House shows the company as active with a proposal to strike it off the register.",
      observed_on: null,
      evidence: [profileEv("company_status_detail", statusDetail)],
    });
  }
  if (insolvencyFound) {
    const latest = cases
      .flatMap((k: any) => (Array.isArray(k.dates) ? k.dates.map((d: any) => d.date) : []))
      .filter(Boolean)
      .sort()
      .pop();
    add({
      code: "insolvency_cases",
      severity: registerActive ? "high" : "critical",
      title: `${cases.length} insolvency case(s) on record`,
      detail: cases
        .map((k: any) => k.type)
        .filter(Boolean)
        .join(", ") || "Insolvency case(s) recorded at Companies House",
      observed_on: latest ?? null,
      evidence: [{ source: f.insolvency.checked ? f.insolvency.source : "insolvency", field: "cases", value: cases.length }],
    });
  }
  if (everLiquidated && category !== "insolvency_process") {
    add({
      code: "historic_liquidation",
      severity: "medium",
      title: "Liquidation in company history",
      detail: "has_been_liquidated is true. This is historical and can remain true after a concluded liquidation.",
      observed_on: null,
      evidence: [profileEv("has_been_liquidated", true)],
    });
  }
  if (registerActive && overdueAccounts) {
    add({
      code: "accounts_overdue",
      severity: "high",
      title: "Accounts overdue",
      detail: `Accounts were due ${c.accounts?.next_due ?? "on an earlier date"} and are recorded as overdue.`,
      observed_on: c.accounts?.next_due ?? null,
      evidence: [profileEv("accounts.overdue", true)],
    });
  }
  if (registerActive && overdueStatement) {
    add({
      code: "confirmation_statement_overdue",
      severity: "medium",
      title: "Confirmation statement overdue",
      detail: `The confirmation statement was due ${c.confirmation_statement?.next_due ?? "on an earlier date"}.`,
      observed_on: c.confirmation_statement?.next_due ?? null,
      evidence: [profileEv("confirmation_statement.overdue", true)],
    });
  }
  const age = companyAgeYears(c.date_of_creation, now);
  if (registerActive && c.date_of_creation && within(c.date_of_creation, now, 365)) {
    add({
      code: "newly_incorporated",
      severity: "medium",
      title: "Incorporated less than 12 months ago",
      detail: `Incorporated on ${c.date_of_creation}; limited filing history.`,
      observed_on: c.date_of_creation,
      evidence: [profileEv("date_of_creation", c.date_of_creation)],
    });
  }

  // Filing-history signals (only when the route fetched filings)
  const filings = Array.isArray(f.filings) ? f.filings : null;
  if (filings) {
    const sorted = [...filings].sort((a, b) => String(b.date).localeCompare(String(a.date)));
    const discontinuedAfter = (date: string) =>
      sorted.some((x) => String(x.date) >= date && DISCONTINUANCE_RE.test(String(x.description || "")));

    const compulsory = sorted.find((x) => String(x.description || "").startsWith("gazette-notice-compulsory"));
    if (compulsory && registerActive && within(compulsory.date, now, 365)) {
      const discontinued = discontinuedAfter(compulsory.date);
      add({
        code: discontinued ? "compulsory_strike_off_discontinued" : "compulsory_strike_off_notice",
        severity: discontinued ? "info" : "critical",
        title: discontinued
          ? "Compulsory strike-off notice, later discontinued"
          : "First Gazette notice for compulsory strike-off",
        detail: discontinued
          ? "A compulsory strike-off notice was published and a later filing shows the action discontinued."
          : "Companies House published a notice that the company may be struck off, usually for failing to file.",
        observed_on: compulsory.date ?? null,
        evidence: [filingEvidence(compulsory)],
      });
    }
    const voluntary = sorted.find(
      (x) =>
        String(x.description || "").startsWith("gazette-notice-voluntary") ||
        String(x.description || "") === "dissolution-application-strike-off-company"
    );
    if (voluntary && registerActive && within(voluntary.date, now, 365) && !discontinuedAfter(voluntary.date)) {
      add({
        code: "voluntary_strike_off_application",
        severity: "high",
        title: "Application to strike off (voluntary dissolution)",
        detail: "The company has applied to be struck off and dissolved.",
        observed_on: voluntary.date ?? null,
        evidence: [filingEvidence(voluntary)],
      });
    }
    const insolvencyFilings = sorted.filter(
      (x) => x.category === "insolvency" || String(x.description || "").startsWith("liquidation-")
    );
    const recentInsolvency = insolvencyFilings.filter((x) => within(x.date, now, 365));
    if (recentInsolvency.length && registerActive) {
      add({
        code: "recent_insolvency_filings",
        severity: "high",
        title: `${recentInsolvency.length} insolvency filing(s) in the last 12 months`,
        detail: "Insolvency-category filings were made in the last 12 months.",
        observed_on: recentInsolvency[0].date ?? null,
        evidence: recentInsolvency.slice(0, 5).map(filingEvidence),
      });
    }
    const dirTerms = sorted.filter(
      (x) => String(x.description || "").startsWith("termination-director") && within(x.date, now, 365)
    );
    if (registerActive && dirTerms.length >= 3) {
      add({
        code: "director_churn",
        severity: "medium",
        title: `${dirTerms.length} director resignations/terminations in 12 months`,
        detail: "Several directors left within a year.",
        observed_on: dirTerms[0].date ?? null,
        evidence: dirTerms.slice(0, 5).map(filingEvidence),
      });
    }
    const roChanges = sorted.filter(
      (x) => String(x.description || "").startsWith("change-registered-office-address") && within(x.date, now, 365)
    );
    if (registerActive && roChanges.length >= 2) {
      add({
        code: "registered_office_churn",
        severity: "medium",
        title: `Registered office changed ${roChanges.length} times in 12 months`,
        detail: "Frequent registered office changes.",
        observed_on: roChanges[0].date ?? null,
        evidence: roChanges.slice(0, 5).map(filingEvidence),
      });
    }
    const nameChange = sorted.find(
      (x) => (x.category === "change-of-name" || String(x.description || "").startsWith("change-of-name")) && within(x.date, now, 365)
    );
    if (registerActive && nameChange) {
      add({
        code: "recent_name_change",
        severity: "medium",
        title: "Company name changed in the last 12 months",
        detail: "A recent change of name was filed.",
        observed_on: nameChange.date ?? null,
        evidence: [filingEvidence(nameChange)],
      });
    }
  }

  // For a company already in an insolvency process, attach the latest
  // insolvency filings (e.g. winding-up order) as evidence and date.
  if (category === "insolvency_process" && filings) {
    const ins = [...filings]
      .filter((x) => x.category === "insolvency" || String(x.description || "").startsWith("liquidation-"))
      .sort((a, b) => String(b.date).localeCompare(String(a.date)));
    const fl = flags.find((x) => x.code === "in_insolvency_process");
    if (fl && ins.length) {
      fl.observed_on = ins[0].date ?? null;
      fl.evidence.push(...ins.slice(0, 3).map(filingEvidence));
    }
  }

  if (f.charges && Array.isArray(f.charges.items)) {
    const outstanding = f.charges.items.filter((x: any) => x.status === "outstanding" || x.status === "part-satisfied");
    if (outstanding.length) {
      add({
        code: "outstanding_charges",
        severity: "info",
        title: `${outstanding.length} outstanding charge(s)`,
        detail: "Secured lending registered against the company. Common and not adverse on its own.",
        observed_on: null,
        evidence: [{ source: "charges", field: "status", value: outstanding.length }],
      });
    }
    const recent = f.charges.items.filter((x: any) => within(x.created_on || x.delivered_on, now, 365));
    if (recent.length) {
      add({
        code: "new_charge_recent",
        severity: "info",
        title: `${recent.length} charge(s) created in the last 12 months`,
        detail: "New secured lending was registered recently.",
        observed_on: recent[0].created_on ?? recent[0].delivered_on ?? null,
        evidence: recent.slice(0, 5).map((x: any) => ({
          source: "charges",
          date: x.created_on ?? x.delivered_on ?? null,
          description: x.classification?.description,
          value: x.persons_entitled?.map((p: any) => p.name).join(", "),
        })),
      });
    }
  }

  let currentDirectors = 0;
  let resignedDirectors = 0;
  if (Array.isArray(f.officers)) {
    for (const o of f.officers) {
      if (o.officer_role !== "director") continue;
      if (o.resigned_on) resignedDirectors++;
      else currentDirectors++;
    }
    if (registerActive && currentDirectors > 0 && resignedDirectors / currentDirectors > 3) {
      add({
        code: "high_director_turnover",
        severity: "medium",
        title: "High historic director turnover",
        detail: `${resignedDirectors} former vs ${currentDirectors} current directors on the officer list examined.`,
        observed_on: null,
        evidence: [{ source: "officers", field: "resigned_on", value: resignedDirectors }],
      });
    }
  }

  // ---------------- score, risk, recommendation ----------------
  const hasCritical = flags.some((x) => x.severity === "critical");
  const hasHigh = flags.some((x) => x.severity === "high");
  const hasMedium = flags.some((x) => x.severity === "medium");

  const score = registerActive && checked > 0 ? Math.round((passed / checked) * 100) : null;
  let risk: Assessment["risk"] = "Not assessed";
  if (score !== null) {
    risk = score >= THRESHOLDS.low ? "Low" : score >= THRESHOLDS.medium ? "Medium" : "High";
    // A critical finding forces High regardless of the score.
    if (hasCritical) risk = "High";
  }
  const recommendation: Assessment["recommendation"] =
    risk === "Low" ? "Proceed" : risk === "Medium" ? "Review" : risk === "High" ? "Investigate" : "Not applicable";
  const confidence: Assessment["confidence"] = score === null ? "Low" : notChecked === 0 ? "High" : "Medium";
  const traffic_light: Assessment["traffic_light"] =
    risk === "Low" ? "Green" : risk === "Medium" ? "Amber" : risk === "High" ? "Red" : "Grey";

  let concern: Assessment["concern"];
  if (category === "closed") concern = "not_trading";
  else if (category === "insolvency_process") concern = "severe";
  else if (category === "other") concern = "not_assessed";
  else if (hasCritical) concern = "severe";
  else if (hasHigh) concern = "high";
  else if (hasMedium) concern = "elevated";
  else concern = "low";
  const action0: Assessment["action"] =
    concern === "low" ? "standard_checks" : concern === "elevated" || concern === "not_assessed" ? "review" : "escalate";

  const headline =
    category === "closed"
      ? `Not assessed: company is ${status}`
      : category === "insolvency_process"
      ? `Not assessed: company is in ${status}`
      : category === "other"
      ? `Not assessed: register status is ${status}`
      : risk === "Low"
      ? "Low filing risk"
      : risk === "Medium"
      ? "Moderate filing risk"
      : "High filing risk";

  const basis = registerActive
    ? "Based on Companies House register status, insolvency records and filing compliance. Critical findings force High risk. Not a credit assessment and not financial advice."
    : `No filing compliance score is produced for a company whose register status is ${status}. The checks below record what the register shows.`;

  // ---------------- legacy text lists ----------------
  const alerts: string[] = [];
  if (overdueAccounts) alerts.push("Accounts are overdue");
  if (overdueStatement) alerts.push("Confirmation statement is overdue");
  if (!registerActive) alerts.push(`Company is not active on the register (status: ${status})`);
  if (strikeOffProposed) alerts.push("Proposal to strike off is shown on the register");
  if (insolvencyFound) alerts.push(`Insolvency cases on record: ${cases.length}`);
  if (everLiquidated) alerts.push("Liquidation recorded in the company history");
  if (!insolvencyChecked) alerts.push("Insolvency records could not be checked");
  for (const fl of flags) {
    if (
      [
        "compulsory_strike_off_notice",
        "voluntary_strike_off_application",
        "recent_insolvency_filings",
        "director_churn",
        "registered_office_churn",
        "recent_name_change",
      ].includes(fl.code)
    )
      alerts.push(fl.title);
  }
  if (alerts.length === 0) alerts.push("No current alerts");

  const redflags: string[] = [];
  if (!registerActive) redflags.push(`Company status is ${status}`);
  if (insolvencyFound) redflags.push(`${cases.length} insolvency case(s) found`);
  if (overdueAccounts) redflags.push("Accounts are overdue");
  if (overdueStatement) redflags.push("Confirmation statement is overdue");
  if (everLiquidated) redflags.push("Historic liquidation recorded");
  for (const fl of flags) {
    if (
      [
        "proposal_to_strike_off",
        "compulsory_strike_off_notice",
        "voluntary_strike_off_application",
        "recent_insolvency_filings",
        "director_churn",
        "registered_office_churn",
        "recent_name_change",
      ].includes(fl.code)
    )
      redflags.push(fl.title);
    if (fl.code === "high_director_turnover") redflags.push("High director turnover");
  }
  if (!insolvencyChecked) redflags.push("Insolvency records could not be checked");

  // Strengths only describe trading companies; a liquidated or dissolved
  // company does not get "filings up to date" style reassurance.
  const strengths: string[] = [];
  if (registerActive) {
    if (score === 100 && !hasCritical) strengths.push("All filing compliance checks passed");
    strengths.push("Active on the Companies House register");
    if (!overdueAccounts) strengths.push("Accounts filings are up to date");
    if (!overdueStatement) strengths.push("Confirmation statements are up to date");
    if (!everLiquidated && insolvencyChecked && !insolvencyFound) strengths.push("No insolvency or liquidation history recorded");
    if (age !== null && age >= 10) strengths.push(`Incorporated ${age} years ago`);
  }

  const coverage = {
    checked: [
      "register_status",
      "strike_off_proposal",
      "overdue_accounts",
      "overdue_confirmation_statement",
      "liquidation_history",
      ...(insolvencyChecked ? ["insolvency_cases"] : []),
      ...(filings ? ["filing_history_last_100"] : []),
      ...(f.charges ? ["charges"] : []),
      ...(Array.isArray(f.officers) ? ["officers_first_page"] : []),
    ],
    not_checked: [
      ...(!insolvencyChecked ? [{ check: "insolvency_cases", reason: f.insolvency.checked ? "" : f.insolvency.reason }] : []),
      ...(f.filings === null ? [{ check: "filing_history", reason: "Companies House filing history could not be retrieved" }] : []),
      ...(f.charges === null ? [{ check: "charges", reason: "Companies House charges could not be retrieved" }] : []),
      ...(f.officers === null ? [{ check: "officers", reason: "Companies House officers could not be retrieved" }] : []),
    ],
  };

  // Incomplete data never yields "standard checks only".
  let action = action0;
  if (action === "standard_checks" && (notChecked > 0 || coverage.not_checked.length > 0 || risk !== "Low")) action = "review";

  return {
    register: { status, status_detail: statusDetail, category },
    score,
    score_available: score !== null,
    risk,
    risk_level: score !== null ? `${risk} Risk` : `Not assessed - register status is ${status}`,
    recommendation,
    confidence,
    traffic_light,
    headline,
    basis,
    checks,
    checks_checked: checked,
    checks_total: checks.length,
    checks_not_checked: notChecked,
    reasons: checks.map((x) => `${x.passed === null ? "Not checked" : x.passed ? "Pass" : "Fail"}: ${x.detail}`),
    flags,
    concern,
    action,
    alerts,
    redflags,
    strengths,
    coverage,
  };
}

/** Legacy `health` object shape used by /health, /analysis and /report. */
export function healthView(a: Assessment) {
  return {
    score: a.score,
    score_available: a.score_available,
    risk: a.risk,
    risk_level: a.risk_level,
    recommendation: a.recommendation,
    confidence: a.confidence,
    register_category: a.register.category,
    checks_checked: a.checks_checked,
    checks_total: a.checks_total,
    checks_not_checked: a.checks_not_checked,
    basis: a.basis,
    checks: a.checks,
    reasons: a.reasons,
  };
}
