import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { AgentWidget } from './components/AgentWidget';
import { AGENTS, type Agent, type AgentSlug } from '@data/agents';
import { HOME_CONTENT } from '@data/home-content';

/** Public landing page "/" — hero text + one AgentWidget (iframe) per AI agent. */
export class HomePage extends BasePage {
  readonly path = '/';

  readonly heading: Locator;
  readonly subtitle: Locator;
  readonly description: Locator;
  /** Parent wrapper; gets class "loaded" once all iframes fired `load`. */
  readonly widgetContainer: Locator;
  readonly widgetIframes: Locator;

  constructor(page: Page) {
    super(page);
    // No semantic headings exist on this page (see BUG-005), so match by exact copy.
    this.heading = page.getByText(HOME_CONTENT.heading, { exact: true });
    // CSS: the subtitle is a plain <div> mixing <strong> and text; no role or unique text node to target.
    this.subtitle = page.locator('.subtitle');
    this.description = page.getByText(HOME_CONTENT.description, { exact: true });
    // CSS: layout wrapper with no role; its `loaded` class is the app's own readiness signal.
    this.widgetContainer = page.locator('.widget-container');
    this.widgetIframes = this.widgetContainer.locator('iframe');
  }

  /**
   * Ready = all iframes loaded (parent adds `.loaded`) AND the 0.8s `slideInFromRight`
   * entrance animation that `.loaded` triggers has finished. Measuring layout before the
   * animation ends gives bogus positions (cards still translated off-screen).
   */
  override async waitForReady(): Promise<void> {
    const container = this.widgetContainer.and(this.page.locator('.loaded'));
    await container.waitFor();
    await container.evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)));
  }

  widget(agentOrSlug: Agent | AgentSlug): AgentWidget {
    const agent =
      typeof agentOrSlug === 'string' ? AGENTS.find((a) => a.slug === agentOrSlug) : agentOrSlug;
    if (!agent) throw new Error(`Unknown agent slug: ${String(agentOrSlug)}`);
    return new AgentWidget(this.page, agent);
  }

  widgets(): AgentWidget[] {
    return AGENTS.map((a) => new AgentWidget(this.page, a));
  }

  /** How the widget cards are arranged: one row, a vertical stack, or anything else. */
  async widgetLayout(): Promise<'row' | 'stacked' | 'mixed'> {
    // Document coordinates (not viewport-relative boundingBox), so scrolling can't skew the result.
    const boxes = await this.widgetIframes.evaluateAll((frames) =>
      frames.map((f) => {
        const r = f.getBoundingClientRect();
        return { top: r.top + window.scrollY, bottom: r.bottom + window.scrollY };
      }),
    );
    const tolerance = 5;
    if (boxes.every((b) => Math.abs(b.top - boxes[0].top) < tolerance)) return 'row';
    if (boxes.every((b, i) => i === 0 || b.top >= boxes[i - 1].bottom - tolerance)) return 'stacked';
    return 'mixed';
  }

  /** True when the document is wider than the viewport (horizontal scrollbar). */
  async hasHorizontalOverflow(): Promise<boolean> {
    return this.page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
  }
}
