import type { Locator, Page } from '@playwright/test';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

/**
 * Shared behaviour for every page: navigation and the global navbar/footer components.
 * Page objects expose locators + user actions. Assertions belong in specs.
 */
export abstract class BasePage {
  /** Path relative to baseURL, e.g. "/" */
  abstract readonly path: string;

  readonly navbar: Navbar;
  readonly footer: Footer;
  /** Accessibility landmarks every page should have. */
  readonly mainLandmark: Locator;
  readonly pageHeading: Locator;

  constructor(readonly page: Page) {
    this.navbar = new Navbar(page);
    this.footer = new Footer(page);
    this.mainLandmark = page.getByRole('main');
    this.pageHeading = page.getByRole('heading', { level: 1 });
  }

  async goto(options: { waitForReady?: boolean } = {}): Promise<void> {
    const response = await this.page.goto(this.path);
    const status = response?.status() ?? 0;
    if (status === 403 || status === 429) {
      // Staging's edge blocks bursts of traffic. Fail fast with a clear cause instead of a vague timeout.
      throw new Error(
        `HTTP ${status} from ${this.page.url()}: staging rate limiting / WAF. Lower WORKERS (see .env.example).`,
      );
    }
    if (status >= 400) throw new Error(`HTTP ${status} loading ${this.page.url()}`);
    if (options.waitForReady !== false) await this.waitForReady();
  }

  /** Override when a page has its own "ready" signal. */
  async waitForReady(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }
}
