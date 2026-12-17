import type { Locator, Page } from '@playwright/test';

/** Global footer (role="contentinfo"): tagline, copyright and build number. */
export class Footer {
  readonly root: Locator;
  readonly build: Locator;

  constructor(page: Page) {
    this.root = page.getByRole('contentinfo');
    this.build = this.root.getByText(/^Build:/);
  }

  /** e.g. "v1.94.4-stg" — handy for tagging reports / vault notes with the build under test. */
  async buildVersion(): Promise<string> {
    const text = (await this.build.textContent()) ?? '';
    return text.replace('Build:', '').trim();
  }
}
