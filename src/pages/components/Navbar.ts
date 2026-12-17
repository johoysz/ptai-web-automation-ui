import type { Locator, Page } from '@playwright/test';

/** Top navigation bar (role="navigation", aria-label="Main navigation"). */
export class Navbar {
  readonly root: Locator;
  readonly brandLink: Locator;
  readonly logo: Locator;
  readonly loginLink: Locator;
  readonly skipLink: Locator;

  constructor(page: Page) {
    this.root = page.getByRole('navigation', { name: 'Main navigation' });
    this.brandLink = this.root.getByRole('link', { name: /PhysiciansTrust\.AI/ });
    this.logo = this.root.getByRole('img', { name: 'PhysiciansTrust.AI logo' });
    this.loginLink = this.root.getByRole('link', { name: 'Login' });
    this.skipLink = page.getByRole('link', { name: 'Skip to main content' });
  }

  async clickLogin(): Promise<void> {
    await this.loginLink.click();
  }

  async clickBrand(): Promise<void> {
    await this.brandLink.click();
  }
}
