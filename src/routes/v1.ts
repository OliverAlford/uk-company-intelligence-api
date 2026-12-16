// GET /v1/company/risk: one evidence-linked counterparty verdict.
// GET /v1/company/changes: material register/filing changes since a date.
// Both use 2-4 Companies House calls and the same load helpers.

import { changesDigestFingerprint, digestChanges, parseSince } from "../lib/changes";
import { errorJson, json } from "../lib/http";
import { loadCharges, loadFilings, requireProfile } from "../lib/load";
import { loadRiskVerdict, RISK_DISCLAIMER } from "../lib/risk-verdict";
import type { Ctx } from "./context";

export const DISCLAIMER = RISK_DISCLAIMER;

export async function companyRisk(ctx: Ctx) {
  const payload = await loadRiskVerdict(ctx.ch, ctx.number, ctx.now);
  return json({
    api_version: "1",
    generated_at: ctx.now.toISOString(),
    ...payload,
    disclaimer: DISCLAIMER,
  });
}

export async function companyChanges(ctx: Ctx) {
  const parsed = parseSince(ctx.url.searchParams.get("since"), ctx.now);
  if ("error" in parsed) {
    return errorJson(400, "invalid_since", parsed.error, { docs: "/openapi.json" });
  }
  const n = ctx.number;
  const company = await requireProfile(ctx.ch, n);
  const [f, charges] = await Promise.all([loadFilings(ctx.ch, n), loadCharges(ctx.ch, company, n)]);
  const digest = digestChanges({
    company,
    filings: f ? f.items : null,
    filings_total: f ? f.total : null,
    charges: charges ? { items: charges.items } : null,
    since: parsed.since,
    now: ctx.now,
  });

  const by_severity = { critical: 0, high: 0, medium: 0, info: 0 };
  for (const c of digest.changes) by_severity[c.severity]++;

  const etag = changesDigestFingerprint(digest.changes, parsed.since);
  const inm = ctx.request?.headers.get("If-None-Match");
  if (inm) {
    const matched = inm.split(",").map((s) => s.trim()).includes(etag);
    if (matched) {
      return new Response(null, {
        status: 304,
        headers: {
          ETag: etag,
          "Cache-Control": "private, max-age=30",
        },
      });
    }
  }

  return json(
    {
      api_version: "1",
      generated_at: ctx.now.toISOString(),
      company: {
        company_number: company.company_number,
        company_name: company.company_name,
        company_status: company.company_status,
        company_status_detail: company.company_status_detail ?? null,
      },
      since: parsed.since,
      window: { from: parsed.since, to: ctx.now.toISOString().slice(0, 10) },
      changes: digest.changes,
      summary: { total: digest.changes.length, by_severity },
      digest_etag: etag,
      coverage: {
        ...digest.coverage,
        not_covered: [
          "Filed accounts figures are not analysed",
          "Director and PSC networks across other companies are not analysed",
          "County Court Judgments, sanctions and adverse media are not covered",
        ],
        upstream_calls: ctx.ch.calls,
        cache_hits: ctx.ch.cacheHits,
      },
      disclaimer: DISCLAIMER,
    },
    200,
    {
      ETag: etag,
      "Cache-Control": "private, max-age=30",
    }
  );
}
