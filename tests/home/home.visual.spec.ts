import { test, expect } from '@fixtures/test';

/**
 * Visual regression. Baselines live in tests/__screenshots__ per project.
 * Update intentionally:  npx playwright test --grep @visual --update-snapshots
 * Baselines are OS-specific — generate on the same OS as the runner that compares them.
 */
test.describe('Home page — visual', { tag: '@visual' }, () => {
  test.skip(() => test.info().project.name !== 'chromium', 'Visual baselines kept for desktop Chromium only');

  test('full page', async ({ homePage, page }) => {
    await expect(page).toHaveScreenshot('home-full.png', {
      fullPage: true,
      mask: [homePage.footer.build], // build number changes every release
    });
  });

  test('each widget card', async ({ homePage }) => {
    for (const widget of homePage.widgets()) {
      await expect(widget.iframe).toHaveScreenshot(`widget-${widget.agent.slug}.png`);
    }
  });
});
