import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import { LanguageProvider } from './i18n';
import { quickExit } from './safety/quickExit';
import { APP_SCREENS } from './state/session';
import { en } from './i18n/en';

vi.mock('./safety/quickExit', () => ({
  QUICK_EXIT_URL: 'https://www.meteoschweiz.admin.ch',
  quickExit: vi.fn(),
}));

function renderApp() {
  return render(
    <LanguageProvider>
      <App />
    </LanguageProvider>,
  );
}

const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));

/** Safe Entry → Sign-up → Recovery → Who can see → Home. */
function onboard() {
  click(en.safeEntry.start);
  click(en.common.continue);
  fireEvent.click(screen.getByLabelText(en.recovery.acknowledge));
  click(en.common.continue);
  click(en.privacy.finish);
}

function goToTab(tab: (typeof APP_SCREENS)[number]) {
  const nav = screen.getByRole('navigation', { name: en.chrome.mainNavLabel });
  fireEvent.click(within(nav).getByRole('button', { name: en.tabs[tab] }));
}

function expectDemoBanner() {
  expect(screen.getByRole('note', { name: 'Demo' })).toHaveTextContent(en.common.demoBadge);
}

function expectNoEmailInputs(container: HTMLElement) {
  expect(
    container.querySelectorAll('input[type="email" i], input[autocomplete*="email" i], input[name*="mail" i]'),
  ).toHaveLength(0);
}

/** Runs `check` on every screen reachable in Pass 1. */
function walkAllScreens(container: HTMLElement, check: () => void) {
  check(); // Safe Entry
  click(en.safeEntry.start);
  check(); // Sign-up
  click(en.common.continue);
  check(); // Recovery code
  fireEvent.click(screen.getByLabelText(en.recovery.acknowledge));
  click(en.common.continue);
  check(); // Who can see this?
  click(en.privacy.finish);
  for (const tab of APP_SCREENS) {
    goToTab(tab);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    check();
  }
  click(en.settings.privacyLink);
  check(); // Who can see this? (from Settings)
  expectNoEmailInputs(container);
}

describe('zero-history navigation', () => {
  it('never adds history entries across every screen and language switch', () => {
    const push = vi.spyOn(window.history, 'pushState');
    const replace = vi.spyOn(window.history, 'replaceState');
    const lengthBefore = window.history.length;
    const hashBefore = window.location.hash;

    const { container } = renderApp();
    walkAllScreens(container, () => {
      fireEvent.click(screen.getByRole('button', { name: 'DE' }));
      fireEvent.click(screen.getByRole('button', { name: 'EN' }));
    });

    expect(window.history.length).toBe(lengthBefore);
    expect(window.location.hash).toBe(hashBefore);
    expect(push).not.toHaveBeenCalled();
    expect(replace).not.toHaveBeenCalled();
  });

  it('uses buttons, not links, for in-app navigation', () => {
    renderApp();
    onboard();
    const nav = screen.getByRole('navigation', { name: en.chrome.mainNavLabel });
    expect(within(nav).queryAllByRole('link')).toHaveLength(0);
    expect(within(nav).getByRole('button', { name: en.tabs.home })).toHaveAttribute('aria-current', 'page');
  });
});

describe('persistent safety chrome', () => {
  it('shows the Demo banner on every screen', () => {
    const { container } = renderApp();
    walkAllScreens(container, expectDemoBanner);
  });

  it('shows Quick-Exit and the honest private-window note on every screen', () => {
    const { container } = renderApp();
    walkAllScreens(container, () => {
      expect(screen.getByRole('button', { name: en.chrome.quickExit })).toHaveAccessibleDescription(
        en.chrome.quickExitNote,
      );
    });
  });

  it('Quick-Exit calls quickExit() from onboarding and from inside the app', () => {
    renderApp();
    click(en.chrome.quickExit);
    expect(quickExit).toHaveBeenCalledTimes(1);
    onboard();
    goToTab('settings');
    click(en.chrome.quickExit);
    expect(quickExit).toHaveBeenCalledTimes(2);
    // Called with no arguments, i.e. the real window.location.
    expect(vi.mocked(quickExit).mock.calls.every((args) => args.length === 0)).toBe(true);
  });

  it('switches language in memory without touching storage', () => {
    const setItem = vi.spyOn(Storage.prototype, 'setItem');
    renderApp();
    fireEvent.click(screen.getByRole('button', { name: 'DE' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Bevor Sie beginnen');
    expect(screen.getByRole('note', { name: 'Demo' })).toHaveTextContent('Simuliert / Demo');
    expect(screen.getByRole('button', { name: 'DE' })).toHaveAttribute('aria-pressed', 'true');
    expect(setItem).not.toHaveBeenCalled();
  });

  it('separates 117/144 (acute danger) from 142 (counselling, not dispatch), each with a status badge', () => {
    renderApp();
    const strip = screen.getByRole('complementary', { name: en.chrome.emergencyRegionLabel });
    const acute = within(strip).getByRole('region', { name: en.chrome.emergencyAcuteHeading });
    const talk = within(strip).getByRole('region', { name: en.chrome.emergencyTalkHeading });

    expect(within(acute).getByRole('link', { name: /117/ })).toHaveAttribute('href', 'tel:117');
    expect(within(acute).getByRole('link', { name: /144/ })).toHaveAttribute('href', 'tel:144');
    expect(within(acute).queryByRole('link', { name: /142/ })).toBeNull();

    expect(within(talk).getByRole('link', { name: /142/ })).toHaveAttribute('href', 'tel:142');
    expect(talk).toHaveTextContent(/not emergency dispatch/i);
    expect(talk).toHaveTextContent(/confidential 24\/7/i);

    expect(strip.querySelectorAll('[data-status]')).toHaveLength(3);
  });
});

describe('pseudonymous sign-up and recovery code', () => {
  it('has no text inputs at all on sign-up, and no email inputs anywhere', () => {
    const { container } = renderApp();
    click(en.safeEntry.start);
    expect(screen.queryAllByRole('textbox')).toHaveLength(0);
    expect(container.querySelectorAll('input:not([type="checkbox"])')).toHaveLength(0);
    expect(screen.getByText(en.signUp.noPersonalData)).toBeInTheDocument();
    expect(screen.getByText(en.common.demoBadge, { selector: 'main span' })).toBeInTheDocument();
  });

  it('shows a simulated recovery phrase and requires acknowledgement', () => {
    renderApp();
    click(en.safeEntry.start);
    click(en.common.continue);
    expect(screen.getByText(en.common.demoBadge, { selector: 'main span' })).toBeInTheDocument();
    expect(within(screen.getByTestId('recovery-phrase')).getAllByRole('listitem')).toHaveLength(8);
    expect(screen.getByText(en.recovery.noResetEmail)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: en.common.continue })).toBeDisabled();
    fireEvent.click(screen.getByLabelText(en.recovery.acknowledge));
    expect(screen.getByRole('button', { name: en.common.continue })).toBeEnabled();
  });
});

describe('Quiet Mode', () => {
  it('hides activity cards but keeps in-app reminders visible', () => {
    renderApp();
    onboard();
    expect(screen.getByTestId('activity-cards')).toBeInTheDocument();
    expect(screen.getByTestId('reminders')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('switch', { name: en.home.quietModeLabel }));
    expect(screen.queryByTestId('activity-cards')).toBeNull();
    expect(screen.queryByText(en.home.activity.messageLogged.title)).toBeNull();
    expect(screen.getByTestId('quiet-card')).toBeInTheDocument();
    expect(screen.getByTestId('reminders')).toHaveTextContent(en.home.reminders.complaintWindow.title);
  });

  it('shows the complaint reminder without any countdown or computed date', () => {
    renderApp();
    onboard();
    const reminders = screen.getByTestId('reminders');
    expect(reminders).toHaveTextContent(/lawyer or Opferhilfe/);
    expect(reminders.textContent).not.toMatch(/\d+\s*(days?|weeks?|months?)\s*(left|remaining)/i);
  });
});

describe('notifications', () => {
  it('are off and never requested', () => {
    const requestPermission = vi.fn();
    vi.stubGlobal('Notification', Object.assign(vi.fn(), { requestPermission, permission: 'default' }));
    const { container } = renderApp();
    walkAllScreens(container, () => undefined);
    goToTab('settings');
    expect(screen.getByTestId('notifications-status')).toHaveTextContent(en.settings.notificationsStatus);
    expect(requestPermission).not.toHaveBeenCalled();
    expect(Notification).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
  });
});

describe('Delete everything', () => {
  it('wipes all session state and returns to Safe Entry, keeping the language', () => {
    renderApp();
    onboard();
    const firstPseudonym = screen.getByRole('heading', { level: 1 }).textContent;
    fireEvent.click(screen.getByRole('switch', { name: en.home.quietModeLabel }));
    goToTab('settings');
    fireEvent.click(screen.getByRole('button', { name: 'DE' }));

    click('Alles löschen');
    expect(screen.getByRole('alertdialog')).toBeInTheDocument();
    click('Ja, alles löschen');

    // Back at Safe Entry, still in German, with no tabs and a calm confirmation.
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Bevor Sie beginnen');
    expect(screen.getByRole('status')).toHaveTextContent('Alle Demo-Daten wurden gelöscht.');
    expect(screen.queryByRole('navigation')).toBeNull();

    // Re-onboarding starts from scratch: fresh recovery acknowledgement, Quiet Mode off.
    fireEvent.click(screen.getByRole('button', { name: 'EN' }));
    click(en.safeEntry.start);
    click(en.common.continue);
    expect(screen.getByLabelText(en.recovery.acknowledge)).not.toBeChecked();
    fireEvent.click(screen.getByLabelText(en.recovery.acknowledge));
    click(en.common.continue);
    click(en.privacy.finish);
    expect(screen.getByRole('switch', { name: en.home.quietModeLabel })).toHaveAttribute('aria-checked', 'false');
    expect(screen.getByTestId('activity-cards')).toBeInTheDocument();
    expect(firstPseudonym).toMatch(/^Hello, /);
  });

  it('Cancel keeps everything as it was', () => {
    renderApp();
    onboard();
    fireEvent.click(screen.getByRole('switch', { name: en.home.quietModeLabel }));
    goToTab('settings');
    click(en.deleteEverything.button);
    click(en.deleteEverything.cancel);
    expect(screen.queryByRole('alertdialog')).toBeNull();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(en.settings.title);
    expect(screen.getByRole('switch', { name: en.home.quietModeLabel })).toHaveAttribute('aria-checked', 'true');
  });

  it('Escape closes the confirmation', () => {
    renderApp();
    onboard();
    goToTab('settings');
    click(en.deleteEverything.button);
    fireEvent.keyDown(screen.getByRole('alertdialog'), { key: 'Escape' });
    expect(screen.queryByRole('alertdialog')).toBeNull();
  });

  it('is available during onboarding too', () => {
    renderApp();
    click(en.safeEntry.start);
    click(en.deleteEverything.button);
    click(en.deleteEverything.confirm);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(en.safeEntry.title);
  });
});
