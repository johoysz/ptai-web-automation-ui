import { defineConfig, devices } from '@playwright/test';
import { env } from './src/config/env';

/** Matches the reference screenshot; at 1280px the cards wrap 2+1 by design (iframe min-width 386px). */
const DESKTOP = { width: 1440, height: 900 };

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: env.CI,
  retries: env.CI ? 2 : 0,
  workers: env.WORKERS ?? (env.CI ? 2 : 4), // staging WAF returns 403 on bursts (see BasePage.goto)
  timeout: 45_000,
  expect: {
    timeout: 10_000,
    toHaveScreenshot: { maxDiffPixelRatio: 0.02, animations: 'disabled' },
  },
  snapshotPathTemplate: '{testDir}/__screenshots__/{testFilePath}/{projectName}/{arg}{ext}',
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ...(env.CI ? [['junit', { outputFile: 'test-results/junit.xml' }] as const] : []),
    // Allure 3 results → report generated in CI (allurerc.mjs). Known bugs link to their vault notes.
    ...(env.ALLURE
      ? [
          [
            'allure-playwright',
            {
              resultsDir: 'allure-results',
              detail: true,
              suiteTitle: true,
              links: {
                issue: {
                  urlTemplate: `${env.REPO_URL}/blob/${env.REPO_BRANCH}/docs/vault/bugs/%s.md`,
                  nameTemplate: '%s',
                },
              },
              environmentInfo: { BASE_URL: env.BASE_URL, NODE: process.version, OS: process.platform },
            },
          ] as const,
        ]
      : []),
  ],
  use: {
    baseURL: env.BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
  },
  /**
   * Tiered coverage (ADR-003): every test runs where it adds information, not everywhere.
   *   chromium        → full suite (all tags)
   *   firefox, webkit → @smoke + @cross-browser (engine-sensitive checks, e.g. regex validation)
   *   mobile-*        → @smoke + @mobile (layout/responsive)
   *   api             → browser-less HTTP checks
   * Tag a test @cross-browser or @mobile to widen it; untagged tests run on Chromium only.
   */
  projects: [
    { name: 'api', testMatch: 'api/**/*.spec.ts' },
    ...[
      { name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: DESKTOP } },
      {
        name: 'firefox',
        use: { ...devices['Desktop Firefox'], viewport: DESKTOP },
        grep: [/@smoke/, /@cross-browser/],
      },
      {
        name: 'webkit',
        use: { ...devices['Desktop Safari'], viewport: DESKTOP },
        grep: [/@smoke/, /@cross-browser/],
      },
      { name: 'mobile-chrome', use: { ...devices['Pixel 7'] }, grep: [/@smoke/, /@mobile/] },
      { name: 'mobile-safari', use: { ...devices['iPhone 14'] }, grep: [/@smoke/, /@mobile/] },
    ].map((p) => ({ ...p, testIgnore: 'api/**' })),
  ],
});
