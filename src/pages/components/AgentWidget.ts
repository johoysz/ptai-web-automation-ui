import type { FrameLocator, Locator, Page } from '@playwright/test';
import type { Agent } from '@data/agents';

export type WidgetField = 'name' | 'phone';

/**
 * One "Try the agent" card. Each card is a same-origin <iframe src="/iframe_widget/<slug>">,
 * so every locator lives inside `frame`. The same class works on the home page (via iframe)
 * and could be reused on the standalone widget URL.
 */
export class AgentWidget {
  readonly iframe: Locator;
  readonly frame: FrameLocator;
  readonly logo: Locator;
  readonly heading: Locator;
  readonly subtitle: Locator;
  readonly nameInput: Locator;
  readonly phoneInput: Locator;
  readonly submitButton: Locator;
  readonly csrfToken: Locator;

  constructor(
    page: Page,
    readonly agent: Agent,
  ) {
    this.iframe = page.getByTitle(agent.iframeTitle, { exact: true });
    this.frame = this.iframe.contentFrame();
    this.logo = this.frame.getByRole('img');
    this.heading = this.frame.getByText(agent.heading, { exact: true });
    this.subtitle = this.frame.getByText(agent.subtitle, { exact: true });
    this.nameInput = this.frame.getByLabel('Your Name');
    this.phoneInput = this.frame.getByLabel('Your Phone Number');
    // Button text is cleared while loading, so don't locate it by name.
    this.submitButton = this.frame.locator('button[type="submit"]');
    // CSS: hidden input has no role/label; matched by its form field name.
    this.csrfToken = this.frame.locator('input[name="csrf_token"]');
  }

  /** Relative URL the form POSTs to (form has no action → posts to itself). */
  get submitPath(): string {
    return `/iframe_widget/${this.agent.slug}`;
  }

  field(field: WidgetField): Locator {
    return field === 'name' ? this.nameInput : this.phoneInput;
  }

  async fill(lead: { name?: string; phone?: string }): Promise<void> {
    if (lead.name !== undefined) await this.nameInput.fill(lead.name);
    if (lead.phone !== undefined) await this.phoneInput.fill(lead.phone);
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  async fillAndSubmit(lead: { name: string; phone: string }): Promise<void> {
    await this.fill(lead);
    await this.submit();
  }

  /**
   * The form's validation contract: attributes that define what users may enter.
   * Lets one spec prove all widgets share the same template, so the full case table
   * only needs to run against one of them.
   */
  async formContract() {
    const attrs = (el: HTMLInputElement) => ({
      type: el.type,
      required: el.required,
      pattern: el.pattern,
      title: el.title,
      placeholder: el.placeholder,
    });
    return {
      name: await this.nameInput.evaluate(attrs),
      phone: await this.phoneInput.evaluate(attrs),
      submitType: await this.submitButton.getAttribute('type'),
      hasCsrf: (await this.csrfToken.count()) === 1,
    };
  }

  /** HTML5 constraint validation state of a field (ValidityState.valid). */
  async isValid(field: WidgetField): Promise<boolean> {
    return this.field(field).evaluate((el: HTMLInputElement) => el.validity.valid);
  }

  async validationMessage(field: WidgetField): Promise<string> {
    return this.field(field).evaluate((el: HTMLInputElement) => el.validationMessage);
  }
}
