import { test, expect } from '@fixtures/test';
import { knownBug } from '@utils/known-bug';
import { AGENTS } from '@data/agents';
import { HOME_CONTENT } from '@data/home-content';

test.describe('Home page — layout & content', { tag: '@regression' }, () => {
  test('shows navbar with brand and Login', { tag: '@smoke' }, async ({ homePage }) => {
    await expect(homePage.navbar.root).toBeVisible();
    await expect(homePage.navbar.logo).toBeVisible();
    await expect(homePage.navbar.brandLink).toContainText(HOME_CONTENT.brandName);
    await expect(homePage.navbar.loginLink).toBeVisible();
  });

  test('shows hero heading, subtitle and call to action', { tag: '@smoke' }, async ({ homePage }) => {
    await expect(homePage.heading).toBeVisible();
    await expect(homePage.subtitle).toContainText(HOME_CONTENT.subtitleLead);
    await expect(homePage.subtitle).toContainText(HOME_CONTENT.subtitleBody);
    await expect(homePage.description).toBeVisible();
  });

  test(`renders exactly ${AGENTS.length} agent widgets`, { tag: '@smoke' }, async ({ homePage }) => {
    await expect(homePage.widgetIframes).toHaveCount(AGENTS.length);
    await expect(homePage.widgetContainer).toHaveClass(/\bloaded\b/);
  });

  for (const agent of AGENTS) {
    test(`widget "${agent.iframeTitle}" shows its content and form`, { tag: '@smoke' }, async ({ homePage }) => {
      const widget = homePage.widget(agent);
      await expect(widget.iframe).toBeVisible();
      await expect(widget.logo).toBeVisible();
      await expect(widget.logo).toHaveAttribute('src', new RegExp(agent.logo));
      await expect(widget.heading).toBeVisible();
      await expect(widget.subtitle).toBeVisible();
      await expect(widget.nameInput).toBeEditable();
      await expect(widget.nameInput).toHaveAttribute('placeholder', HOME_CONTENT.widget.namePlaceholder);
      await expect(widget.phoneInput).toBeEditable();
      await expect(widget.phoneInput).toHaveAttribute('placeholder', HOME_CONTENT.widget.phonePlaceholder);
      await expect(widget.submitButton).toHaveText(HOME_CONTENT.widget.submitText);
      await expect(widget.submitButton).toBeEnabled();
      await expect(widget.csrfToken).toHaveAttribute('value', /.{20,}/);
    });
  }

  test('footer shows tagline, copyright and build number', { tag: '@smoke' }, async ({ homePage }) => {
    const { footer } = homePage;
    await expect(footer.root).toContainText(HOME_CONTENT.footer.madeWith);
    await expect(footer.root).toContainText(HOME_CONTENT.footer.copyright);
    await expect(footer.build).toHaveText(HOME_CONTENT.footer.build);
    test.info().annotations.push({ type: 'build', description: await footer.buildVersion() });
  });

  test('widget logos have descriptive alt text', { tag: '@known-bug' }, async ({ homePage }) => {
    await knownBug('BUG-006', 'every widget logo has alt="Demo Logo"');
    for (const widget of homePage.widgets()) {
      await expect(widget.logo).not.toHaveAttribute('alt', 'Demo Logo');
    }
  });

  test('document title reflects the brand', { tag: '@known-bug' }, async ({ homePage }) => {
    await knownBug('BUG-006', '<title> is "Health Trust AI" instead of PhysiciansTrust.AI');
    await expect(homePage.page).toHaveTitle(/PhysiciansTrust\.AI/);
  });
});
