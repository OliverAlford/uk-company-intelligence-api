#!/usr/bin/env node
/**
 * Honesty claim linter (EX-09 / AU-07).
 * Scans product copy for forbidden overclaims. Fail-closed in CI.
 * Does not call the network. Does not read secrets.
 */

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();

/** Phrases that must not appear as positive product claims in scanned files. */
const FORBIDDEN = [
  { id: "payments-work", re: /\b(payments?\s+are\s+available|x402\s+is\s+(live|enabled|supported)|accepts?\s+x402\s+payments?)\b/i },
  { id: "credit-score-product", re: /\b(our\s+credit\s+score|provides?\s+a\s+credit\s+score|credit\s+scoring\s+api)\b/i },
  { id: "affiliated-ch", re: /\b(official\s+companies\s+house\s+(api|partner)|affiliated\s+with\s+companies\s+house)\b/i },
  { id: "solvency-opinion", re: /\b(guarantees?\s+solvency|certified\s+solvent)\b/i },
];

const SCAN_GLOBS = [
  "src/pages",
  "src/openapi.ts",
  "README.md",
  "ACQUISITION_LISTINGS.md",
  "marketing",
  "research",
  "qa",
  "engineering",
];

function listFiles(path) {
  const abs = join(ROOT, path);
  let st;
  try {
    st = statSync(abs);
  } catch {
    return [];
  }
  if (st.isFile()) return [abs];
  const out = [];
  for (const name of readdirSync(abs)) {
    const child = join(abs, name);
    const cst = statSync(child);
    if (cst.isDirectory()) out.push(...listFiles(join(path, name)));
    else if (/\.(ts|tsx|js|mjs|md|html|txt)$/.test(name)) out.push(child);
  }
  return out;
}

const files = [...new Set(SCAN_GLOBS.flatMap(listFiles))];
const hits = [];

for (const file of files) {
  const text = readFileSync(file, "utf8");
  // Allow explicit negations that contain similar words.
  const lines = text.split(/\n/);
  lines.forEach((line, i) => {
    if (/\bnot\b.+\b(credit score|affiliated|payment protocol|solvency)\b/i.test(line)) return;
    if (/No payment protocol/i.test(line)) return;
    if (/not a credit score/i.test(line)) return;
    if (/Not affiliated with Companies House/i.test(line)) return;
    for (const rule of FORBIDDEN) {
      if (rule.re.test(line)) {
        hits.push({ file: file.replace(ROOT + "/", ""), line: i + 1, id: rule.id, text: line.trim().slice(0, 160) });
      }
    }
  });
}

if (hits.length) {
  console.error("Honesty lint FAILED:");
  for (const h of hits) console.error(`  [${h.id}] ${h.file}:${h.line}: ${h.text}`);
  process.exit(1);
}

console.log(`Honesty lint OK (${files.length} files scanned, 0 forbidden claims).`);
