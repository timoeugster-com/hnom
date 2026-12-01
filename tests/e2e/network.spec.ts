import { expect, test } from '@playwright/test';
import { de } from '../../src/i18n/de';
import { EXPORT_AUDIENCES } from '../../src/types/schema';
import {
  APP_ORIGINS,
  TABS,
  blockExternal,
  button,
  completeOnboarding,
  en,
  gotoTab,
  openSupportDirectory,
  openVoiceWarning,
  selectExportAudience,
  setHighContrast,
} from './helpers';

test('a full walkthrough and persona switch make zero outbound requests', async ({ page }) => {
  const external = await blockExternal(page);
  const sameOrigin: string[] = [];
  page.on('request', (req) => {
    if (APP_ORIGINS.has(new URL(req.url()).origin)) sameOrigin.push(req.url());
  });

  await completeOnboarding(page);
  for (const tab of TABS) await gotoTab(page, tab);

  // Persona switch both ways, re-visiting data-heavy screens each time.
  for (const id of ['B', 'A'] as const) {
    await button(page, en.persona.names[id]).click();
    await expect(button(page, en.persona.names[id])).toHaveAttribute('aria-pressed', 'true');
    await gotoTab(page, 'timeline');
    await gotoTab(page, 'patterns');
  }

  await gotoTab(page, 'export');
  for (const a of EXPORT_AUDIENCES) await selectExportAudience(page, en.labels.exportAudience[a]);

  await setHighContrast(page, true);
  await gotoTab(page, 'rights');
  await page.locator('[data-testid^="myth-"] button[aria-expanded]').first().click();
  const dialog = await openSupportDirectory(page);
  await button(dialog, en.rights.directory.close).click();
  await setHighContrast(page, false);

  const modal = await openVoiceWarning(page);
  await button(modal, en.voiceWarning.cancel).click();

  // Language switch: walk two tabs in German, then back to English.
  await button(page, 'DE').click();
  const deNav = page.getByRole('navigation', { name: de.chrome.mainNavLabel });
  await button(deNav, de.tabs.rights).click();
  await button(deNav, de.tabs.home).click();
  await button(page, 'EN').click();
  await gotoTab(page, 'home');

  await page.waitForLoadState('networkidle');
  expect(external).toEqual([]);
  expect(sameOrigin.length).toBeGreaterThan(0);

  // Nothing in the document points off-origin: no external scripts, stylesheets or fonts.
  const offOrigin = await page.evaluate((origins) => {
    const urls = [
      ...[...document.querySelectorAll<HTMLScriptElement>('script[src]')].map((s) => s.src),
      ...[...document.querySelectorAll<HTMLLinkElement>('link[href]')].map((l) => l.href),
      ...performance.getEntriesByType('resource').map((r) => r.name),
    ];
    return urls.filter((u) => !origins.includes(new URL(u).origin));
  }, [...APP_ORIGINS]);
  expect(offOrigin).toEqual([]);
});
