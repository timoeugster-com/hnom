import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('Safe Entry renders the Demo banner with no axe violations', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('note', { name: 'Demo' })).toContainText('Simulated / Demo');

  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  expect(results.violations).toEqual([]);
});

test('loads no resources from other origins', async ({ page }) => {
  const external: string[] = [];
  page.on('request', (req) => {
    const url = new URL(req.url());
    if (url.hostname !== 'localhost' && url.hostname !== '127.0.0.1') external.push(req.url());
  });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(external).toEqual([]);
});
