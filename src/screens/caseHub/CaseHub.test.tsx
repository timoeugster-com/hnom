import { fireEvent, screen, within } from '@testing-library/react';
import { buildAuthorityCases } from '../../data/demoPersonas';
import { getLegalConstant } from '../../data/legalConstants';
import { de } from '../../i18n/de';
import { en } from '../../i18n/en';
import { APP_SCREENS } from '../../state/session';
import { TEST_NOW, goToTab, onboard, pinClock, renderApp, setLanguage, switchPersona } from '../../test/appHarness';
import { BANNED, BANNED_EVEN_IN_LEGAL_REFS, textWithoutLegalRefs } from '../../test/bannedPhrases';

vi.mock('../../safety/quickExit', () => ({ QUICK_EXIT_URL: 'https://www.meteoschweiz.admin.ch', quickExit: vi.fn() }));

beforeEach(pinClock);
afterEach(() => vi.useRealTimers());

/** A live countdown ("12 days left", "in 3 days", "noch 5 Tage"). The words "no countdown" in the notice are fine. */
const COUNTDOWN = /\d+\s*(days?|Tagen?)\s*(left|remaining|to go|verbleibend|übrig)|\bin \d+ (days?|Tagen?)\b|\bnoch \d+ Tage/i;
const CONCLUSIVE = /violat|breach|illegal|unlawful|conflict|invalid|verstöss|verstoss|rechtswidrig|ungültig|Widerspruch/i;

function openCaseHub(persona: 'A' | 'B' = 'A') {
  renderApp();
  onboard();
  if (persona === 'B') switchPersona('B');
  goToTab('caseHub');
  return screen.getByTestId('case-hub');
}

/** Language-independent section switch. */
function openSection(section: 'agencies' | 'coParenting' | 'maintenance') {
  fireEvent.click(screen.getByTestId(`case-hub-tab-${section}`));
}

describe('Case Hub: agencies, orders and in-app reminders', () => {
  it('renders persona B’s fictional agency cards with references, contact roles and order summaries', () => {
    openCaseHub('B');
    const cards = screen.getAllByTestId('agency-card');
    const cases = buildAuthorityCases('B', TEST_NOW);
    expect(cards).toHaveLength(cases.length);
    for (const c of cases) {
      const card = cards.find((el) => el.textContent?.includes(c.fictionalCaseRef));
      expect(card).toBeDefined();
      expect(c.fictionalCaseRef).toMatch(/^DEMO-ZH-/);
      expect(card).toHaveTextContent(en.labels.agencyType[c.agency]);
      expect(card).toHaveTextContent(en.labels.authorityContactRole[c.contactRole]);
      for (const o of c.activeOrders) expect(card).toHaveTextContent(en.labels.orderKind[o.kind]);
    }
    expect(within(screen.getByTestId('case-hub-panel-agencies')).getAllByText(en.common.demoBadge).length).toBeGreaterThan(0);
  });

  it('marks each section with a Simulated / Demo or Phase 2 Stub badge', () => {
    openCaseHub('B');
    expect(screen.getByTestId('case-hub-tab-agencies')).toHaveTextContent(en.common.demoBadge);
    expect(screen.getByTestId('case-hub-tab-coParenting')).toHaveTextContent(en.caseHub.stubBadge);
    expect(screen.getByTestId('case-hub-tab-maintenance')).toHaveTextContent(en.caseHub.stubBadge);
  });

  it('lists deadline watches as in-app-only dates, never as a countdown or notification', () => {
    const requestPermission = vi.fn();
    vi.stubGlobal('Notification', { requestPermission, permission: 'default' });
    try {
      openCaseHub('B');
      const watches = screen.getByTestId('deadline-watches');
      expect(within(watches).getByTestId('in-app-only')).toHaveTextContent(getLegalConstant('IN_APP_REMINDERS_ONLY').shortEn!);
      expect(within(watches).getByTestId('watch-hearingDate')).toHaveTextContent('DEMO-ZH-2026-001');
      expect(watches.textContent).not.toMatch(COUNTDOWN);
      expect(requestPermission).not.toHaveBeenCalled();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('shows persona A’s complaint-window reminder without any date or countdown', () => {
    openCaseHub('A');
    const item = screen.getByTestId('watch-complaintWindow');
    expect(item).toHaveTextContent(en.caseHub.agencies.watches.complaintWindow.title);
    expect(item.textContent).not.toMatch(/\d{4}|\b\d{1,2}\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)/);
    expect(item.textContent).not.toMatch(COUNTDOWN);
    expect(item.querySelector('[data-legal-ref="ANTRAGSDELIKTE_3_MONTH_WINDOW"] [data-status]')).not.toBeNull();
  });
});

describe('Case Hub: neutral order-overlap notice', () => {
  it.each([
    ['EN', 'shortEn'],
    ['DE', 'shortDe'],
  ] as const)('persona B shows the neutral notice from legalConstants.ts (%s)', (language, field) => {
    openCaseHub('B');
    setLanguage(language);
    const notices = screen.getAllByTestId('order-overlap-notice');
    expect(notices).toHaveLength(1);
    const notice = notices[0]!;
    const constant = getLegalConstant('ORDER_OVERLAP_NEUTRAL_NOTICE');
    expect(within(notice).getByTestId('order-overlap-text').textContent).toBe(constant[field]);
    expect(notice).toHaveAttribute('role', 'note');
    expect(screen.queryByRole('alert')).toBeNull();
    expect(notice.querySelector('[data-legal-ref="ORDER_OVERLAP_NEUTRAL_NOTICE"] [data-status="needs-lawyer"]')).not.toBeNull();
    expect(notice.textContent).not.toMatch(CONCLUSIVE);
    expect(notice.textContent).toMatch(/Opferhilfe/);
  });

  it('persona A shows no overlap notice', () => {
    openCaseHub('A');
    expect(screen.queryByTestId('order-overlap-notice')).toBeNull();
  });
});

describe('Case Hub: persona A child-free empty states', () => {
  it('shows calm empty states for Co-Parenting and Maintenance, with no form or table', () => {
    openCaseHub('A');
    openSection('coParenting');
    expect(screen.getByTestId('coparenting-empty')).toHaveTextContent(en.caseHub.coParenting.emptyBody);
    expect(screen.queryByRole('button', { name: en.caseHub.coParenting.openForm })).toBeNull();
    expect(screen.queryAllByTestId('coparenting-entry')).toHaveLength(0);

    openSection('maintenance');
    expect(screen.getByTestId('maintenance-empty')).toHaveTextContent(en.caseHub.maintenance.emptyBody);
    expect(screen.queryByTestId('maintenance-table')).toBeNull();
    // The general ALBV reference card still renders with its status badge.
    expect(screen.getByTestId('albv-card').querySelector('[data-legal-ref="ZH_ALBV_CAP"] [data-status]')).not.toBeNull();
  });
});

describe('Case Hub: persona B co-parenting log', () => {
  it('renders neutral entries and the everyday-care reference with its status badge', () => {
    openCaseHub('B');
    openSection('coParenting');
    const entries = screen.getAllByTestId('coparenting-entry');
    expect(entries).toHaveLength(4);
    const neutral = new Set([
      en.labels.timelineEntryType.FilingByOtherParty,
      en.labels.timelineEntryType.MyActionTaken,
      en.labels.timelineEntryType.ContextNote,
    ]);
    for (const label of screen.getAllByTestId('coparenting-entry-type')) expect(neutral.has(label.textContent!)).toBe(true);
    const card = screen.getByTestId('everyday-care-card');
    const status = card.querySelector('[data-legal-ref="COPARENT_DAILY"] [data-status]');
    expect(status?.getAttribute('data-status')).toBe(getLegalConstant('COPARENT_DAILY').status);
  });

  it('logs a new entry in memory only; switching persona clears it', () => {
    openCaseHub('B');
    openSection('coParenting');
    fireEvent.click(screen.getByRole('button', { name: en.caseHub.coParenting.openForm }));
    const form = screen.getByTestId('coparenting-form');
    fireEvent.change(within(form).getByLabelText(new RegExp(en.caseHub.coParenting.factsLabel.replace(/[()]/g, '\\$&'))), {
      target: { value: 'School trip form signed during my care week (fictional).' },
    });
    fireEvent.click(within(form).getByRole('button', { name: en.caseHub.coParenting.save }));

    expect(screen.getByRole('status')).toHaveTextContent(en.caseHub.coParenting.savedStatus);
    expect(screen.getAllByTestId('coparenting-entry')).toHaveLength(5);
    expect(screen.getByText('School trip form signed during my care week (fictional).')).toBeInTheDocument();

    switchPersona('A');
    switchPersona('B');
    goToTab('caseHub');
    openSection('coParenting');
    expect(screen.getAllByTestId('coparenting-entry')).toHaveLength(4);
  });
});

describe('Case Hub: persona B maintenance tracker', () => {
  it('shows ordered vs received CHF per month and the ALBV reference with its badge', () => {
    openCaseHub('B');
    openSection('maintenance');
    const rows = screen.getAllByTestId('maintenance-row');
    expect(rows).toHaveLength(3);
    expect(rows.at(-1)!.textContent).toMatch(/1[’' ,.]?200/);
    expect(rows.at(-1)!.textContent).toMatch(/700/);
    expect(screen.getByTestId('maintenance-total').textContent).toMatch(/800/);
    expect(screen.getByTestId('maintenance-table').textContent).toMatch(/CHF/);
    const albv = screen.getByTestId('albv-card');
    expect(albv.querySelector('[data-legal-ref="ZH_ALBV_CAP"] [data-status="needs-lawyer"]')).not.toBeNull();
    expect(albv).toHaveTextContent(getLegalConstant('ZH_ALBV_CAP').valueOrRule);
  });
});

describe('Case Hub: calm, neutral copy', () => {
  it.each([
    ['A', 'EN'],
    ['A', 'DE'],
    ['B', 'EN'],
    ['B', 'DE'],
  ] as const)('persona %s in %s contains zero risk, score or diagnostic language in any section', (persona, language) => {
    renderApp();
    onboard();
    if (persona === 'B') switchPersona('B');
    setLanguage(language);
    const nav = screen.getByRole('navigation');
    fireEvent.click(within(nav).getAllByRole('button')[APP_SCREENS.indexOf('caseHub')]!);
    const dict = language === 'DE' ? de : en;
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(dict.caseHub.title);

    for (const section of ['agencies', 'coParenting', 'maintenance'] as const) {
      openSection(section);
      if (section === 'coParenting' && persona === 'B') {
        fireEvent.click(screen.getByRole('button', { name: dict.caseHub.coParenting.openForm }));
      }
      const main = screen.getByRole('main');
      expect(textWithoutLegalRefs(main)).not.toMatch(BANNED);
      expect(main.textContent ?? '').not.toMatch(BANNED_EVEN_IN_LEGAL_REFS);
      expect(main.textContent ?? '').not.toMatch(COUNTDOWN);
    }
  });
});
