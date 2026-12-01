import { fireEvent, screen, within } from '@testing-library/react';
import { getLegalConstant } from '../../data/legalConstants';
import { en } from '../../i18n/en';
import { de } from '../../i18n/de';
import { createVaultState } from '../../state/vault';
import { EXPORT_AUDIENCES, type ExportAudience } from '../../types/schema';
import { TEST_NOW, goToTab, onboard, pinClock, renderApp, setLanguage, switchPersona } from '../../test/appHarness';
import { BANNED, BANNED_EVEN_IN_LEGAL_REFS, textWithoutLegalRefs } from '../../test/bannedPhrases';

vi.mock('../../safety/quickExit', () => ({ QUICK_EXIT_URL: 'https://www.meteoschweiz.admin.ch', quickExit: vi.fn() }));

beforeEach(pinClock);
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

const PRINTABLE: ExportAudience[] = ['PoliceProsecutor', 'Kesb', 'CivilCourt', 'CallPrepCard'];

function openExport(persona: 'A' | 'B' = 'A') {
  renderApp();
  onboard();
  if (persona === 'B') switchPersona('B');
  goToTab('export');
}

/** Select an audience tab by position (works in EN and DE). */
function selectAudience(a: ExportAudience) {
  const tabs = screen.getAllByRole('tab');
  fireEvent.click(tabs[EXPORT_AUDIENCES.indexOf(a)]!);
}

const preview = () => screen.getByTestId('print-preview');
const exhibitIds = () =>
  [...preview().querySelectorAll('[data-testid="exhibit"]')].map((el) => el.getAttribute('data-item-id'));

describe('Export screen', () => {
  it('offers five audience tabs with Police selected by default', () => {
    openExport();
    const tabs = screen.getAllByRole('tab');
    expect(tabs.map((t) => t.textContent)).toEqual(
      EXPORT_AUDIENCES.map((a) => expect.stringContaining(en.labels.exportAudience[a])),
    );
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(preview()).toHaveAttribute('data-audience', 'PoliceProsecutor');
  });

  it.each(['A', 'B'] as const)(
    'persona %s: switching audience filters exhibits and never shows Raw Inbox or Archived items',
    (persona) => {
      openExport(persona);
      const vault = createVaultState(persona, TEST_NOW);
      const curated = vault.items.filter((i) => i.stage === 'CuratedTimeline');
      const excluded = vault.items.filter((i) => i.stage !== 'CuratedTimeline');

      const seen: Record<string, string[]> = {};
      for (const a of PRINTABLE) {
        selectAudience(a);
        expect(preview()).toHaveAttribute('data-audience', a);
        const ids = exhibitIds() as string[];
        seen[a] = ids;
        for (const el of preview().querySelectorAll('[data-testid="exhibit"]')) {
          expect(el).toHaveAttribute('data-stage', 'CuratedTimeline');
        }
        const text = preview().textContent ?? '';
        for (const item of excluded) {
          expect(ids).not.toContain(item.id);
          if (item.original.textContent) expect(text).not.toContain(item.original.textContent);
          expect(text).not.toContain(item.summary?.en ?? '\u0000');
        }
      }

      expect([...seen.PoliceProsecutor!].sort()).toEqual(curated.map((i) => i.id).sort());
      expect(seen.CallPrepCard).toEqual([]);
      expect(seen.Kesb!.every((id) => curated.find((i) => i.id === id)?.category === 'ChildOrHandover')).toBe(true);
      if (persona === 'A') expect(within(preview()).queryByTestId('no-exhibits')).toBeNull();
    },
  );

  it('persona A KESB view shows a calm empty state', () => {
    openExport('A');
    selectAudience('Kesb');
    expect(screen.getByTestId('no-exhibits')).toHaveTextContent(en.export.noExhibits);
  });

  it.each(PRINTABLE)('%s: preview carries the not-for-filing header and footer and the upload-only timestamp disclaimer', (a) => {
    openExport('B');
    selectAudience(a);
    const banner = getLegalConstant('EXPORT_SIMULATED_NOT_FOR_FILING').shortEn!;
    expect(banner).toBe('SIMULATED DEMO EXPORT — NOT FOR COURT FILING');
    expect(within(preview()).getByTestId('print-header')).toHaveTextContent(banner);
    expect(within(preview()).getByTestId('print-footer')).toHaveTextContent(banner);

    const scope = within(preview()).getByTestId('disclaimer-EXPORT_UPLOAD_TIME_SCOPE');
    expect(scope).toHaveTextContent(getLegalConstant('EXPORT_UPLOAD_TIME_SCOPE').shortEn!);
    expect(scope).toHaveTextContent(/upload time onward, not original creation time/);
    expect(scope.querySelector('[data-status="needs-lawyer"]')).not.toBeNull();
  });

  it('shows foreign-language exhibits side by side with a watermarked draft and the Art. 129 ZPO badge', () => {
    openExport('B');
    selectAudience('CivilCourt');
    const flagged = within(preview()).getAllByTestId('translation-flag');
    expect(flagged.length).toBeGreaterThan(0);

    const original = within(preview()).getByTestId('original-text');
    expect(original).toHaveTextContent(en.export.exhibit.immutableOriginal);
    expect(original.querySelector('blockquote')).toHaveAttribute('lang', 'pt');

    const draft = within(preview()).getByTestId('draft-translation');
    expect(draft).toHaveAttribute('data-uncertified', 'true');
    expect(within(draft).getByTestId('uncertified-watermark')).toHaveTextContent(en.translation.watermark);
    expect(en.translation.watermark.toUpperCase()).toContain('UNCERTIFIED DRAFT — FOR TRIAGE ONLY');

    const art129 = preview().querySelectorAll('[data-legal-ref="TRANSLATION_ART129_ZPO"] [data-status]');
    expect(art129.length).toBeGreaterThan(0);
    expect(art129[0]).toHaveAttribute('data-status', getLegalConstant('TRANSLATION_ART129_ZPO').status);
  });

  it('police view lists the voice-warning acknowledgement and contact counts', () => {
    openExport('A');
    expect(within(preview()).getAllByTestId('voice-ack-flag')[0]).toHaveTextContent(en.export.exhibit.voiceAckYes);
    expect(within(preview()).getByTestId('section-contactSummary')).toBeInTheDocument();
    expect(within(preview()).getByTestId('section-hashManifest')).toBeInTheDocument();
    expect(within(preview()).getByTestId('complaint-reminder')).toBeInTheDocument();
  });

  it('Migrationsamt is a clickable stub with FIZ and Opferhilfe pointers and no print view', () => {
    openExport('A');
    const tab = screen.getAllByRole('tab')[EXPORT_AUDIENCES.indexOf('MigrationsamtStub')]!;
    expect(tab).toHaveTextContent(en.export.futurePhase);
    fireEvent.click(tab);
    expect(tab).toHaveAttribute('aria-selected', 'true');

    const stub = screen.getByTestId('migrationsamt-stub');
    expect(stub).toHaveTextContent(getLegalConstant('ZH_FIZ').valueOrRule);
    expect(stub.querySelector('[data-legal-ref="HELPLINE_OHG_142"]')).not.toBeNull();
    expect(stub.querySelector('[data-legal-ref="RESIDENCE_ART50"] [data-status="verified"]')).not.toBeNull();
    expect(within(stub).getByTestId('disclaimer-MIGRATION_INDIVIDUAL_REVIEW')).toBeInTheDocument();
    expect(screen.queryByTestId('print-preview')).toBeNull();
    expect(screen.queryByRole('button', { name: en.export.print })).toBeNull();
  });

  it('print button calls window.print and the chrome is marked print-hidden', () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => {});
    openExport('A');
    fireEvent.click(screen.getByRole('button', { name: en.export.print }));
    expect(print).toHaveBeenCalledTimes(1);
    expect(document.querySelector('header')).toHaveAttribute('data-print-hide');
    expect(screen.getByRole('tablist').closest('[data-print-hide]')).not.toBeNull();
    expect(preview().closest('[data-print-hide]')).toBeNull();
  });

  it('arrow keys move between audience tabs', () => {
    openExport('A');
    const list = screen.getByRole('tablist');
    fireEvent.keyDown(list, { key: 'ArrowRight' });
    expect(screen.getAllByRole('tab')[1]).toHaveAttribute('aria-selected', 'true');
    fireEvent.keyDown(list, { key: 'End' });
    expect(screen.getByTestId('migrationsamt-stub')).toBeInTheDocument();
  });

  const combos = (['A', 'B'] as const).flatMap((p) => (['EN', 'DE'] as const).map((l) => [p, l] as const));

  it.each(combos)('persona %s in %s: zero diagnostic, risk or score language in any export', (persona, language) => {
    openExport(persona);
    setLanguage(language);
    const dict = language === 'DE' ? de : en;
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(dict.export.title);
    for (const a of EXPORT_AUDIENCES) {
      selectAudience(a);
      const panel = screen.getByRole('tabpanel');
      expect(textWithoutLegalRefs(panel)).not.toMatch(BANNED);
      expect(panel.textContent ?? '').not.toMatch(BANNED_EVEN_IN_LEGAL_REFS);
    }
  });
});
