// Presentation layer for flags: why a finding matters and where to verify it.
// Purely additive; assess() remains the only place that decides severity.

import type { Flag } from "./assess";
import { CH_PUBLIC } from "./companies-house";

const WHY: Record<string, string> = {
  in_insolvency_process:
    "A formal insolvency process means creditors' claims are being handled by an appointed officeholder. New contracts and credit with this company can carry a high risk of non-payment.",
  register_closed:
    "A closed or dissolved company has ceased to exist as a legal entity, so it cannot be held to new obligations.",
  register_status_unusual:
    "An unusual register status needs a manual look before relying on the company.",
  proposal_to_strike_off:
    "Companies House has started the process to remove the company from the register, which usually follows missed filings or the company having stopped trading.",
  voluntary_strike_off_application:
    "The company has applied to be struck off, which normally means its directors intend to close it.",
  insolvency_cases:
    "Insolvency cases on the register show formal procedures involving this company, past or present.",
  historic_liquidation:
    "A past liquidation is a historic distress event worth understanding, even if the company is now active.",
  recent_insolvency_filings:
    "Recent insolvency-related filings suggest a process may be starting or progressing.",
  accounts_overdue:
    "Overdue accounts mean the company is late with a legal duty and the latest financial position is not publicly up to date.",
  confirmation_statement_overdue:
    "A late confirmation statement means the company has not confirmed its public details are correct, and persistent lateness can lead to strike-off.",
  newly_incorporated:
    "Very new companies have little filing history, so there is less public evidence either way.",
  director_churn:
    "Many director changes in a short period can indicate instability or a change of control.",
  high_director_turnover:
    "A high number of departed directors compared with current ones can indicate instability.",
  registered_office_churn:
    "Frequent changes of registered office can indicate instability or an effort to avoid correspondence.",
  recent_name_change:
    "A recent name change can make it harder to link the company to its earlier trading history.",
  outstanding_charges:
    "Outstanding charges show that lenders hold security over company assets, which affects what is left for unsecured creditors.",
  new_charge_recent:
    "A newly registered charge shows recent secured borrowing.",
};

export interface FlagSource {
  label: string;
  url: string;
}

export type ExplainedFlag = Flag & {
  why_it_matters: string;
  sources: FlagSource[];
};

const PAGE: Record<string, [string, string]> = {
  "company-profile": ["", "Company on the register"],
  "filing-history": ["/filing-history", "Filing history"],
  insolvency: ["/insolvency", "Insolvency record"],
  charges: ["/charges", "Charges"],
  charges_endpoint: ["/charges", "Charges"],
  insolvency_endpoint: ["/insolvency", "Insolvency record"],
  officers: ["/officers", "Officers"],
};

export function flagSources(flag: Flag, number: string): FlagSource[] {
  const out: FlagSource[] = [];
  const seen = new Set<string>();
  const add = (label: string, url: string) => {
    if (!seen.has(url)) {
      seen.add(url);
      out.push({ label, url });
    }
  };
  const base = `${CH_PUBLIC}/company/${encodeURIComponent(number)}`;
  for (const e of flag.evidence) {
    if (e.source === "filing-history" && e.transaction_id) {
      add(
        `Filing${e.date ? ` of ${e.date}` : ""}${e.description ? `: ${e.description.replace(/-/g, " ")}` : ""}`,
        `${base}/filing-history/${encodeURIComponent(e.transaction_id)}/document?format=pdf&download=0`
      );
      continue;
    }
    const p = PAGE[e.source];
    if (p) add(p[1], base + p[0]);
  }
  return out;
}

export function explainFlag(flag: Flag, number: string): ExplainedFlag {
  return {
    ...flag,
    why_it_matters:
      WHY[flag.code] ?? "This finding comes from the Companies House register and should be reviewed alongside the evidence shown.",
    sources: flagSources(flag, number),
  };
}

export const explainedCodes = Object.keys(WHY);
