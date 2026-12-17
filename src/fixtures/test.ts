import { test as base, expect, type Browser, type TestInfo } from '@playwright/test';
import { HomePage } from '@pages/HomePage';
import { mockWidgetSubmit, type WidgetSubmitMock } from '@utils/widget-submit-mock';

/**
 * Custom fixtures — the ONLY `test`/`expect` specs should import.
 *   import { test, expect } from '@fixtures/test';
 *
 * - homePage:        HomePage already opened and ready (iframes loaded, animation done)
 * - homePageUnopened: HomePage not navigated yet — for tests that must set up routes first
 *                    or open it without waiting (e.g. `goto({ waitForReady: false })`)
 * - submitMock:      widget POSTs intercepted and captured (no real calls)
 * - pageErrors:      auto fixture; fails the test on uncaught JS errors in page or iframes
 * - realSubmitGuard: auto fixture; aborts any un-mocked widget POST unless the test is tagged @live,
 *                    so a forgotten mock can never make the AI agent phone a real number.
 */
interface Fixtures {
  homePage: HomePage;
  homePageUnopened: HomePage;
  submitMock: WidgetSubmitMock;
  pageErrors: string[];
  realSubmitGuard: void;
}

export const test = base.extend<Fixtures>({
  realSubmitGuard: [
    async ({ page }, use, testInfo) => {
      const blocked: string[] = [];
      if (!testInfo.tags.includes('@live')) {
        await page.route('**/iframe_widget/*', (route) => {
          if (route.request().method() !== 'POST') return route.fallback();
          blocked.push(route.request().url());
          return route.abort('blockedbyclient');
        });
      }
      await use();
      expect(blocked, 'Un-mocked widget POST blocked — use the submitMock fixture or tag @live').toEqual([]);
    },
    { auto: true },
  ],

  pageErrors: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await use(errors);
      expect(errors, 'Uncaught JS errors on the page').toEqual([]);
    },
    { auto: true },
  ],

  submitMock: async ({ page }, use) => {
    const mock = await mockWidgetSubmit(page);
    await use(mock);
    mock.release();
  },

  homePageUnopened: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  homePage: async ({ page }, use) => {
    const home = new HomePage(page);
    await home.goto();
    await use(home);
  },
});

export { expect };

/**
 * Opens ONE HomePage to be shared by many read-only tests (use in beforeAll/afterAll).
 * Staging rate-limits by request volume (403), so data-driven checks that don't change
 * server state should reuse a page instead of reloading it for each case.
 * Applies the project's device settings (viewport, UA, mobile) and baseURL.
 */
export async function openSharedHomePage(browser: Browser, testInfo: TestInfo) {
  const { baseURL, viewport, userAgent, deviceScaleFactor, isMobile, hasTouch } = testInfo.project.use;
  const context = await browser.newContext({ baseURL, viewport, userAgent, deviceScaleFactor, isMobile, hasTouch });
  const page = await context.newPage();
  const homePage = new HomePage(page);
  await homePage.goto();
  return { homePage, close: () => context.close() };
}
