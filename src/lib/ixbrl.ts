/**
 * Inline XBRL (iXBRL) balance-sheet extractor for UK accounts filed at Companies House.
 *
 * Technical spike. Not wired into any endpoint. Design rules:
 *  - Figures are "as filed": values are taken from tagged facts only, never estimated.
 *  - Profit and revenue are not extracted and never inferred.
 *  - Anything ambiguous or inconsistent is rejected and reported, not guessed.
 *  - Currency must resolve to iso4217:GBP; period dates and units are preserved.
 *  - The document must identify the expected company number.
 *
 * Pure string processing, no DOM, so it runs in a Worker.
 */

export const MAX_DOCUMENT_CHARS = 8_000_000;

export type MetricId =
  | "net_assets"
  | "equity"
  | "fixed_assets"
  | "current_assets"
  | "net_current_assets"
  | "total_assets_less_current_liabilities"
  | "creditors_within_one_year"
  | "creditors_after_one_year"
  | "cash"
  | "employees";

interface MetricDef {
  id: MetricId;
  tag: string;
  /** Required dimensions on the fact's context: none, or a single maturity member. */
  member: null | "WithinOneYear" | "AfterOneYear";
  kind: "instant" | "duration";
  unit: "GBP" | "count";
  nonNegative?: boolean;
}

export const METRICS: MetricDef[] = [
  { id: "net_assets", tag: "NetAssetsLiabilities", member: null, kind: "instant", unit: "GBP" },
  { id: "equity", tag: "Equity", member: null, kind: "instant", unit: "GBP" },
  { id: "fixed_assets", tag: "FixedAssets", member: null, kind: "instant", unit: "GBP" },
  { id: "current_assets", tag: "CurrentAssets", member: null, kind: "instant", unit: "GBP", nonNegative: true },
  { id: "net_current_assets", tag: "NetCurrentAssetsLiabilities", member: null, kind: "instant", unit: "GBP" },
  {
    id: "total_assets_less_current_liabilities",
    tag: "TotalAssetsLessCurrentLiabilities",
    member: null,
    kind: "instant",
    unit: "GBP",
  },
  { id: "creditors_within_one_year", tag: "Creditors", member: "WithinOneYear", kind: "instant", unit: "GBP", nonNegative: true },
  { id: "creditors_after_one_year", tag: "Creditors", member: "AfterOneYear", kind: "instant", unit: "GBP", nonNegative: true },
  { id: "cash", tag: "CashBankOnHand", member: null, kind: "instant", unit: "GBP", nonNegative: true },
  { id: "employees", tag: "AverageNumberEmployeesDuringPeriod", member: null, kind: "duration", unit: "count", nonNegative: true },
];

export interface Figure {
  value: number;
  unit: "GBP" | "count";
  period_end: string;
  period_start: string | null;
  tag: string;
  decimals: number | null;
}

export interface Rejection {
  metric: MetricId | "document";
  period_end: string | null;
  reason: string;
}

export interface ConsistencyCheck {
  id: string;
  period_end: string;
  status: "passed" | "failed";
  detail: string;
}

export interface Comparison {
  valid: boolean;
  reason?: string;
  current_period_end: string;
  prior_period_end: string;
  days_between: number;
  annual: boolean;
  changes: Partial<Record<MetricId, { current: number; prior: number; absolute: number; percent: number | null }>>;
}

export type ExtractResult =
  | { ok: false; reason: string; detail?: string }
  | {
      ok: true;
      basis: "as_filed";
      currency: "GBP";
      company_number: string;
      entity_name: string | null;
      period_end: string;
      prior_period_end: string | null;
      dormant_declared: boolean | null;
      figures: Partial<Record<MetricId, { current: Figure | null; prior: Figure | null }>>;
      comparison: Comparison | null;
      checks: ConsistencyCheck[];
      rejected: Rejection[];
      not_extracted: string[];
    };

interface Ctx {
  start: string | null;
  end: string;
  instant: boolean;
  dims: Record<string, string>;
  scheme: string | null;
  identifier: string | null;
}

const NOT_EXTRACTED = ["turnover", "profit_or_loss", "operating_profit", "total_assets", "net_debt"];

const ATTR_RE = /([\w:.-]+)\s*=\s*"([^"]*)"/g;

function attrs(s: string): Record<string, string> {
  const out: Record<string, string> = {};
  ATTR_RE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = ATTR_RE.exec(s))) out[m[1]] = m[2];
  return out;
}

const local = (q: string) => q.slice(q.lastIndexOf(":") + 1).trim();
const stripTags = (s: string) => s.replace(/<[^>]*>/g, "");

function parseContexts(html: string): Map<string, Ctx> {
  const out = new Map<string, Ctx>();
  const re = /<(?:\w+:)?context\b([^>]*)>([\s\S]*?)<\/(?:\w+:)?context>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const id = attrs(m[1]).id;
    if (!id) continue;
    const body = m[2];
    const instant = /<(?:\w+:)?instant>\s*(\d{4}-\d{2}-\d{2})\s*</i.exec(body);
    const start = /<(?:\w+:)?startDate>\s*(\d{4}-\d{2}-\d{2})\s*</i.exec(body);
    const end = /<(?:\w+:)?endDate>\s*(\d{4}-\d{2}-\d{2})\s*</i.exec(body);
    const ident = /<(?:\w+:)?identifier\b([^>]*)>\s*([^<\s]*)\s*</i.exec(body);
    const dims: Record<string, string> = {};
    const dm = /<\w+:explicitMember\b([^>]*)>([^<]*)</gi;
    let d: RegExpExecArray | null;
    const typed = /<\w+:typedMember\b/i.test(body);
    while ((d = dm.exec(body))) dims[local(attrs(d[1]).dimension ?? "")] = local(d[2]);
    if (typed) dims.__typed = "1";
    if (instant) out.set(id, { start: null, end: instant[1], instant: true, dims, scheme: ident ? attrs(ident[1]).scheme ?? null : null, identifier: ident ? ident[2] : null });
    else if (end) out.set(id, { start: start ? start[1] : null, end: end[1], instant: false, dims, scheme: ident ? attrs(ident[1]).scheme ?? null : null, identifier: ident ? ident[2] : null });
  }
  return out;
}

function parseUnits(html: string): Map<string, string> {
  const out = new Map<string, string>();
  const re = /<(?:\w+:)?unit\b([^>]*)>([\s\S]*?)<\/(?:\w+:)?unit>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const id = attrs(m[1]).id;
    if (!id || /<(?:\w+:)?divide\b/i.test(m[2])) continue;
    const measures = [...m[2].matchAll(/<(?:\w+:)?measure>\s*([^<\s]+)\s*</gi)].map((x) => x[1]);
    if (measures.length === 1) out.set(id, measures[0]);
  }
  return out;
}

type NumParse = { ok: true; value: number } | { ok: false; reason: string } | { ok: "skip" };

function parseNumber(rawInner: string, a: Record<string, string>): NumParse {
  if (a["xsi:nil"] === "true" || a.nil === "true") return { ok: "skip" };
  const fmt = (a.format ?? "").split(":").pop()!.toLowerCase();
  const text = stripTags(rawInner).replace(/&nbsp;|&#160;|\u00a0/g, " ").trim();
  let v: number;
  if (fmt === "nocontent") return { ok: "skip" };
  if (["zerodash", "fixed-zero", "numdash"].includes(fmt)) {
    if (text !== "" && !/^[-\u2013\u2014\s]*$/.test(text) && !/^0+([.,]0+)?$/.test(text)) return { ok: false, reason: "dash format with non-zero content" };
    v = 0;
  } else {
    if (!/^\d[\d,.\s]*$/.test(text)) return { ok: false, reason: "unparseable number text" };
    let t = text.replace(/\s/g, "");
    if (fmt === "numcommadecimal" || fmt === "numdotcomma") t = t.replace(/\./g, "").replace(",", ".");
    else if (["numcommadot", "numdotdecimal", "numspacedot", "num-dot-decimal", ""].includes(fmt)) t = t.replace(/,/g, "");
    else return { ok: false, reason: `unsupported number format ${fmt}` };
    if (!/^\d+(\.\d+)?$/.test(t)) return { ok: false, reason: "unparseable number text" };
    v = Number(t);
  }
  const scale = Number(a.scale ?? "0");
  if (!Number.isInteger(scale) || scale < -3 || scale > 9) return { ok: false, reason: "unsupported scale" };
  v *= 10 ** scale;
  if (a.sign === "-") v = -v;
  if (!Number.isFinite(v)) return { ok: false, reason: "non-finite value" };
  return { ok: true, value: Math.round(v * 100) / 100 };
}

function plainDate(s: string | null | undefined): string | null {
  return s && /^\d{4}-\d{2}-\d{2}$/.test(s.trim()) ? s.trim() : null;
}

const dayDiff = (a: string, b: string) => Math.round((Date.parse(a + "T00:00:00Z") - Date.parse(b + "T00:00:00Z")) / 86_400_000);

function normaliseNumber(n: string): string {
  const t = n.trim().toUpperCase();
  return /^\d{1,8}$/.test(t) ? t.padStart(8, "0") : t;
}

function halfUnit(decimals: number | null): number {
  return 0.5 * 10 ** -(decimals ?? 0);
}

interface Fact {
  metric: MetricDef;
  ctx: Ctx;
  value: number;
  decimals: number | null;
  tag: string;
}

export function extractFinancials(html: string, opts: { expectedCompanyNumber: string }): ExtractResult {
  if (typeof html !== "string" || html.length === 0) return { ok: false, reason: "empty_document" };
  if (html.length > MAX_DOCUMENT_CHARS) return { ok: false, reason: "document_too_large" };
  if (!/<ix:header\b/i.test(html) || !/xmlns:ix\s*=/i.test(html)) return { ok: false, reason: "not_inline_xbrl" };

  const ctxs = parseContexts(html);
  if (ctxs.size === 0) return { ok: false, reason: "no_contexts" };
  const units = parseUnits(html);

  // Company identity: every context must carry the Companies House identifier for the expected number.
  const expected = normaliseNumber(opts.expectedCompanyNumber);
  const identifiers = new Set<string>();
  for (const c of ctxs.values()) {
    if (c.identifier && c.scheme && /companieshouse/i.test(c.scheme)) identifiers.add(normaliseNumber(c.identifier));
  }
  if (identifiers.size === 0) return { ok: false, reason: "company_number_not_found" };
  if (identifiers.size > 1 || !identifiers.has(expected)) {
    return { ok: false, reason: "company_number_mismatch", detail: "document identifies a different company" };
  }
  const regNo = /name="[^"]*:UKCompaniesHouseRegisteredNumber"[^>]*>\s*([^<\s]+)\s*</i.exec(html);
  if (regNo && normaliseNumber(regNo[1]) !== expected) {
    return { ok: false, reason: "company_number_mismatch", detail: "registered-number fact differs from the context identifier" };
  }

  const rejected: Rejection[] = [];
  const byTag = new Map<string, MetricDef[]>();
  for (const m of METRICS) byTag.set(m.tag, [...(byTag.get(m.tag) ?? []), m]);

  // Collect facts: key = metric|period => distinct values.
  const found = new Map<string, Fact[]>();
  const bad = new Set<string>();
  const re = /<ix:nonFraction\b([^>]*)>([\s\S]*?)<\/ix:nonFraction>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const a = attrs(m[1]);
    const defs = byTag.get(local(a.name ?? ""));
    if (!defs) continue;
    const ctx = ctxs.get(a.contextRef ?? "");
    if (!ctx) continue;
    const dimKeys = Object.keys(ctx.dims);
    for (const def of defs) {
      if (def.kind === "instant" && !ctx.instant) continue;
      if (def.kind === "duration" && ctx.instant) continue;
      if (def.member === null ? dimKeys.length !== 0 : !(dimKeys.length === 1 && dimKeys[0] === "MaturitiesOrExpirationPeriodsDimension" && ctx.dims[dimKeys[0]] === def.member)) continue;
      const key = `${def.id}|${ctx.end}`;
      const measure = units.get(a.unitRef ?? "");
      if (def.unit === "GBP" && measure !== "iso4217:GBP") {
        rejected.push({ metric: def.id, period_end: ctx.end, reason: measure ? `unit is ${measure}, not GBP` : "unit could not be resolved" });
        bad.add(key);
        continue;
      }
      const n = parseNumber(m[2], a);
      if (n.ok === "skip") continue;
      if (!n.ok) {
        rejected.push({ metric: def.id, period_end: ctx.end, reason: n.reason });
        bad.add(key);
        continue;
      }
      const dec = a.decimals === undefined || a.decimals === "INF" ? null : Number.isFinite(Number(a.decimals)) ? Number(a.decimals) : null;
      const list = found.get(key) ?? [];
      list.push({ metric: def, ctx, value: n.value, decimals: dec, tag: a.name });
      found.set(key, list);
    }
  }

  // Resolve one value per metric and period; conflicting duplicates are ambiguous.
  const resolved = new Map<string, Figure>();
  for (const [key, facts] of found) {
    if (bad.has(key)) continue;
    const vals = new Set(facts.map((f) => f.value));
    const f = facts[0];
    if (vals.size > 1) {
      rejected.push({ metric: f.metric.id, period_end: f.ctx.end, reason: "conflicting duplicate facts" });
      continue;
    }
    if (f.metric.nonNegative && f.value < 0) {
      rejected.push({ metric: f.metric.id, period_end: f.ctx.end, reason: "negative value where a non-negative amount is expected" });
      continue;
    }
    resolved.set(key, {
      value: f.value,
      unit: f.metric.unit,
      period_end: f.ctx.end,
      period_start: f.ctx.start,
      tag: f.tag,
      decimals: f.decimals,
    });
  }

  // Reporting dates: undimensioned balance-sheet instants, newest first.
  const ends = [...new Set([...resolved.values()].filter((x) => x.unit === "GBP").map((x) => x.period_end))].sort().reverse();
  if (ends.length === 0) return { ok: false, reason: "no_balance_sheet_facts" };
  const cur = ends[0];
  const prior = ends.length > 1 ? ends[1] : null;

  const declaredEnd = plainDate(/name="[^"]*:(?:BalanceSheetDate|EndDateForPeriodCoveredByReport)"[^>]*>\s*(\d{4}-\d{2}-\d{2})\s*</i.exec(html)?.[1]);
  if (declaredEnd && declaredEnd !== cur) {
    return { ok: false, reason: "period_mismatch", detail: `balance sheet date ${declaredEnd} differs from latest tagged date ${cur}` };
  }

  // Consistency identities; a failed identity rejects every figure it involves for that date.
  const checks: ConsistencyCheck[] = [];
  const get = (id: MetricId, end: string) => resolved.get(`${id}|${end}`);
  const dropped = new Set<string>();
  const reject = (id: MetricId, end: string, reason: string) => {
    if (!dropped.has(`${id}|${end}`)) {
      dropped.add(`${id}|${end}`);
      rejected.push({ metric: id, period_end: end, reason });
    }
  };
  const identity = (checkId: string, end: string, ids: MetricId[], lhs: (v: Record<string, Figure>) => number, rhs: (v: Record<string, Figure>) => number, label: string) => {
    const figs: Record<string, Figure> = {};
    for (const id of ids) {
      const f = get(id, end);
      if (!f || dropped.has(`${id}|${end}`)) return;
      figs[id] = f;
    }
    const tol = ids.reduce((t, id) => t + halfUnit(figs[id].decimals), 0) + 0.5;
    const diff = Math.abs(lhs(figs) - rhs(figs));
    const ok = diff <= tol;
    checks.push({ id: checkId, period_end: end, status: ok ? "passed" : "failed", detail: `${label}; difference ${diff}` });
    if (!ok) for (const id of ids) reject(id, end, `inconsistent with filed figures: ${label}`);
  };
  for (const end of ends.slice(0, 2)) {
    identity("net_assets_equals_equity", end, ["net_assets", "equity"], (v) => v.net_assets.value, (v) => v.equity.value, "net assets = equity");
    identity("fixed_plus_net_current", end, ["fixed_assets", "net_current_assets", "total_assets_less_current_liabilities"], (v) => v.fixed_assets.value + v.net_current_assets.value, (v) => v.total_assets_less_current_liabilities.value, "fixed assets + net current assets = total assets less current liabilities");
    identity("current_less_creditors", end, ["current_assets", "creditors_within_one_year", "net_current_assets"], (v) => v.current_assets.value - v.creditors_within_one_year.value, (v) => v.net_current_assets.value, "current assets - creditors due within one year = net current assets");
  }

  const figures: Partial<Record<MetricId, { current: Figure | null; prior: Figure | null }>> = {};
  for (const def of METRICS) {
    const c = dropped.has(`${def.id}|${cur}`) ? null : get(def.id, cur) ?? null;
    const p = prior && !dropped.has(`${def.id}|${prior}`) ? get(def.id, prior) ?? null : null;
    if (c || p) figures[def.id] = { current: c, prior: p };
  }

  let comparison: Comparison | null = null;
  if (prior) {
    const days = dayDiff(cur, prior);
    const changes: Comparison["changes"] = {};
    for (const [id, pair] of Object.entries(figures) as [MetricId, { current: Figure | null; prior: Figure | null }][]) {
      if (!pair.current || !pair.prior) continue;
      const abs = Math.round((pair.current.value - pair.prior.value) * 100) / 100;
      changes[id] = {
        current: pair.current.value,
        prior: pair.prior.value,
        absolute: abs,
        percent: pair.prior.value > 0 ? Math.round((abs / pair.prior.value) * 10000) / 100 : null,
      };
    }
    comparison = {
      valid: days > 0 && Object.keys(changes).length > 0,
      ...(days <= 0 ? { reason: "periods are not in order" } : Object.keys(changes).length === 0 ? { reason: "no figure is available for both dates" } : {}),
      current_period_end: cur,
      prior_period_end: prior,
      days_between: days,
      annual: days >= 350 && days <= 380,
      changes,
    };
  }

  const name = /name="[^"]*:EntityCurrentLegalOrRegisteredName"[^>]*>\s*([^<]*)</i.exec(html);
  const dormant = /name="[^"]*:EntityDormantTruefalse"[^>]*>\s*(true|false)\s*</i.exec(html);

  return {
    ok: true,
    basis: "as_filed",
    currency: "GBP",
    company_number: expected,
    entity_name: name ? name[1].trim() || null : null,
    period_end: cur,
    prior_period_end: prior,
    dormant_declared: dormant ? dormant[1].toLowerCase() === "true" : null,
    figures,
    comparison,
    checks,
    rejected,
    not_extracted: NOT_EXTRACTED,
  };
}
