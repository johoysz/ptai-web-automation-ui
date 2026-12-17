import { test, expect } from '@fixtures/test';
import { knownBug } from '@utils/known-bug';

const isMobileProject = () => test.info().project.name.startsWith('mobile');
/** BUG-004 reproduces on Android Chrome emulation only; WebKit (iPhone) keeps a 390px layout viewport. */
const isAndroidChrome = () => test.info().project.name === 'mobile-chrome';
const expectedLayout = () => (isMobileProject() ? 'stacked' : 'row');

test.describe('Home page — responsive layout', { tag: ['@regression', '@mobile'] }, () => {
  test('page does not scroll horizontally', async ({ homePage }) => {
    await knownBug('BUG-004', 'off-screen initial transform widens the mobile layout viewport to ~771px', isAndroidChrome());
    expect(await homePage.hasHorizontalOverflow()).toBe(false);
  });

  test('widgets sit in one row on desktop and stack on mobile', async ({ homePage }) => {
    expect(await homePage.widgetLayout()).toBe(expectedLayout());
  });
});
