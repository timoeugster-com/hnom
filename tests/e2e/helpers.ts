/**
 * Shared helpers for the Step 5 guardrail suite. UI labels come from the EN
 * dictionary and legal texts from legalConstants.ts, so specs hard-code neither.
 */
import AxeBuilder from '@axe-core/playwright';
import { expect, type Locator, type Page } from '@playwright/test';
import { getLegalConstant, type LegalConstantId } from '../../src/data/legalConstants';
import { en } from '../../src/i18n/en';
import { QUICK_EXIT_URL } from '../../src/safety/quickExit';
import type { AppScreen } from '../../src/state/session';

export { en, QUICK_EXIT_URL };

export const APP_ORIGINS = new Set(['http://localhost:4173', 'http://127.0.0.1:4173']);

/** Main tabs in on-screen order (mirrors APP_SCREENS; kept literal so specs read clearly). */
export const TABS: readonly AppScreen[] = ['home', 'capture', 'timeline', 'patterns', 'export', 'caseHub', 'rights', 'settings'];

export const legalShortEn = (id: LegalConstantId): string => {
  const c = getLegalConstant(id);
  return c.shortEn ?? c.valueOrRule;
};

declare global {
  interface Window {
    __historyCalls: number;
  }
}

/** Counts any pushState/replaceState call the app might make. */
export async function installHistoryGuard(page: Page) {
  await page.addInitScript(() => {
    window.__historyCalls = 0;
    const wrap = (name: 'pushState' | 'replaceState') => {
      const original = history[name].bind(history);
      history[name] = (...args: Parameters<History['pushState']>) => {
        window.__historyCalls += 1;
        return original(...args);
      };
    };
    wrap('pushState');
    wrap('replaceState');
  });
}

export async function historySnapshot(page: Page) {
  return page.evaluate(() => ({ length: history.length, calls: window.__historyCalls }));
}

/** Aborts and records every request that leaves the local preview server. */
export async function blockExternal(page: Page): Promise<string[]> {
  const external: string[] = [];
  await page.route('**/*', (route) => {
    const url = route.request().url();
    if (url.startsWith('data:') || url.startsWith('blob:') || APP_ORIGINS.has(new URL(url).origin)) {
      return route.continue();
    }
    external.push(url);
    return route.abort();
  });
  return external;
}

export const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const button = (page: Page | Locator, name: string | RegExp) => page.getByRole('button', { name, exact: typeof name === 'string' });

export const heading = (page: Page, name: string) => page.getByRole('heading', { level: 1, name });

export async function startOnboarding(page: Page) {
  await page.goto('/');
  await expect(heading(page, en.safeEntry.title)).toBeVisible();
}

/** Safe Entry -> Sign-Up -> Recovery Code -> Who Can See This? -> Home, with an optional check after each step. */
export async function completeOnboarding(page: Page, afterStep?: (step: string) => Promise<void>) {
  const step = async (name: string) => {
    if (afterStep) await afterStep(name);
  };
  await startOnboarding(page);
  await step('safeEntry');
  await button(page, en.safeEntry.start).click();
  await expect(heading(page, en.signUp.title)).toBeVisible();
  await step('signUp');
  await button(page, en.common.continue).click();
  await expect(heading(page, en.recovery.title)).toBeVisible();
  await page.getByLabel(en.recovery.acknowledge).check();
  await step('recoveryCode');
  await button(page, en.common.continue).click();
  await expect(heading(page, en.privacy.title)).toBeVisible();
  await step('whoCanSee');
  await button(page, en.privacy.finish).click();
  await expect(mainNav(page)).toBeVisible();
  await step('home');
}

export const mainNav = (page: Page) => page.getByRole('navigation', { name: en.chrome.mainNavLabel });

export async function gotoTab(page: Page, tab: AppScreen) {
  const tabButton = button(mainNav(page), en.tabs[tab]);
  await tabButton.click();
  await expect(tabButton).toHaveAttribute('aria-current', 'page');
}

export async function setHighContrast(page: Page, on: boolean) {
  const toggle = page.getByTestId('toggle-high-contrast');
  if ((await toggle.getAttribute('aria-checked')) !== String(on)) await toggle.click();
  await expect(page.locator('.app-root')).toHaveAttribute('data-contrast', on ? 'high' : 'normal');
}

export async function openSupportDirectory(page: Page) {
  await gotoTab(page, 'rights');
  await button(page, en.rights.openDirectory).click();
  const dialog = page.getByRole('dialog', { name: en.rights.directory.title });
  await expect(dialog).toBeVisible();
  return dialog;
}

export async function openVoiceWarning(page: Page) {
  await gotoTab(page, 'capture');
  await page.getByRole('button', { name: new RegExp(`^${escapeRegExp(en.capture.inputs.VoiceMemo.title)}`) }).click();
  const modal = page.getByRole('alertdialog', { name: en.voiceWarning.title });
  await expect(modal).toBeVisible();
  return modal;
}

export async function selectExportAudience(page: Page, label: string) {
  const tab = page.getByRole('tab', { name: new RegExp(`^${escapeRegExp(label)}`) });
  await tab.click();
  await expect(tab).toHaveAttribute('aria-selected', 'true');
}

const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'];

/** axe-core scan with a readable failure message. */
export async function expectNoAxeViolations(page: Page, label: string) {
  const results = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
  const summary = results.violations.map(
    (v) => `${v.id} (${v.impact}): ${v.help}\n    ${v.nodes.map((n) => n.target.join(' ')).slice(0, 5).join('\n    ')}`,
  );
  expect(summary, `axe violations on "${label}"`).toEqual([]);
}

/** Selector-free description of the focused element, for keyboard-trap checks. */
export async function focusedInside(locator: Locator): Promise<boolean> {
  return locator.evaluate((el) => el.contains(document.activeElement));
}
