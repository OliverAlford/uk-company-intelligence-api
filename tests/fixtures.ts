// Companies House fixtures shared by tests and the local demo server.
export const NOW = new Date();
const daysAgo = (d: number) => new Date(NOW.getTime() - d * 86_400_000).toISOString().slice(0, 10);

export const PROFILES: Record<string, any> = {
  "00445790": {
    company_name: "TESCO PLC",
    company_number: "00445790",
    company_status: "active",
    type: "plc",
    date_of_creation: "1947-11-27",
    jurisdiction: "england-wales",
    sic_codes: ["47110"],
    has_insolvency_history: false,
    has_been_liquidated: false,
    has_charges: true,
    accounts: { overdue: false, next_due: "2027-08-31" },
    confirmation_statement: { overdue: false, next_due: "2027-06-15" },
    registered_office_address: { address_line_1: "Tesco House", locality: "Welwyn Garden City", postal_code: "AL7 1GA" },
  },
  "03977902": {
    company_name: "GOOGLE UK LIMITED",
    company_number: "03977902",
    company_status: "active",
    type: "ltd",
    date_of_creation: "2000-04-20",
    jurisdiction: "england-wales",
    sic_codes: ["82990"],
    has_insolvency_history: false,
    has_charges: false,
    accounts: { overdue: false, next_due: "2027-09-30" },
    confirmation_statement: { overdue: false, next_due: "2027-05-04" },
    previous_company_names: [{ name: "LAW 2138 LIMITED" }],
  },
  "13508008": {
    company_name: "GLOBAL AIRLINES LTD",
    company_number: "13508008",
    company_status: "liquidation",
    type: "ltd",
    date_of_creation: "2021-07-13",
    jurisdiction: "england-wales",
    has_insolvency_history: true,
    has_been_liquidated: false,
    has_charges: false,
    can_file: true,
    accounts: { overdue: false, next_due: "2027-04-30" },
    confirmation_statement: { overdue: true, next_due: "2026-11-24" },
  },
  "06481087": {
    company_name: "DISSOLVED EXAMPLE LIMITED",
    company_number: "06481087",
    company_status: "dissolved",
    type: "ltd",
    date_of_creation: "2008-01-23",
    date_of_cessation: "2011-01-25",
    has_insolvency_history: false,
    accounts: { overdue: false },
    confirmation_statement: { overdue: false },
  },
  "12345678": {
    company_name: "STRIKE RISK LTD",
    company_number: "12345678",
    company_status: "active",
    company_status_detail: "active-proposal-to-strike-off",
    type: "ltd",
    date_of_creation: "2019-03-01",
    has_insolvency_history: false,
    has_charges: false,
    accounts: { overdue: true, next_due: daysAgo(120) },
    confirmation_statement: { overdue: false },
  },
  "87654321": {
    company_name: "LATE FILER LTD",
    company_number: "87654321",
    company_status: "active",
    type: "ltd",
    date_of_creation: "2015-05-05",
    has_insolvency_history: false,
    has_charges: false,
    accounts: { overdue: true, next_due: daysAgo(40) },
    confirmation_statement: { overdue: false },
  },
  "11111111": {
    company_name: '<img src=x onerror="alert(1)">EVIL & CO',
    company_number: "11111111",
    company_status: "active",
    type: "ltd",
    date_of_creation: "2018-01-01",
    has_insolvency_history: false,
    has_charges: false,
    accounts: { overdue: false },
    confirmation_statement: { overdue: false },
  },
  "22222222": {
    company_name: "CHURN EXAMPLE LTD",
    company_number: "22222222",
    company_status: "active",
    type: "ltd",
    date_of_creation: "2016-06-01",
    jurisdiction: "england-wales",
    has_insolvency_history: false,
    has_charges: false,
    accounts: { overdue: false, next_due: "2027-06-01" },
    confirmation_statement: { overdue: false, next_due: "2027-06-01" },
  },
};

const FILINGS: Record<string, any[]> = {
  "00445790": [
    { date: daysAgo(100), category: "accounts", description: "accounts-with-accounts-type-group", transaction_id: "T1" },
    { date: daysAgo(200), category: "confirmation-statement", description: "confirmation-statement-with-no-updates" },
  ],
  "13508008": [
    { date: daysAgo(0), category: "insolvency", description: "liquidation-compulsory-appointment-liquidator", transaction_id: "L2" },
    { date: daysAgo(0), category: "insolvency", description: "liquidation-compulsory-winding-up-order", transaction_id: "L1" },
    { date: daysAgo(200), category: "officers", description: "termination-director-company-with-name-termination-date" },
    { date: daysAgo(200), category: "officers", description: "termination-director-company-with-name-termination-date" },
    { date: daysAgo(250), category: "officers", description: "termination-director-company-with-name-termination-date" },
  ],
  "06481087": [
    { date: "2011-01-25", category: "gazette", description: "gazette-dissolved-voluntary" },
    { date: "2010-10-12", category: "gazette", description: "gazette-notice-voluntary" },
  ],
  "12345678": [{ date: daysAgo(20), category: "gazette", description: "gazette-notice-compulsory", transaction_id: "G1" }],
  "22222222": [
    { date: daysAgo(30), category: "officers", description: "termination-director-company-with-name-termination-date", transaction_id: "D1" },
    { date: daysAgo(60), category: "officers", description: "termination-director-company-with-name-termination-date", transaction_id: "D2" },
    { date: daysAgo(90), category: "officers", description: "termination-director-company-with-name-termination-date", transaction_id: "D3" },
    { date: daysAgo(40), category: "address", description: "change-registered-office-address", transaction_id: "A1" },
    { date: daysAgo(100), category: "address", description: "change-registered-office-address", transaction_id: "A2" },
  ],
};

const INSOLVENCY: Record<string, any> = {
  "13508008": { cases: [{ type: "compulsory-liquidation", number: 1, dates: [{ type: "wound-up-on", date: daysAgo(0) }] }] },
};

const CHARGES: Record<string, any> = {
  "00445790": { items: [{ status: "fully-satisfied", created_on: "2001-01-01" }, { status: "outstanding", created_on: daysAgo(90), persons_entitled: [{ name: "BANK PLC" }] }], total_count: 2 },
};

const OFFICERS: Record<string, any> = {
  "00445790": {
    total_results: 2,
    items: [
      { name: "SMITH, Jane", officer_role: "director", appointed_on: "2018-09-24" },
      { name: "JONES, Bob", officer_role: "director", appointed_on: "2010-01-01", resigned_on: "2015-01-01" },
    ],
  },
};

export type Mode = "normal" | "rate_limited" | "server_error" | "filings_rate_limited" | "filings_error" | "auth_error" | "timeout";

export const upstream: { paths: string[]; mode: Mode; signals?: number } = { paths: [], mode: "normal" };

function respond(status: number, body: unknown, extraHeaders: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...extraHeaders },
  });
}


export async function mockChFetch(input: any, init?: RequestInit): Promise<Response> {
    const url = new URL(typeof input === "string" ? input : input.url);
    if (url.origin !== "https://api.company-information.service.gov.uk") throw new Error("unexpected host " + url.origin);
    const path = url.pathname;
    upstream.paths.push(path + url.search);
    if (upstream.mode === "timeout") {
      upstream.signals = (upstream.signals || 0) + (init?.signal ? 1 : 0);
      throw new DOMException("The operation timed out.", "TimeoutError");
    }
    if (upstream.mode === "rate_limited") return respond(429, {}, { "Retry-After": "90" });
    if (upstream.mode === "server_error") return respond(500, {});
    if (upstream.mode === "auth_error") return respond(401, { error: "Invalid Authorization" });
    if (path === "/search/companies") {
      return respond(200, { total_results: 1, items: [{ title: "TESCO PLC", company_number: "00445790", company_status: "active" }] });
    }
    const m = path.match(/^\/company\/([A-Z0-9]{8})(\/[a-z-]+)?$/);
    if (!m) return respond(404, {});
    const [, n, sub] = m;
    if (!PROFILES[n]) return respond(404, {});
    if (!sub) return respond(200, PROFILES[n]);
    if (sub === "/filing-history") {
      if (upstream.mode === "filings_rate_limited") return respond(429, {}, { "Retry-After": "45" });
      if (upstream.mode === "filings_error") return respond(503, {});
      const items = FILINGS[n] ?? [];
      return respond(200, { items, total_results: items.length });
    }
    if (sub === "/insolvency") return INSOLVENCY[n] ? respond(200, INSOLVENCY[n]) : respond(404, {});
    if (sub === "/charges") return CHARGES[n] ? respond(200, CHARGES[n]) : respond(404, {});
    if (sub === "/officers") return respond(200, OFFICERS[n] ?? { items: [], total_results: 0 });
    if (sub === "/persons-with-significant-control") return respond(200, { items: [], total_results: 0 });
    return respond(404, {});
}
