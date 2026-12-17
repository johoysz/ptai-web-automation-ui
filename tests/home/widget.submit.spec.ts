import { test, expect } from '@fixtures/test';
import { AGENTS } from '@data/agents';
import { VALID_LEAD } from '@data/validation-cases';
import { HOME_CONTENT } from '@data/home-content';

/**
 * Submit flow with the POST intercepted (ADR-001) — no real AI phone call is made.
 * The mock holds the response so we can assert the in-flight loading state.
 */
test.describe('Agent widget — submit (mocked)', { tag: '@regression' }, () => {
  for (const agent of AGENTS) {
    test(`${agent.iframeTitle}: valid lead posts name, phone and CSRF token`, { tag: '@smoke' }, async ({
      submitMock,
      homePage,
    }) => {
      const widget = homePage.widget(agent);
      const submitted = submitMock.waitForSubmit();
      await widget.fillAndSubmit(VALID_LEAD);
      const { slug, form, request } = await submitted;

      expect(request.method()).toBe('POST');
      expect(slug).toBe(agent.slug);
      expect(form).toMatchObject({ name: VALID_LEAD.name, phone: VALID_LEAD.phone });
      expect(form.csrf_token, 'CSRF token sent').toMatch(/.{20,}/);
    });

    test(`${agent.iframeTitle}: button shows loading and is disabled while submitting`, async ({
      submitMock,
      homePage,
    }) => {
      const widget = homePage.widget(agent);
      const submitted = submitMock.waitForSubmit();
      await widget.fillAndSubmit(VALID_LEAD);
      await submitted;

      await expect(widget.submitButton).toBeDisabled();
      await expect(widget.submitButton).not.toHaveText(HOME_CONTENT.widget.submitText);
      // Try to submit again (Enter = implicit submission) while the first request is in flight.
      await widget.phoneInput.press('Enter');
      await expect(widget.submitButton).toBeDisabled();
      expect(submitMock.submits, 'double submit prevented').toHaveLength(1);
      submitMock.release();
    });
  }

  test('submitting one widget does not affect the others', async ({ submitMock, homePage }) => {
    const [first, ...others] = homePage.widgets();
    const submitted = submitMock.waitForSubmit();
    await first.fillAndSubmit(VALID_LEAD);
    await submitted;
    await expect(first.submitButton).toBeDisabled();
    for (const w of others) {
      await expect(w.submitButton).toBeEnabled();
      await expect(w.submitButton).toHaveText(HOME_CONTENT.widget.submitText);
    }
  });
});
