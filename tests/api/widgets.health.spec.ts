import { test, expect } from '@playwright/test';
import { AGENTS } from '@data/agents';

/** Fast HTTP checks (no browser) that the pages behind the home page are up. */
test.describe('Widget endpoints — health', { tag: ['@smoke', '@api'] }, () => {
  test('home page responds 200', async ({ request }) => {
    const res = await request.get('/');
    expect(res.status()).toBe(200);
  });

  for (const agent of AGENTS) {
    test(`/iframe_widget/${agent.slug} responds 200 with a CSRF form`, async ({ request }) => {
      const res = await request.get(`/iframe_widget/${agent.slug}`);
      expect(res.status()).toBe(200);
      const html = await res.text();
      expect(html).toContain(agent.heading);
      expect(html).toMatch(/name="csrf_token"/);
    });
  }

  test('unknown widget responds 404', async ({ request }) => {
    const res = await request.get('/iframe_widget/does_not_exist');
    expect(res.status()).toBe(404);
  });
});
