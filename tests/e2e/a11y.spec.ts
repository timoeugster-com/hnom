import { expect, test } from '@playwright/test';
import { de } from '../../src/i18n/de';
import { EXPORT_AUDIENCES } from '../../src/types/schema';
import {
  TABS,
  button,
  completeOnboarding,
  en,
  escapeRegExp,
  expectNoAxeViolations,
  focusedInside,
  gotoTab,
  openSupportDirectory,
  openVoiceWarning,
  selectExportAudience,
  setHighContrast,
} from './helpers';

test.describe('axe-core scans', () => {
  test('onboarding screens and every main tab', async ({ page }) => {
    await completeOnboarding(page, (step) => expectNoAxeViolations(page, step));
    for (const tab of TABS) {
      await gotoTab(page, tab);
      await expectNoAxeViolations(page, tab);
    }
  });

  test('every export audience, including the Migrationsamt stub', async ({ page }) => {
    await completeOnboarding(page);
    await gotoTab(page, 'export');
    for (const a of EXPORT_AUDIENCES) {
      await selectExportAudience(page, en.labels.exportAudience[a]);
      await expectNoAxeViolations(page, `export: ${a}`);
    }
  });

  test('High-Contrast mode on onboarding and core screens', async ({ page }) => {
    await page.goto('/');
    await setHighContrast(page, true);
    await completeOnboarding(page, (step) => expectNoAxeViolations(page, `high contrast: ${step}`));
    for (const tab of TABS) {
      await gotoTab(page, tab);
      await expectNoAxeViolations(page, `high contrast: ${tab}`);
    }
  });

  test('expanded Myth accordion and open Support Directory drawer', async ({ page }) => {
    await completeOnboarding(page);
    await gotoTab(page, 'rights');
    const firstMyth = page.locator('[data-testid^="myth-"] button[aria-expanded]').first();
    await firstMyth.click();
    await expect(firstMyth).toHaveAttribute('aria-expanded', 'true');
    await expectNoAxeViolations(page, 'myth expanded');

    await openSupportDirectory(page);
    await expectNoAxeViolations(page, 'support directory open');

    await page.keyboard.press('Escape');
    await setHighContrast(page, true);
    await openSupportDirectory(page);
    await expectNoAxeViolations(page, 'support directory open (high contrast)');
  });

  test('voice-recording warning and delete-everything confirmation', async ({ page }) => {
    await completeOnboarding(page);
    await openVoiceWarning(page);
    await expectNoAxeViolations(page, 'voice warning');
    await page.keyboard.press('Escape');

    await gotoTab(page, 'settings');
    await button(page, en.deleteEverything.button).click();
    await expect(page.getByRole('alertdialog', { name: en.deleteEverything.confirmTitle })).toBeVisible();
    await expectNoAxeViolations(page, 'delete confirmation');
  });

  test('German language variant', async ({ page }) => {
    await completeOnboarding(page);
    await button(page, 'DE').click();
    await expectNoAxeViolations(page, 'DE home');
    await button(page.getByRole('navigation', { name: de.chrome.mainNavLabel }), de.tabs.rights).click();
    await expectNoAxeViolations(page, 'DE rights');
  });
});

test.describe('keyboard navigation', () => {
  test('Support Directory traps Tab, closes on Escape and restores focus', async ({ page }) => {
    await completeOnboarding(page);
    const dialog = await openSupportDirectory(page);
    const close = button(dialog, en.rights.directory.close);
    await expect(close).toBeFocused();

    // Shift+Tab from the first control wraps to the last.
    await page.keyboard.press('Shift+Tab');
    expect(await focusedInside(dialog)).toBe(true);
    await expect(close).not.toBeFocused();

    // Tab from the last control wraps back to the first.
    await page.keyboard.press('Tab');
    await expect(close).toBeFocused();

    // Tab through the whole drawer twice: focus never leaves it.
    const count = await dialog.locator('a[href], button:not([disabled])').count();
    for (let i = 0; i < count * 2 + 2; i++) {
      await page.keyboard.press('Tab');
      expect(await focusedInside(dialog), `focus after Tab #${i + 1}`).toBe(true);
    }

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(button(page, en.rights.openDirectory)).toBeFocused();
  });

  test('voice warning keeps focus on its two choices and Escape cancels', async ({ page }) => {
    await completeOnboarding(page);
    const modal = await openVoiceWarning(page);
    const cancel = button(modal, en.voiceWarning.cancel);
    const confirm = button(modal, en.voiceWarning.confirm);
    await expect(cancel).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(confirm).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(cancel).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(confirm).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(modal).toBeHidden();
    // Cancelled: voice memo is not selected.
    await expect(page.getByRole('button', { name: new RegExp(`^${escapeRegExp(en.capture.inputs.VoiceMemo.title)}`) })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  test('delete-everything confirmation traps Tab and Escape returns focus', async ({ page }) => {
    await completeOnboarding(page);
    await gotoTab(page, 'settings');
    await button(page, en.deleteEverything.button).click();
    const confirmBox = page.getByRole('alertdialog', { name: en.deleteEverything.confirmTitle });
    const cancel = button(confirmBox, en.deleteEverything.cancel);
    const confirm = button(confirmBox, en.deleteEverything.confirm);
    await expect(cancel).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(confirm).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(cancel).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(confirmBox).toBeHidden();
    await expect(button(page, en.deleteEverything.button)).toBeFocused();
  });

  test('Myth accordion toggles with Enter and Space', async ({ page }) => {
    await completeOnboarding(page);
    await gotoTab(page, 'rights');
    const myth = page.locator('[data-testid^="myth-"]').first();
    const toggle = myth.locator('button[aria-expanded]');
    const panel = myth.getByTestId('myth-panel');
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(panel).toBeVisible();
    await page.keyboard.press('Space');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(panel).toBeHidden();
  });
});
