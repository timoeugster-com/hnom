import { expect, test, type Page } from '@playwright/test';
import {
  QUICK_EXIT_URL,
  TABS,
  button,
  completeOnboarding,
  en,
  gotoTab,
  historySnapshot,
  installHistoryGuard,
  openSupportDirectory,
  startOnboarding,
} from './helpers';

/** Serve a local stub for the Quick-Exit target so nothing leaves the machine. */
async function stubQuickExitTarget(page: Page) {
  const hits: string[] = [];
  await page.route(`${QUICK_EXIT_URL}/**`, (route) => {
    hits.push(route.request().url());
    return route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>stub</title><p>Weather stub</p>' });
  });
  return hits;
}

async function quickExitAndAssertReplace(page: Page) {
  const before = await historySnapshot(page);
  const hits = await stubQuickExitTarget(page);
  await page.getByRole('button', { name: en.chrome.quickExit }).click();
  await page.waitForURL(`${QUICK_EXIT_URL}/**`);
  expect(hits.length).toBeGreaterThan(0);
  expect(new URL(page.url()).origin).toBe(QUICK_EXIT_URL);
  // location.replace swaps the current entry: the history length must not grow.
  const after = await page.evaluate(() => history.length);
  expect(after).toBe(before.length);
}

test.beforeEach(async ({ page }) => {
  await installHistoryGuard(page);
});

test('onboarding and every tab never add a browser history entry', async ({ page }) => {
  let initial: number | undefined;
  await completeOnboarding(page, async (step) => {
    const snap = await historySnapshot(page);
    initial ??= snap.length;
    expect(snap, `history after ${step}`).toEqual({ length: initial, calls: 0 });
  });

  for (const tab of TABS) {
    await gotoTab(page, tab);
    expect(await historySnapshot(page), `history after ${tab}`).toEqual({ length: initial, calls: 0 });
  }

  // Zero-history jump from the support directory to the Call Prep Card.
  const dialog = await openSupportDirectory(page);
  await button(dialog, en.rights.directory.openCallPrep).click();
  await expect(page.getByTestId('print-preview')).toHaveAttribute('data-audience', 'CallPrepCard');
  expect(await historySnapshot(page)).toEqual({ length: initial, calls: 0 });
});

test('Quick-Exit replaces the page with the weather site from Home', async ({ page }) => {
  await completeOnboarding(page);
  await quickExitAndAssertReplace(page);
});

test('Quick-Exit works mid-onboarding', async ({ page }) => {
  await startOnboarding(page);
  await button(page, en.safeEntry.start).click();
  await quickExitAndAssertReplace(page);
});

test('Quick-Exit stays reachable above the open support directory', async ({ page }) => {
  await completeOnboarding(page);
  await openSupportDirectory(page);
  await quickExitAndAssertReplace(page);
});
