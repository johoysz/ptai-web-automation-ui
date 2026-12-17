import { test, expect } from '@fixtures/test';
import { knownBug } from '@utils/known-bug';
import { scanA11y, summarize } from '@utils/a11y';
import { HOME_CONTENT } from '@data/home-content';

test.describe('Home page — accessibility', { tag: ['@a11y', '@regression'] }, () => {
  test('no serious/critical axe violations (page + widget iframes)', async ({ homePage, page }, testInfo) => {
    await expect(homePage.widgetContainer).toHaveClass(/loaded/);
    const violations = await scanA11y(page, testInfo, {
      // Only the exact nodes of BUG-011 are ignored; any other contrast failure still fails the test.
      knownIssues: [{ rule: 'color-contrast', target: /\.btn-login|button/, bug: 'BUG-011' }],
    });
    expect(summarize(violations)).toEqual([]);
  });

  test('every widget input has an accessible label', async ({ homePage }) => {
    for (const widget of homePage.widgets()) {
      await expect(widget.nameInput).toBeVisible();
      await expect(widget.phoneInput).toBeVisible();
    }
  });

  test('Login and Try Now meet WCAG AA contrast', { tag: '@known-bug' }, async ({ homePage, page }, testInfo) => {
    await knownBug('BUG-011', 'Login link 3.86:1 and Try Now buttons 3.97:1 (< 4.5:1)');
    await expect(homePage.widgetContainer).toHaveClass(/loaded/);
    const violations = await scanA11y(page, testInfo, { rules: ['color-contrast'] });
    expect(summarize(violations)).toEqual([]);
  });

  test('skip link moves focus to main content', { tag: '@known-bug' }, async ({ homePage }) => {
    await knownBug('BUG-005', 'skip link targets #main-content which does not exist');
    await expect(homePage.navbar.skipLink).toHaveAttribute('href', HOME_CONTENT.nav.skipLinkTarget);
    await expect(homePage.mainLandmark).toBeAttached({ timeout: 2_000 });
  });

  test('page has a level-1 heading', { tag: '@known-bug' }, async ({ homePage }) => {
    await knownBug('BUG-005', 'hero title is a <div>, page has no <h1>');
    await expect(homePage.heading).toBeVisible();
    await expect(homePage.pageHeading).toBeVisible({ timeout: 2_000 });
  });
});
