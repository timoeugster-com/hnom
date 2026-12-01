/** Shared helpers for screen-level tests: render the real app and walk it by role. */
import { fireEvent, render, screen, within } from '@testing-library/react';
import App from '../App';
import { LanguageProvider } from '../i18n';
import { en } from '../i18n/en';
import type { AppScreen } from '../state/session';

/** Fixed "now" so persona fixtures (relative dates) are deterministic. */
export const TEST_NOW = new Date('2026-11-30T12:00:00');

export function pinClock() {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(TEST_NOW);
}

export function renderApp() {
  return render(
    <LanguageProvider>
      <App />
    </LanguageProvider>,
  );
}

export const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));

export function onboard() {
  click(en.safeEntry.start);
  click(en.common.continue);
  fireEvent.click(screen.getByLabelText(en.recovery.acknowledge));
  click(en.common.continue);
  click(en.privacy.finish);
}

export function goToTab(tab: AppScreen) {
  const nav = screen.getByRole('navigation', { name: en.chrome.mainNavLabel });
  fireEvent.click(within(nav).getByRole('button', { name: en.tabs[tab] }));
}

export function switchPersona(id: 'A' | 'B') {
  fireEvent.click(screen.getByRole('button', { name: en.persona.names[id] }));
}

export function setLanguage(code: 'EN' | 'DE') {
  fireEvent.click(screen.getByRole('button', { name: code }));
}
