import { fireEvent, screen, within } from '@testing-library/react';
import { en } from '../../i18n/en';
import { click, goToTab, onboard, pinClock, renderApp, setLanguage, switchPersona } from '../../test/appHarness';

vi.mock('../../safety/quickExit', () => ({ QUICK_EXIT_URL: 'https://www.meteoschweiz.admin.ch', quickExit: vi.fn() }));

beforeEach(pinClock);
afterEach(() => vi.useRealTimers());

function openItem(name: RegExp) {
  fireEvent.click(screen.getByRole('button', { name }));
  return screen.getByTestId('evidence-detail');
}

describe('two-stage vault', () => {
  it('separates Raw Inbox from Curated Timeline', () => {
    renderApp();
    onboard();
    goToTab('timeline');
    const inbox = screen.getByTestId('raw-inbox');
    const curated = screen.getByTestId('curated-timeline');
    expect(within(inbox).getByText(/9 missed calls/)).toBeInTheDocument();
    expect(within(curated).queryByText(/9 missed calls/)).toBeNull();
    expect(within(curated).getByText(/police receipt/)).toBeInTheDocument();
  });

  it('a bounded triage session moves items out of the Raw Inbox and can be stopped at any time', () => {
    renderApp();
    onboard();
    goToTab('timeline');
    const before = within(screen.getByTestId('raw-inbox')).getAllByRole('listitem').length;
    click(en.vault.startTriage);
    const session = screen.getByTestId('triage-session');
    expect(session).toHaveTextContent(en.triage.progress(1, before));
    expect(within(session).getByRole('button', { name: en.triage.stop })).toBeInTheDocument();

    const factsLabel = en.triage.objectiveFactsLabel.replace(/[()]/g, '\\$&');
    fireEvent.change(screen.getByLabelText(new RegExp(factsLabel)), {
      target: { value: 'Voicemail at 23:55.' },
    });
    click(new RegExp(en.triage.decisions.IncludeInDossier.title));
    click(new RegExp(en.triage.decisions.Archive.title));
    click(en.triage.stop);

    expect(within(screen.getByTestId('raw-inbox')).getAllByRole('listitem')).toHaveLength(before - 2);
    const curated = screen.getByTestId('curated-timeline');
    const detail = openItem(/Voicemail left on my phone/);
    expect(within(detail).getByTestId('context-notes')).toHaveTextContent('Voicemail at 23:55.');
    expect(curated).toBeTruthy();
  });
});

describe('trauma content shield', () => {
  it('renders media older than 30 days blurred until an explicit tap', () => {
    renderApp();
    onboard();
    goToTab('timeline');
    const detail = openItem(/Screenshot of a chat: 14 incoming messages/);
    const preview = within(detail).getByTestId('media-preview');
    expect(preview).toHaveAttribute('data-blurred', 'true');
    expect(preview.querySelector('.blur-xl')).not.toBeNull();
    expect(preview).toHaveTextContent(en.media.blurredNote(30));

    fireEvent.click(within(preview).getByRole('button', { name: en.media.show }));
    expect(within(detail).getByTestId('media-preview')).toHaveAttribute('data-blurred', 'false');
  });

  it('does not blur recent media', () => {
    renderApp();
    onboard();
    goToTab('timeline');
    const detail = openItem(/police receipt/);
    expect(within(detail).getByTestId('media-preview')).toHaveAttribute('data-blurred', 'false');
    expect(within(detail).queryByRole('button', { name: en.media.show })).toBeNull();
  });
});

describe('bilingual viewer (persona B)', () => {
  it('shows the untouched original beside a watermarked uncertified draft', () => {
    renderApp();
    onboard();
    switchPersona('B');
    goToTab('timeline');
    const detail = openItem(/Chat in Portuguese/);
    const original = within(detail).getByTestId('original-text');
    const draft = within(detail).getByTestId('draft-translation');

    expect(original).toHaveTextContent('Não vou levar a Mia no sábado.');
    expect(original.querySelector('blockquote')).toHaveAttribute('lang', 'pt');
    expect(within(draft).getByTestId('uncertified-watermark')).toHaveTextContent('Uncertified Draft — For Triage Only');
    expect(draft).toHaveTextContent('I won’t bring Mia on Saturday.');
    expect(draft).toHaveAttribute('data-uncertified', 'true');
  });

  it('switches the draft with the UI language but never the original', () => {
    renderApp();
    onboard();
    switchPersona('B');
    goToTab('timeline');
    openItem(/Chat in Portuguese/);
    setLanguage('DE');
    const draft = screen.getByTestId('draft-translation');
    expect(draft).toHaveTextContent('Ich bringe Mia am Samstag nicht.');
    expect(within(draft).getByTestId('uncertified-watermark')).toHaveTextContent('Uncertified Draft — For Triage Only');
    expect(screen.getByTestId('original-text')).toHaveTextContent('Não vou levar a Mia no sábado.');
  });

  it('adds a dated context note below the original without changing it', () => {
    renderApp();
    onboard();
    switchPersona('B');
    goToTab('timeline');
    const detail = openItem(/Chat in Portuguese/);
    const originalBefore = within(detail).getByTestId('original-text').textContent;
    fireEvent.change(within(detail).getByLabelText(en.notes.addLabel), { target: { value: 'Asked my lawyer about this.' } });
    fireEvent.click(within(detail).getByRole('button', { name: en.notes.add }));
    const notes = within(detail).getByTestId('context-notes');
    expect(notes).toHaveTextContent('Asked my lawyer about this.');
    expect(notes.querySelector('time')).toHaveAttribute('dateTime');
    expect(within(detail).getByTestId('original-text').textContent).toBe(originalBefore);
  });
});

describe('persona fixtures', () => {
  it('persona B shows a fictional hearing reminder and a maintenance stub', () => {
    renderApp();
    onboard();
    switchPersona('B');
    expect(screen.getByTestId('reminders')).toHaveTextContent('DEMO-ZH-2026-001');
    expect(screen.getByTestId('maintenance-stub')).toHaveTextContent(en.home.maintenanceTitle);
  });
});
