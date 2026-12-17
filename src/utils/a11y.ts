import AxeBuilder from '@axe-core/playwright';
import type { Page, TestInfo } from '@playwright/test';
import type { Result } from 'axe-core';

/** A known violation, scoped to specific nodes so NEW violations of the same rule still fail. */
export interface KnownA11yIssue {
  rule: string;
  /** Matched against each node's target selector path (joined with " > "). Omit to ignore the whole rule. */
  target?: RegExp;
  /** Vault bug id, e.g. "BUG-011". Required so every exception is traceable. */
  bug: string;
}

export interface A11yScanOptions {
  /** Restrict the scan to a CSS selector (e.g. a single iframe). */
  include?: string;
  /** Run only these axe rule ids. */
  rules?: string[];
  knownIssues?: KnownA11yIssue[];
  impacts?: Array<NonNullable<Result['impact']>>;
}

/**
 * Runs axe-core (WCAG 2.1 A/AA) and attaches the full report to the test.
 * Returns violations matching the impacts filter, minus nodes covered by known issues.
 * axe-core automatically descends into same-origin iframes.
 */
export async function scanA11y(page: Page, testInfo: TestInfo, opts: A11yScanOptions = {}): Promise<Result[]> {
  let builder = new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']);
  if (opts.include) builder = builder.include(opts.include);
  if (opts.rules) builder = builder.withRules(opts.rules);
  const results = await builder.analyze();

  await testInfo.attach('axe-results.json', {
    body: JSON.stringify(results.violations, null, 2),
    contentType: 'application/json',
  });

  const impacts = opts.impacts ?? ['serious', 'critical'];
  const known = opts.knownIssues ?? [];
  const isKnown = (rule: string, target: string) =>
    known.some((k) => k.rule === rule && (!k.target || k.target.test(target)));

  return results.violations
    .filter((v) => v.impact && impacts.includes(v.impact))
    .map((v) => ({ ...v, nodes: v.nodes.filter((n) => !isKnown(v.id, n.target.join(' > '))) }))
    .filter((v) => v.nodes.length > 0);
}

/** Compact summary for readable assertion diffs. */
export const summarize = (violations: Result[]) =>
  violations.map((v) => `${v.id} (${v.impact}) x${v.nodes.length}: ${v.help}`);
