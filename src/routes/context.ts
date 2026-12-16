import type { CompaniesHouse } from "../lib/companies-house";

export interface Ctx {
  url: URL;
  ch: CompaniesHouse;
  now: Date;
  /** Validated company number for company-scoped routes. */
  number: string;
  /** Original request (optional) for conditional GETs such as If-None-Match. */
  request?: Request;
}

export type Handler = (ctx: Ctx) => Promise<Response>;
