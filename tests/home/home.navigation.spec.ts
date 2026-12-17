import { test, expect } from '@fixtures/test';
import { knownBug } from '@utils/known-bug';
import { env } from '@config/env';
import { HOME_CONTENT } from '@data/home-content';

test.describe('Home page — navigation', { tag: '@regression' }, () => {
  test('Login sends an anonymous user to the auth provider', { tag: '@smoke' }, async ({ homePage, page }) => {
    await expect(homePage.navbar.loginLink).toHaveAttribute('href', HOME_CONTENT.nav.loginPath);
    await homePage.navbar.clickLogin();
    await expect(page).toHaveURL((url) => url.hostname === env.AUTH_HOST && url.pathname === HOME_CONTENT.nav.authLoginPath);
  });

  test('brand logo keeps an anonymous user on the public page', { tag: '@known-bug' }, async ({ homePage, page }) => {
    await knownBug('BUG-008', 'brand links to /home which 302s anonymous users to /login');
    await homePage.navbar.clickBrand();
    await expect(page).toHaveURL((url) => url.hostname !== env.AUTH_HOST);
  });
});
