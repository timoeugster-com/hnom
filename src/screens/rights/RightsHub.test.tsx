import { fireEvent, screen, within } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { getLegalConstant, type LegalConstantId } from '../../data/legalConstants';
import { DIRECTORY_ENTRIES, MYTH_ANCHORS, MYTH_IDS, PATHWAY_ANCHORS, PATHWAY_IDS } from '../../data/rightsContent';
import { de } from '../../i18n/de';
import { en, type Dictionary } from '../../i18n/en';
import { dialNumberOf } from '../../lib/legal';
import { APP_SCREENS, type AppScreen } from '../../state/session';
import { EXPORT_AUDIENCES } from '../../types/schema';
import { goToTab, onboard, pinClock, renderApp, setLanguage } from '../../test/appHarness';
import { BANNED, BANNED_EVEN_IN_LEGAL_REFS, textWithoutLegalRefs } from '../../test/bannedPhrases';

vi.mock('../../safety/quickExit', () => ({ QUICK_EXIT_URL: 'https://www.meteoschweiz.admin.ch', quickExit: vi.fn() }));

beforeEach(pinClock);
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

const dial = (id: LegalConstantId) => dialNumberOf(getLegalConstant(id));
const numbers = { police: dial('EMERGENCY_POLICE'), helpline: dial('HELPLINE_OHG_142') };

function openRights() {
  renderApp();
  onboard();
  goToTab('rights');
  return screen.getByTestId('rights-hub');
}

/** Language-independent tab switch (by position in the main navigation). */
function goToTabByIndex(tab: AppScreen) {
  const nav = screen.getByRole('navigation');
  fireEvent.click(within(nav).getAllByRole('button')[APP_SCREENS.indexOf(tab)]!);
}

const toggleEasy = () => fireEvent.click(screen.getByTestId('toggle-easy-language'));
const toggleContrast = () => fireEvent.click(screen.getByTestId('toggle-high-contrast'));
const telNumbers = (el: Element) =>
  [...el.querySelectorAll('a[href^="tel:"]')].map((a) => a.getAttribute('href')!.slice('tel:'.length));

function openDirectory(dict: Dictionary = en) {
  fireEvent.click(screen.getByRole('button', { name: dict.rights.openDirectory }));
  return screen.getByRole('dialog', { name: dict.rights.directory.title });
}

function expandAllMyths() {
  for (const id of MYTH_IDS) {
    const card = screen.getByTestId(`myth-${id}`);
    const button = within(card).getByRole('button');
    if (button.getAttribute('aria-expanded') !== 'true') fireEvent.click(button);
  }
}

describe('Rights Hub: four triage pathways', () => {
  it('renders all 4 pathways with legalConstants anchors, matching status badges and the reassurance box', () => {
    openRights();
    for (const id of PATHWAY_IDS) {
      const card = screen.getByTestId(`pathway-${id}`);
      const copy = en.rights.pathways[id];
      expect(within(card).getByRole('heading', { level: 3 })).toHaveTextContent(copy.title);

      // Calm 2-sentence plain-language summary.
      const summary = within(card).getByTestId('pathway-summary').textContent!;
      expect(summary).toBe(copy.summary(numbers));
      expect(summary.split(/(?<=\.)\s+(?=[A-Z])/)).toHaveLength(2);

      for (const cid of PATHWAY_ANCHORS[id]) {
        const badge = card.querySelector(`[data-legal-ref="${cid}"] [data-status]`);
        expect(badge, `${id} cites ${cid}`).not.toBeNull();
        expect(badge!.getAttribute('data-status')).toBe(getLegalConstant(cid).status);
      }

      const notToday = within(card).getByTestId('not-today');
      expect(notToday).toHaveTextContent(en.rights.notTodayHeading);
      expect(notToday).toHaveTextContent(copy.notToday);
    }
  });

  it('cites the dial numbers from legalConstants.ts in the Immediate Safety summary', () => {
    openRights();
    const summary = within(screen.getByTestId('pathway-immediateSafety')).getByTestId('pathway-summary');
    expect(summary).toHaveTextContent(numbers.police);
    expect(summary).toHaveTextContent(numbers.helpline);
  });

  it('shows the general-information disclaimer with its badge', () => {
    openRights();
    const note = screen.getByTestId('general-info-note');
    expect(note).toHaveTextContent(getLegalConstant('EXPORT_GENERAL_INFO').shortEn!);
    expect(note.querySelector('[data-status]')).not.toBeNull();
  });
});

describe('Rights Hub: 8 general-info myth cards', () => {
  it('renders 8 collapsed accordion cards that already show the status badges of their sources', () => {
    openRights();
    expect(MYTH_IDS).toHaveLength(8);
    for (const id of MYTH_IDS) {
      const card = screen.getByTestId(`myth-${id}`);
      expect(card).toHaveTextContent(en.rights.myths[id].myth);
      expect(within(card).getByRole('button')).toHaveAttribute('aria-expanded', 'false');
      expect(within(card).getByTestId('myth-panel')).not.toBeVisible();
      const shown = [...within(card).getByTestId('myth-statuses').querySelectorAll('[data-status]')].map((b) =>
        b.getAttribute('data-status'),
      );
      const expected = new Set(MYTH_ANCHORS[id].map((cid) => getLegalConstant(cid).status));
      expect(new Set(shown)).toEqual(expected);
    }
  });

  it('expands each card to the general-info framing, the rule text and every cited badge', () => {
    openRights();
    for (const id of MYTH_IDS) {
      const card = screen.getByTestId(`myth-${id}`);
      const button = within(card).getByRole('button');
      fireEvent.click(button);
      expect(button).toHaveAttribute('aria-expanded', 'true');
      const panel = within(card).getByTestId('myth-panel');
      expect(panel).toBeVisible();
      expect(button.getAttribute('aria-controls')).toBe(panel.id);
      expect(panel).toHaveTextContent(en.rights.realityHeading);
      expect(panel).toHaveTextContent('your situation may differ');
      expect(panel).toHaveTextContent(en.rights.askLawyer);
      expect(panel).toHaveTextContent(en.rights.myths[id].reality(numbers));
      for (const cid of MYTH_ANCHORS[id]) {
        const c = getLegalConstant(cid);
        expect(panel.querySelector(`[data-legal-ref="${cid}"] [data-status="${c.status}"]`)).not.toBeNull();
        expect(panel).toHaveTextContent(c.valueOrRule);
      }
      fireEvent.click(button);
      expect(button).toHaveAttribute('aria-expanded', 'false');
    }
  });
});

describe('Rights Hub: tiered support directory', () => {
  it('keeps 117/144 dispatch, 142 counselling and 143 + specialist services strictly apart', () => {
    openRights();
    const dialog = openDirectory();
    expect(dialog).toHaveAttribute('aria-modal', 'true');

    const emergency = within(dialog).getByTestId('tier-emergency');
    const counselling = within(dialog).getByTestId('tier-counselling');
    const support = within(dialog).getByTestId('tier-support');

    expect(telNumbers(emergency)).toEqual([dial('EMERGENCY_POLICE'), dial('EMERGENCY_AMBULANCE')]);
    expect(telNumbers(counselling)).toEqual([dial('HELPLINE_OHG_142')]);
    expect(telNumbers(support)).toContain(dial('HELPLINE_EMOTIONAL_143'));
    for (const n of [dial('EMERGENCY_POLICE'), dial('EMERGENCY_AMBULANCE'), dial('HELPLINE_OHG_142')]) {
      expect(telNumbers(support)).not.toContain(n);
    }
    expect(within(emergency).getByRole('heading')).toHaveTextContent(en.rights.directory.tiers.emergency.heading);
    expect(counselling).toHaveTextContent(getLegalConstant('HELPLINE_OHG_142').shortEn!);
    expect(counselling).toHaveTextContent('Not emergency dispatch');

    // Every listed contact comes from legalConstants.ts with its badge; websites only where recorded.
    for (const tier of ['emergency', 'counselling', 'support'] as const) {
      const entries = within(dialog).getByTestId(`tier-${tier}`).querySelectorAll('[data-testid="directory-entry"]');
      expect([...entries].map((e) => e.getAttribute('data-entry'))).toEqual(DIRECTORY_ENTRIES[tier]);
      for (const e of entries) {
        const c = getLegalConstant(e.getAttribute('data-entry') as LegalConstantId);
        expect(e.querySelector(`[data-status="${c.status}"]`)).not.toBeNull();
        const link = e.querySelector('a[target="_blank"]');
        if (c.sourceUrl) expect(link).toHaveAttribute('href', c.sourceUrl);
        else expect(link).toBeNull();
      }
    }
    for (const name of ['BIF Zürich', 'Frauenhaus Zürich Violetta', 'FIZ Zürich']) {
      const id = (['ZH_BIF', 'ZH_SHELTER_VIOLETTA', 'ZH_FIZ'] as const).find((k) => getLegalConstant(k).labelDe === name)!;
      expect(support.querySelector(`[data-entry="${id}"]`)).not.toBeNull();
    }
  });

  it('moves focus into the drawer, closes on Escape and returns focus to the opener', () => {
    openRights();
    const opener = screen.getByRole('button', { name: en.rights.openDirectory });
    opener.focus();
    fireEvent.click(opener);
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('button', { name: en.rights.directory.close })).toHaveFocus();
    fireEvent.keyDown(dialog, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(opener).toHaveFocus();
  });

  it('“Open 1-Page Call Prep Card” jumps to Export with the Call Prep Card selected, without browser history', () => {
    openRights();
    const pushState = vi.spyOn(window.history, 'pushState');
    const replaceState = vi.spyOn(window.history, 'replaceState');
    const lengthBefore = window.history.length;
    const hrefBefore = window.location.href;

    const dialog = openDirectory();
    fireEvent.click(within(dialog).getByRole('button', { name: en.rights.directory.openCallPrep }));

    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(en.export.title);
    const tabs = screen.getAllByRole('tab');
    expect(tabs[EXPORT_AUDIENCES.indexOf('CallPrepCard')]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByTestId('print-preview')).toHaveAttribute('data-audience', 'CallPrepCard');

    expect(pushState).not.toHaveBeenCalled();
    expect(replaceState).not.toHaveBeenCalled();
    expect(window.history.length).toBe(lengthBefore);
    expect(window.location.href).toBe(hrefBefore);
  });
});

describe('Quick exit stays reachable above the support drawer', () => {
  it('the sticky header holds Quick exit, sits directly in the full-height root and stacks above the drawer', () => {
    openRights();
    const header = document.querySelector('header')!;
    // Sticky only works for the whole page if the header's parent spans the whole page.
    expect(header.parentElement).toHaveClass('app-root');
    expect(header).toHaveClass('sticky', 'top-0', 'z-40');
    expect(within(header).getByRole('button', { name: en.chrome.quickExit })).toBeInTheDocument();
    // The tall parts (toggles, emergency strip, nav) are not inside the sticky header.
    expect(within(header).queryByTestId('accessibility-bar')).toBeNull();
    expect(within(header).queryByRole('navigation')).toBeNull();
    openDirectory();
    expect(screen.getByRole('dialog').parentElement).toHaveClass('z-30');
  });
});

describe('Accessibility toggles', () => {
  it('High contrast switches the app root and is defined as a token override in index.css', () => {
    renderApp();
    const root = document.querySelector('.app-root')!;
    const toggle = screen.getByRole('switch', { name: en.a11y.highContrast });
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    expect(root).toHaveAttribute('data-contrast', 'normal');
    toggleContrast();
    expect(toggle).toHaveAttribute('aria-checked', 'true');
    expect(root).toHaveAttribute('data-contrast', 'high');

    // Survives navigation through onboarding into the Rights Hub.
    onboard();
    goToTab('rights');
    expect(document.querySelector('.app-root')).toHaveAttribute('data-contrast', 'high');
    toggleContrast();
    expect(document.querySelector('.app-root')).toHaveAttribute('data-contrast', 'normal');

    const css = readFileSync(resolve(process.cwd(), 'src/index.css'), 'utf8');
    const block = css.match(/\.app-root\[data-contrast='high'\]\s*\{([^}]*)\}/)?.[1] ?? '';
    for (const token of ['paper', 'card', 'ink', 'slate', 'line', 'sage-700']) {
      expect(block).toMatch(new RegExp(`--color-oasis-${token}:`));
    }
  });

  it('labels the Leichte Sprache toggle as a 3-screen sample needing professional review', () => {
    renderApp();
    const toggle = screen.getByRole('switch', { name: en.a11y.easyLanguage });
    expect(toggle).toHaveAccessibleDescription(en.a11y.easyLanguageNote);
    expect(en.a11y.easyLanguageNote).toMatch(/3 sample screens/);
    expect(en.a11y.easyLanguageNote).toMatch(/professional Easy-Language review/);
  });

  it.each([
    ['EN', en],
    ['DE', de],
  ] as const)('sample Leichte Sprache updates exactly the 3 sample screens (%s)', (language, dict) => {
    renderApp();
    setLanguage(language);
    toggleEasy();

    // 1. Safe Entry (onboarding)
    const intro = screen.getByTestId('safe-entry-intro');
    expect(intro).toHaveTextContent(dict.safeEntry.easy.intro);
    expect(intro.querySelector('[data-easy-language-sample]')).not.toBeNull();
    expect(screen.getByRole('main')).toHaveTextContent(dict.safeEntry.easy.deviceItems[0]!);
    expect(screen.getByRole('main')).toHaveTextContent(dict.a11y.sampleBadge);

    setLanguage('EN');
    onboard();
    setLanguage(language);

    // 2. Quick Capture
    goToTabByIndex('capture');
    expect(screen.getByTestId('capture-intro')).toHaveTextContent(dict.capture.easy.intro);
    expect(screen.getByRole('main')).toHaveTextContent(dict.capture.easy.step1);
    expect(screen.getByRole('main')).toHaveTextContent(dict.capture.easy.inputs.QuickText);

    // 3. Rights: only the Immediate Safety card changes.
    goToTabByIndex('rights');
    const first = screen.getByTestId('pathway-immediateSafety');
    for (const line of dict.rights.immediateSafetyEasy(numbers)) expect(first).toHaveTextContent(line);
    expect(first.querySelector('[data-easy-language-sample]')).not.toBeNull();
    for (const id of PATHWAY_IDS.filter((p) => p !== 'immediateSafety')) {
      const card = screen.getByTestId(`pathway-${id}`);
      expect(card.querySelector('[data-easy-language-sample]')).toBeNull();
      expect(within(card).getByTestId('pathway-summary').textContent).toBe(dict.rights.pathways[id].summary(numbers));
    }

    // Off again: plain language everywhere.
    toggleEasy();
    expect(within(first).getByTestId('pathway-summary').textContent).toBe(
      dict.rights.pathways.immediateSafety.summary(numbers),
    );
    goToTabByIndex('capture');
    expect(screen.getByTestId('capture-intro')).toHaveTextContent(dict.capture.intro);
    expect(document.querySelector('[data-easy-language-sample]')).toBeNull();
  });
});

describe('Rights Hub: calm, neutral copy', () => {
  it.each([
    ['EN', en, false],
    ['EN', en, true],
    ['DE', de, false],
    ['DE', de, true],
  ] as const)('%s (easy language %s) has zero risk, score or diagnostic language', (language, dict, easy) => {
    openRights();
    setLanguage(language);
    if (easy) toggleEasy();
    expandAllMyths();
    openDirectory(dict);

    const main = screen.getByRole('main');
    expect(textWithoutLegalRefs(main)).not.toMatch(BANNED);
    expect(main.textContent ?? '').not.toMatch(BANNED_EVEN_IN_LEGAL_REFS);
    // Never an automatic countdown for the complaint window.
    expect(main.textContent ?? '').not.toMatch(/\d+\s*(days?|Tagen?)\s*(left|remaining|verbleibend|übrig)/i);
  });

  it.each(['EN', 'DE'] as const)('the sample easy-language copy on Safe Entry and Capture is calm too (%s)', (language) => {
    renderApp();
    setLanguage(language);
    toggleEasy();
    const check = () => {
      const samples = [...document.querySelectorAll('[data-easy-language-sample]')];
      expect(samples.length).toBeGreaterThan(0);
      for (const s of samples) expect(textWithoutLegalRefs(s)).not.toMatch(BANNED);
    };
    check();
    setLanguage('EN');
    onboard();
    setLanguage(language);
    goToTabByIndex('capture');
    check();
  });

  it('all Rights copy in both dictionaries is free of banned phrases', () => {
    for (const dict of [en, de]) {
      const r = dict.rights;
      const strings = [
        ...Object.values(r.pathways).flatMap((p) => [p.title, p.summary(numbers), p.notToday]),
        ...r.immediateSafetyEasy(numbers),
        ...Object.values(r.myths).flatMap((m) => [m.myth, m.reality(numbers)]),
        ...Object.values(r.directory.tiers).flatMap((tier) => [tier.heading, tier.intro]),
        ...Object.values(dict.safeEntry.easy).flat(),
        ...Object.values(dict.capture.easy).flatMap((v) => (typeof v === 'string' ? [v] : Object.values(v))),
      ];
      for (const s of strings) expect(s).not.toMatch(BANNED);
    }
  });
});
