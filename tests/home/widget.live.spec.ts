import { test, expect } from '@fixtures/test';
import { AGENTS } from '@data/agents';
import { env } from '@config/env';

/**
 * REAL submission — the AI agent will phone LIVE_TEST_PHONE.
 * Opt-in only: `LIVE_TEST_PHONE=+1... npm run test:live`. Never run in normal CI.
 */
test.describe('Agent widget — LIVE submit', { tag: '@live' }, () => {
  test.skip(!env.LIVE_TEST_PHONE, 'LIVE_TEST_PHONE not set — live calls disabled');
  test.describe.configure({ mode: 'serial', retries: 0 });

  for (const agent of AGENTS) {
    test(`${agent.iframeTitle}: real submit is accepted by the server`, async ({ homePage, page }) => {
      const widget = homePage.widget(agent);
      const responsePromise = page.waitForResponse(
        (r) => r.url().endsWith(widget.submitPath) && r.request().method() === 'POST',
      );
      await widget.fillAndSubmit({ name: env.LIVE_TEST_NAME, phone: env.LIVE_TEST_PHONE });
      const response = await responsePromise;
      expect(response.status(), await response.text()).toBeLessThan(400);
    });
  }
});
