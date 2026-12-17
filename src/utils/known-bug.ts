import { readdirSync } from 'node:fs';
import path from 'node:path';
import { test } from '@playwright/test';
import * as allure from 'allure-js-commons';
import { env } from '@config/env';

const BUGS_DIR = path.join(process.cwd(), 'docs', 'vault', 'bugs');

/** Finds the vault note for a bug id, e.g. 'BUG-005' → 'BUG-005-no-landmarks-skip-link-broken'. */
function bugNote(id: string): string {
  const file = readdirSync(BUGS_DIR).find((f) => f.startsWith(`${id}-`) && f.endsWith('.md'));
  if (!file) throw new Error(`knownBug('${id}'): no note in docs/vault/bugs/. Create it first (/log-bug).`);
  return file.replace(/\.md$/, '');
}

/**
 * Marks the current test as covering an OPEN product bug.
 *
 * The test still asserts the CORRECT behaviour, so it FAILS (red) while the bug exists
 * and turns green once developers fix it (ADR-004). This adds:
 * - a `bug` annotation (HTML report, UI mode)
 * - an Allure `issue` link to the vault note and a `bug` label, which the Allure
 *   "Known product bugs" category groups by (allurerc.mjs)
 *
 * @param id       vault bug id, e.g. 'BUG-005' — the note must exist in docs/vault/bugs/
 * @param summary  one line on what is wrong
 * @param when     only annotate when the bug applies (e.g. a single browser project)
 */
export async function knownBug(id: string, summary: string, when = true): Promise<void> {
  if (!when) return;
  const note = bugNote(id);
  test.info().annotations.push({ type: 'bug', description: `${id}: ${summary} (docs/vault/bugs/${note}.md)` });
  if (env.ALLURE) {
    // Runtime API: allure-playwright ignores annotations added after the test starts.
    await allure.label('bug', id);
    await allure.issue(note, note); // url template in playwright.config.ts → vault note on GitHub
  }
}
