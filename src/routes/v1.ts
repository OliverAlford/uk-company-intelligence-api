// GET /v1/company/risk: one evidence-linked counterparty verdict.
// GET /v1/company/changes: material register/filing changes since a date.
// Both use 2-4 Companies House calls and the same load helpers.

import { changesDigestFingerprint, digestChanges, parseSince } from "../lib/changes";
import { concernDirection } from "../lib/concern";
import { errorJson, json } from "../lib/http";
import { loadCharges, loadFilings, requireProfile } from "../lib/load";
import { loadRiskVerdictBundle, RISK_DISCLAIMER } from "../lib/risk-verdict";
import type { Ctx } from "./context";

export const DISCLAIMER = RISK_DISCLAIMER;

const PRIOR_CONCERNS = new Set([
  "low",
  "elevated",
  "high",
  "severe",
  "not_trading",
  "not_assessed",
]);

/** Stateless client-supplied baseline compare (no server history). */
export function parsePriorConcern(raw: string | null): string | null {
  if (raw == null || raw === "") return null;
  const v = raw.trim().toLowerCase();
  return PRIOR_CONCERNS.has(v) ? v : null;
}

function truthyParam(raw: string | null): boolean {
  if (raw == null || raw === "") return false;
  const v = raw.trim().toLowerCase();
  return v === "1" || v === "true" || v === "yes";
}

export async function companyRisk(ctx: Ctx) {
  const priorRaw = ctx.url.searchParams.get("prior_concern");
  if (priorRaw != null && priorRaw !== "" && parsePriorConcern(priorRaw) == null) {
    return errorJson(
      400,
      "invalid_prior_concern",
      "prior_concern must be one of: low, elevated, high, severe, not_trading, not_assessed.",
      { allowed: [...PRIOR_CONCERNS] }
    );
  }
  const prior = parsePriorConcern(priorRaw);
  const includeChanges = truthyParam(ctx.url.searchParams.get("include_changes"));
  const sinceParam = ctx.url.searchParams.get("since");

  let sinceForDigest: string | null = null;
  if (includeChanges || sinceParam) {
    const parsed = parseSince(sinceParam, ctx.now);
    if ("error" in parsed) {
      return errorJson(400, "invalid_since", parsed.error, { docs: "/openapi.json" });
    }
    sinceForDigest = parsed.since;
  }

  const bundle = await loadRiskVerdictBundle(ctx.ch, ctx.number, ctx.now);
  const payload = bundle.payload;
  const current = payload.verdict.concern;

  const snapshot = {
    concern: current,
    action: payload.verdict.action,
    generated_at: ctx.now.toISOString(),
    note: "Store concern and pass as prior_concern on the next poll — this API does not keep history.",
  };

  let concern_delta: Record<string, unknown> | undefined;
  if (prior) {
    const direction = concernDirection(prior, current);
    const changed = prior !== current;
    const why = changed
      ? payload.flags
          .filter((f) => f.severity === "critical" || f.severity === "high" || f.severity === "medium")
          .slice(0, 3)
          .map((f) => f.title)
      : [];
    concern_delta = {
      prior,
      current,
      changed,
      direction,
      why,
      note: "Client-supplied baseline only — this API does not store historical verdicts.",
    };
  }

  let material_changes: unknown = undefined;
  let changes_summary: unknown = undefined;
  if (sinceForDigest) {
    const digest = digestChanges({
      company: bundle.company,
      filings: bundle.filings ? bundle.filings.items : null,
      filings_total: bundle.filings ? bundle.filings.total : null,
      charges: bundle.charges,
      since: sinceForDigest,
      now: ctx.now,
    });
    const capped = digest.changes.slice(0, 10);
    material_changes = capped;
    const by_severity = { critical: 0, high: 0, medium: 0, info: 0 };
    for (const c of digest.changes) by_severity[c.severity]++;
    const by_follow_up = { escalate: 0, review: 0, monitor: 0, note: 0 };
    for (const c of digest.changes) by_follow_up[c.recommended_follow_up]++;
    changes_summary = {
      since: sinceForDigest,
      total: digest.changes.length,
      returned: capped.length,
      by_severity,
      by_follow_up,
      note: "Attached from the same CH load as this risk verdict (no extra upstream calls). Cap 10 rows; full digest via GET /v1/company/changes.",
    };
  }

  return json(
    {
      api_version: "1",
      generated_at: ctx.now.toISOString(),
      ...payload,
      snapshot,
      ...(concern_delta ? { concern_delta } : {}),
      ...(material_changes
        ? { material_changes, changes_summary }
        : {}),
      disclaimer: DISCLAIMER,
    },
    200,
    {
      // Query-varying (prior_concern / include_changes / since) — avoid shared CDN masking new params.
      "Cache-Control": "private, max-age=60",
    }
  );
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
  const by_follow_up = { escalate: 0, review: 0, monitor: 0, note: 0 };
  const by_category: Record<string, number> = {};
  for (const c of digest.changes) {
    by_severity[c.severity]++;
    by_follow_up[c.recommended_follow_up]++;
    by_category[c.category] = (by_category[c.category] || 0) + 1;
  }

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
      summary: { total: digest.changes.length, by_severity, by_follow_up, by_category },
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
