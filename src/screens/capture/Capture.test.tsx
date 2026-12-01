import { fireEvent, screen, within } from '@testing-library/react';
import { getLegalConstant } from '../../data/legalConstants';
import { en } from '../../i18n/en';
import { click, goToTab, onboard, pinClock, renderApp } from '../../test/appHarness';

vi.mock('../../safety/quickExit', () => ({ QUICK_EXIT_URL: 'https://www.meteoschweiz.admin.ch', quickExit: vi.fn() }));

beforeEach(pinClock);
afterEach(() => vi.useRealTimers());

function inboxRowCount() {
  goToTab('timeline');
  const n = within(screen.getByTestId('raw-inbox')).getAllByRole('listitem').length;
  goToTab('capture');
  return n;
}

describe('15-second capture', () => {
  it('seals a screenshot in 3 taps and returns Home with a calm confirmation', () => {
    renderApp();
    onboard();
    goToTab('capture');
    const before = inboxRowCount();

    click(new RegExp(en.capture.inputs.ScreenshotOrFile.title)); // tap 1
    click(en.labels.captureCategory.MessageOrContact); // tap 2
    click(en.capture.sealAndClose); // tap 3

    expect(screen.getByRole('status')).toHaveTextContent(en.home.sealedStatus);
    goToTab('timeline');
    expect(within(screen.getByTestId('raw-inbox')).getAllByRole('listitem')).toHaveLength(before + 1);
  });

  it('needs no prose or timestamp: Quick Text seals with an empty note', () => {
    renderApp();
    onboard();
    goToTab('capture');
    click(new RegExp(en.capture.inputs.QuickText.title));
    expect(screen.getByLabelText(en.capture.quickTextLabel)).toHaveValue('');
    expect(screen.queryByLabelText(/time|date/i, { selector: 'input' })).toBeNull();
    click(en.labels.captureCategory.SafetyOrPhysical);
    expect(screen.getByRole('button', { name: en.capture.sealAndClose })).toBeEnabled();
  });

  it('Seal & Close stays disabled until an input and a category are chosen', () => {
    renderApp();
    onboard();
    goToTab('capture');
    expect(screen.getByRole('button', { name: en.capture.sealAndClose })).toBeDisabled();
    click(en.labels.captureCategory.MessageOrContact);
    expect(screen.getByRole('button', { name: en.capture.sealAndClose })).toBeDisabled();
  });
});

describe('Art. 179ter StGB voice warning', () => {
  it('opens a blocking modal with the statute text and its status badge when Voice Memo is chosen', () => {
    renderApp();
    onboard();
    goToTab('capture');
    click(new RegExp(en.capture.inputs.VoiceMemo.title));

    const dialog = screen.getByRole('alertdialog', { name: en.voiceWarning.title });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveTextContent('Art. 179ter StGB');
    expect(dialog).toHaveTextContent(/lawyer or Opferhilfe/);
    const constant = getLegalConstant('AUDIO_BAN_179TER');
    expect(dialog.querySelector('[data-status]')).toHaveAttribute('data-status', constant.status);
    // Voice is not selected until the warning is acknowledged.
    expect(screen.getByRole('button', { name: new RegExp(en.capture.inputs.VoiceMemo.title) })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('Go back closes the warning and captures nothing', () => {
    renderApp();
    onboard();
    goToTab('capture');
    const before = inboxRowCount();
    click(new RegExp(en.capture.inputs.VoiceMemo.title));
    click(en.voiceWarning.cancel);
    expect(screen.queryByRole('alertdialog')).toBeNull();
    click(en.labels.captureCategory.MessageOrContact);
    expect(screen.getByRole('button', { name: en.capture.sealAndClose })).toBeDisabled();
    expect(inboxRowCount()).toBe(before);
  });

  it('Escape also closes the warning', () => {
    renderApp();
    onboard();
    goToTab('capture');
    click(new RegExp(en.capture.inputs.VoiceMemo.title));
    fireEvent.keyDown(screen.getByRole('alertdialog'), { key: 'Escape' });
    expect(screen.queryByRole('alertdialog')).toBeNull();
  });

  it('after acknowledging, the voice memo is sealed into the Raw Inbox and marked acknowledged', () => {
    renderApp();
    onboard();
    goToTab('capture');
    click(new RegExp(en.capture.inputs.VoiceMemo.title));
    click(en.voiceWarning.confirm);
    click(en.labels.captureCategory.MessageOrContact);
    click(en.capture.sealAndClose);

    goToTab('timeline');
    const inbox = screen.getByTestId('raw-inbox');
    fireEvent.click(within(inbox).getByRole('button', { name: /Simulated voice memo captured in this session/ }));
    const detail = screen.getByTestId('evidence-detail');
    expect(detail).toHaveTextContent(en.vault.voiceAck);
    expect(within(detail).getByTestId('simulated-seal')).toHaveTextContent(en.common.demoBadge);
    expect(within(detail).getByTestId('simulated-seal')).toHaveTextContent(en.seal.disclaimer);
  });
});
