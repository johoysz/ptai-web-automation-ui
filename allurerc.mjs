import { defineConfig } from 'allure';

/**
 * Allure 3 report configuration (generated in CI, published as a build artifact).
 * Results come from the `allure-playwright` reporter (see playwright.config.ts).
 */
export default defineConfig({
  name: 'PTAI Web UI — Test Report',
  output: './allure-report',

  // Trend/history across CI runs. CI restores and saves this file between runs (actions/cache).
  historyPath: './allure-history/history.jsonl',
  historyLimit: 30,

  // Failures are sorted into categories. First matching rule wins (ADR-004).
  categories: {
    rules: [
      {
        id: 'known-product-bugs',
        name: 'Known product bugs (open — fail until fixed)',
        matchers: { statuses: ['failed', 'broken'], labels: { bug: /^BUG-\d+$/ } },
        groupBy: [{ label: 'bug' }],
        expand: false,
      },
      {
        id: 'new-failures',
        name: 'NEW failures — investigate (not a known bug)',
        matchers: { statuses: ['failed', 'broken'] },
        groupByMessage: true,
        expand: true,
      },
    ],
  },

  plugins: {
    awesome: {
      options: {
        reportName: 'PTAI Web UI — Test Report',
        reportLanguage: 'en',
        // One self-contained index.html: works when the CI artifact is downloaded and opened from disk.
        singleFile: true,
        groupBy: ['parentSuite', 'suite', 'subSuite'],
      },
    },
  },
});
