import type { CompaniesHouse } from "../lib/companies-house";

export interface Ctx {
  url: URL;
  ch: CompaniesHouse;
  now: Date;
  /** Validated company number for company-scoped routes. */
  number: string;
}

export type Handler = (ctx: Ctx) => Promise<Response>;
