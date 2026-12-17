#!/usr/bin/env node
/**
 * Prints a Markdown summary of an Allure results folder, splitting failures into
 * NEW failures vs known product bugs (tests that call knownBug(), label `bug`).
 * CI appends it to the job summary:  node scripts/allure-summary.mjs >> "$GITHUB_STEP_SUMMARY"
 *
 * Usage: node scripts/allure-summary.mjs [resultsDir=allure-results]
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const dir = process.argv[2] ?? 'allure-results';
if (!existsSync(dir)) {
  console.log(`> No Allure results found in \`${dir}\`.`);
  process.exit(0);
}

// One entry per test: with retries, keep the latest attempt.
const latest = new Map();
for (const file of readdirSync(dir).filter((f) => f.endsWith('-result.json'))) {
  const r = JSON.parse(readFileSync(path.join(dir, file), 'utf8'));
  const prev = latest.get(r.historyId);
  if (!prev || (r.stop ?? 0) > (prev.stop ?? 0)) latest.set(r.historyId, r);
}

const label = (r, name) => r.labels?.find((l) => l.name === name)?.value;
const project = (r) => label(r, 'parentSuite') ?? '';
const results = [...latest.values()];
const isFail = (r) => r.status === 'failed' || r.status === 'broken';
const count = (s) => results.filter((r) => r.status === s).length;

const newFailures = results.filter((r) => isFail(r) && !label(r, 'bug'));
const knownBugs = results.filter((r) => isFail(r) && label(r, 'bug'));
const bugFixed = results.filter((r) => r.status === 'passed' && label(r, 'bug'));

const out = [];
out.push(`## PTAI E2E — ${count('passed')}/${results.length} passed`);
out.push('');
out.push('| Result | Count |', '|---|---|');
out.push(`| ✅ Passed | ${count('passed')} |`);
out.push(`| ❌ **NEW failures** (investigate) | **${newFailures.length}** |`);
out.push(`| 🐞 Known product bugs (expected red until fixed) | ${knownBugs.length} |`);
out.push(`| 🎉 Known-bug tests now passing (bug fixed?) | ${bugFixed.length} |`);
out.push(`| ⏭️ Skipped | ${count('skipped')} |`);
out.push('');

if (newFailures.length) {
  out.push('### ❌ NEW failures — not linked to a known bug');
  for (const r of newFailures) {
    const msg = (r.statusDetails?.message ?? '').split('\n')[0].slice(0, 160);
    out.push(`- **${r.name}** \`${project(r)}\` — ${msg}`);
  }
  out.push('');
} else {
  out.push('**No new failures.** Every red test is a known, logged product bug.', '');
}

if (knownBugs.length) {
  out.push('### 🐞 Known product bugs still open');
  const byBug = Map.groupBy(knownBugs, (r) => label(r, 'bug'));
  for (const [bug, rs] of [...byBug].sort(([a], [b]) => a.localeCompare(b))) {
    const link = rs[0].links?.find((l) => l.type === 'issue')?.url;
    out.push(`- ${link ? `[${bug}](${link})` : bug} — ${rs.length} test(s): ${rs.map((r) => r.name).join('; ')}`);
  }
  out.push('');
}

if (bugFixed.length) {
  out.push('### 🎉 Known-bug tests now PASSING — verify the fix and update the vault');
  for (const r of bugFixed) out.push(`- ${label(r, 'bug')}: ${r.name} \`${project(r)}\``);
  out.push('');
}

out.push('_Full report: download the **allure-report** artifact from this run and open `index.html`._');
console.log(out.join('\n'));
