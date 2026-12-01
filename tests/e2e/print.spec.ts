import { expect, test } from '@playwright/test';
import type { ExportAudience } from '../../src/types/schema';
import { completeOnboarding, en, gotoTab, legalShortEn, selectExportAudience } from './helpers';

const BANNER = legalShortEn('EXPORT_SIMULATED_NOT_FOR_FILING');
const UPLOAD_SCOPE_ID = 'EXPORT_UPLOAD_TIME_SCOPE';

for (const audience of ['CivilCourt', 'CallPrepCard'] as const satisfies readonly ExportAudience[]) {
  test(`print preview for ${audience} hides app chrome and keeps the demo banners`, async ({ page }) => {
    await completeOnboarding(page);
    await gotoTab(page, 'export');
    await selectExportAudience(page, en.labels.exportAudience[audience]);
    const preview = page.getByTestId('print-preview');
    await expect(preview).toHaveAttribute('data-audience', audience);

    await page.emulateMedia({ media: 'print' });

    // Every piece of navigation chrome is display:none in print.
    const hidden = page.locator('[data-print-hide]');
    const n = await hidden.count();
    expect(n).toBeGreaterThan(0);
    const displays = await hidden.evaluateAll((els) => els.map((el) => getComputedStyle(el).display));
    expect(displays).toEqual(Array(n).fill('none'));
    for (const name of [en.chrome.quickExit, en.tabs.home]) {
      await expect(page.getByRole('button', { name, exact: true })).toBeHidden();
    }
    await expect(page.getByRole('navigation', { name: en.chrome.mainNavLabel })).toBeHidden();
    await expect(page.getByRole('tablist')).toBeHidden();

    // The not-for-filing header/footer and the upload-only timestamp disclaimer stay.
    for (const id of ['print-header', 'print-footer']) {
      const banner = page.getByTestId(id);
      await expect(banner).toBeVisible();
      await expect(banner).toHaveText(BANNER);
    }
    const uploadScope = preview.locator(`[data-legal-ref="${UPLOAD_SCOPE_ID}"]`).first();
    await expect(uploadScope).toBeVisible();

    // Back on screen, the chrome returns.
    await page.emulateMedia({ media: 'screen' });
    await expect(page.getByRole('button', { name: en.chrome.quickExit })).toBeVisible();
  });
}
