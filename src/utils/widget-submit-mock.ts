import type { Page, Request } from '@playwright/test';

/**
 * Intercepts the widget form POST so tests never trigger a real AI phone call (ADR-001).
 * GET requests (loading the iframe) pass through untouched.
 *
 * The response is held until `release()` is called, so tests can assert the in-flight
 * UI state (spinner, disabled button) before the iframe navigates to the response.
 */
export interface CapturedSubmit {
  slug: string;
  form: Record<string, string>;
  request: Request;
}

export interface WidgetSubmitMock {
  submits: CapturedSubmit[];
  /** Resolves when the next POST arrives. */
  waitForSubmit(): Promise<CapturedSubmit>;
  /** Let held POSTs complete with the stub response. */
  release(): void;
}

export const STUB_RESPONSE_HTML =
  '<!DOCTYPE html><html><body><div data-testid="mock-response">Mocked submit OK</div></body></html>';

export async function mockWidgetSubmit(page: Page): Promise<WidgetSubmitMock> {
  const submits: CapturedSubmit[] = [];
  const waiters: Array<(s: CapturedSubmit) => void> = [];
  let releaseGate!: () => void;
  const gate = new Promise<void>((r) => (releaseGate = r));

  await page.route('**/iframe_widget/*', async (route) => {
    const request = route.request();
    if (request.method() !== 'POST') return route.fallback();

    const slug = new URL(request.url()).pathname.split('/').pop() ?? '';
    const form = Object.fromEntries(new URLSearchParams(request.postData() ?? ''));
    const captured = { slug, form, request };
    submits.push(captured);
    waiters.splice(0).forEach((w) => w(captured));

    await gate;
    await route.fulfill({ status: 200, contentType: 'text/html', body: STUB_RESPONSE_HTML });
  });

  return {
    submits,
    waitForSubmit: () => new Promise((resolve) => waiters.push(resolve)),
    release: () => releaseGate(),
  };
}

/**
 * Makes one widget iframe hang forever (its GET never answers), to simulate a slow/broken
 * widget. Used to check that the remaining widgets still appear (BUG-012).
 */
export async function hangWidget(page: Page, slug: string): Promise<void> {
  await page.route(`**/iframe_widget/${slug}`, (route) =>
    route.request().method() === 'GET' ? new Promise<void>(() => {}) : route.fallback(),
  );
}
