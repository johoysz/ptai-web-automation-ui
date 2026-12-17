import { test, expect, openSharedHomePage } from '@fixtures/test';
import { AGENTS } from '@data/agents';
import { NAME_CASES, PHONE_CASES, type ValidationCase } from '@data/validation-cases';
import { HOME_CONTENT } from '@data/home-content';
import { knownBug } from '@utils/known-bug';
import type { HomePage } from '@pages/HomePage';
import type { WidgetField } from '@pages/components/AgentWidget';

/**
 * Client-side validation (HTML5 ValidityState — nothing is submitted).
 *
 * Strategy (ADR-003):
 * - One "contract" test proves every widget uses the same form rules (same template).
 * - The full case table then runs against ONE widget, on Chromium + Firefox + WebKit
 *   (@cross-browser), since regex `pattern` support differs between engines.
 * - Known-bug cases run on Chromium only: re-failing the same bug on 3 engines adds noise, not info.
 */
const [primary] = AGENTS;

const FIELDS: Array<{ field: WidgetField; cases: ValidationCase[] }> = [
  { field: 'name', cases: NAME_CASES },
  { field: 'phone', cases: PHONE_CASES },
];

test.describe('Agent widget — form validation', { tag: '@regression' }, () => {
  test(`all ${AGENTS.length} widgets share the same form contract`, async ({ homePage }) => {
    const [first, ...others] = homePage.widgets();
    const expected = await first.formContract();
    expect(expected.hasCsrf).toBe(true);
    expect(expected.name.required && expected.phone.required).toBe(true);
    for (const widget of others) {
      expect(await widget.formContract(), widget.agent.iframeTitle).toEqual(expected);
    }
  });

  test.describe(`${primary.iframeTitle} widget`, () => {
    test('both fields are required', { tag: '@cross-browser' }, async ({ homePage, submitMock }) => {
      const widget = homePage.widget(primary);
      await widget.submit();
      expect(await widget.isValid('name')).toBe(false);
      expect(await widget.validationMessage('name')).not.toBe('');
      expect(await widget.isValid('phone')).toBe(false);
      await expect(widget.submitButton).toHaveText(HOME_CONTENT.widget.submitText);
      expect(submitMock.submits, 'empty form must not be submitted').toHaveLength(0);
    });

    test.describe('field rules', () => {
      // Same worker, in order, sharing one page (staging rate-limits by volume).
      // A failing case does not skip the rest.
      test.describe.configure({ mode: 'default' });

      let shared: Awaited<ReturnType<typeof openSharedHomePage>>;
      let home: HomePage;

      test.beforeAll(async ({ browser }, testInfo) => {
        shared = await openSharedHomePage(browser, testInfo);
        home = shared.homePage;
      });

      test.afterAll(async () => shared?.close());

      for (const { field, cases } of FIELDS) {
        for (const c of cases) {
          const title = `${field} "${c.value}" is ${c.valid ? 'accepted' : 'rejected'} (${c.why})`;
          const details = c.bug ? { tag: '@known-bug' } : { tag: '@cross-browser' };
          const expectation = `${field} "${c.value}" should be ${c.valid ? 'accepted' : 'rejected'}`;

          test(title, details, async () => {
            await knownBug(c.bug ?? '', expectation, !!c.bug);
            const widget = home.widget(primary);
            await widget.field(field).fill(c.value);
            expect(await widget.isValid(field)).toBe(c.valid);
          });
        }
      }
    });
  });
});
