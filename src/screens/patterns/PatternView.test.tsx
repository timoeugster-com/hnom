import { fireEvent, screen, within } from '@testing-library/react';
import { en } from '../../i18n/en';
import { eventsInWindow, weeklyCounts } from '../../lib/patterns';
import { createVaultState, countedPatternEvents } from '../../state/vault';
import { TEST_NOW, goToTab, onboard, pinClock, renderApp, setLanguage, switchPersona } from '../../test/appHarness';

vi.mock('../../safety/quickExit', () => ({ QUICK_EXIT_URL: 'https://www.meteoschweiz.admin.ch', quickExit: vi.fn() }));

beforeEach(pinClock);
afterEach(() => vi.useRealTimers());

/** No scores, percentages, probabilities, diagnoses or legal/clinical labels. */
const BANNED =
  /risk|danger|score|%|percent|likelihood|probab|lethal|threat level|severity|diagnos|narciss|perpetrator|abuser|stalker|stalking|escalat|Gefahr|Risiko|Täter|Wahrscheinlich|Prozent|Bedrohung|Eskalation/i;

function expected(personaId: 'A' | 'B') {
  const events = eventsInWindow(countedPatternEvents(createVaultState(personaId, TEST_NOW)), TEST_NOW, 8);
  return { total: events.length, weeks: weeklyCounts(events, TEST_NOW, 8).map((w) => w.total) };
}

describe('Pattern View', () => {
  it('renders objective counts that match the computed data, with a Simulated / Demo badge', () => {
    renderApp();
    onboard();
    goToTab('patterns');
    const view = screen.getByTestId('pattern-view');
    const { total, weeks } = expected('A');

    expect(within(view).getAllByText(en.common.demoBadge).length).toBeGreaterThan(0);
    expect(screen.getByTestId('pattern-total')).toHaveTextContent(en.patterns.totalLine(total));
    expect(screen.getByTestId('pattern-first-last')).toHaveTextContent(
      en.patterns.firstLastWeek(weeks[0]!, weeks[weeks.length - 1]!),
    );
    const bars = view.querySelectorAll('[data-testid="week-bar"]');
    expect([...bars].map((b) => Number(b.getAttribute('data-total')))).toEqual(weeks);
    const hourSum = [...view.querySelectorAll('[data-testid="hour-bar"]')].reduce(
      (s, b) => s + Number(b.getAttribute('data-count')),
      0,
    );
    expect(hourSum).toBe(total);
  });

  it('shows the late-night cluster as a plain count', () => {
    renderApp();
    onboard();
    goToTab('patterns');
    const parts = screen.getByTestId('day-parts');
    const night = Number(parts.querySelector('[data-part="Night"]')?.textContent);
    const morning = Number(parts.querySelector('[data-part="Morning"]')?.textContent);
    expect(night).toBeGreaterThan(morning);
  });

  it.each([
    ['A', 'EN'],
    ['A', 'DE'],
    ['B', 'EN'],
    ['B', 'DE'],
  ] as const)('persona %s in %s contains zero risk, score or diagnostic language', (persona, language) => {
    renderApp();
    onboard();
    if (persona === 'B') switchPersona('B');
    setLanguage(language);
    const nav = screen.getByRole('navigation');
    fireEvent.click(within(nav).getAllByRole('button')[3]!); // Patterns tab, in either language
    const main = screen.getByRole('main');
    expect(within(main).getByTestId('pattern-view')).toBeInTheDocument();
    // Also check the table view and SVG tooltips.
    fireEvent.click(within(main).getAllByRole('button').at(-1)!);
    expect(main.textContent ?? '').not.toMatch(BANNED);
    expect(main.querySelectorAll('[data-testid="pattern-table"]')).toHaveLength(1);
  });
});
