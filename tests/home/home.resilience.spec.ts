import { test, expect } from '@fixtures/test';
import { knownBug } from '@utils/known-bug';
import { hangWidget } from '@utils/widget-submit-mock';

test.describe('Home page — resilience', { tag: '@regression' }, () => {
  test('other widgets still appear when one widget never loads', { tag: '@known-bug' }, async ({
    page,
    homePageUnopened: home,
  }) => {
    await knownBug('BUG-012', 'container stays opacity:0 / off-screen until ALL iframes load');
    await hangWidget(page, 'pre_op');
    await home.goto({ waitForReady: false });
    await expect(home.widget('patient_engagement').iframe).toBeInViewport({ timeout: 10_000 });
  });
});
