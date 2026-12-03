// Company number validation. Every Companies House URL is built only from a
// value that has passed this check, so query input can never change the
// upstream path (e.g. "00445790/officers" is rejected).

export const COMPANY_NUMBER_RE = /^[A-Z0-9]{8}$/;

export function normaliseCompanyNumber(raw: string | null | undefined): string | null {
  if (raw == null) return null;
  let n = String(raw).trim().toUpperCase();
  // Convenience: purely numeric numbers shorter than 8 digits are zero-padded
  // (Companies House numbers for England & Wales are 8 digits, e.g. 00445790).
  if (/^\d{1,7}$/.test(n)) n = n.padStart(8, "0");
  return COMPANY_NUMBER_RE.test(n) ? n : null;
}

export function assertCompanyNumber(n: string): string {
  if (!COMPANY_NUMBER_RE.test(n)) throw new Error("invalid company number");
  return n;
}

export interface ParsedNumberList {
  valid: string[]; // unique, normalised, in input order
  invalid: string[]; // raw inputs that failed validation (truncated for safety)
  duplicates: number;
  total_supplied: number;
}

export function parseNumberList(raw: string | null): ParsedNumberList {
  const parts = (raw || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const seen = new Set<string>();
  const valid: string[] = [];
  const invalid: string[] = [];
  let duplicates = 0;
  for (const p of parts) {
    const n = normaliseCompanyNumber(p);
    if (!n) {
      invalid.push(p.slice(0, 40));
      continue;
    }
    if (seen.has(n)) {
      duplicates++;
      continue;
    }
    seen.add(n);
    valid.push(n);
  }
  return { valid, invalid, duplicates, total_supplied: parts.length };
}
