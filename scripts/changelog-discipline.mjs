#!/usr/bin/env node
/**
 * Fail if contract surfaces changed without CHANGES.md (T059).
 * Local: compares against origin/main (or main) when available.
 * CI: set CHANGELOG_BASE to the PR base SHA.
 */
import { execSync } from "node:child_process";

const CONTRACT = [
  /^src\/routes\//,
  /^src\/lib\/assess\.ts$/,
  /^src\/lib\/changes\.ts$/,
  /^src\/lib\/numbers\.ts$/,
  /^src\/openapi\.ts$/,
  /^src\/pages\/llms\.ts$/,
  /^src\/index\.ts$/,
];

function sh(cmd) {
  try {
    return execSync(cmd, { encoding: "utf8" }).trim();
  } catch {
    return "";
  }
}

function resolveBase() {
  if (process.env.CHANGELOG_BASE) return process.env.CHANGELOG_BASE;
  for (const cand of ["origin/main", "main"]) {
    const ok = sh(`git rev-parse --verify ${cand}`);
    if (ok) return cand;
  }
  return "";
}

const base = resolveBase();
if (!base) {
  console.log("changelog-check: no base ref; skip");
  process.exit(0);
}

const mergeBase = sh(`git merge-base HEAD ${base}`) || base;
const files = sh(`git diff --name-only ${mergeBase}...HEAD`)
  .split("\n")
  .map((s) => s.trim())
  .filter(Boolean);

if (files.length === 0) {
  console.log("changelog-check: no diff vs base; ok");
  process.exit(0);
}

const contractHits = files.filter((f) => CONTRACT.some((re) => re.test(f)));
const changesTouched = files.includes("CHANGES.md");

if (contractHits.length === 0) {
  console.log("changelog-check: no contract surfaces in diff; ok");
  process.exit(0);
}

if (changesTouched) {
  console.log(`changelog-check: CHANGES.md updated with contract edits (${contractHits.length} paths); ok`);
  process.exit(0);
}

console.error("changelog-check: contract surfaces changed without CHANGES.md:");
for (const f of contractHits) console.error(`  - ${f}`);
console.error("Update CHANGES.md (see engineering/CHANGELOG_DISCIPLINE.md) or justify why callers cannot notice.");
process.exit(1);
