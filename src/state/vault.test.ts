import { buildPersonaVault } from '../data/demoPersonas';
import { TEST_NOW } from '../test/appHarness';
import { countedPatternEvents, createVaultState, vaultActions, vaultReducer, type VaultAction } from './vault';

const base = () => createVaultState('A', TEST_NOW);

function capture(input: 'ScreenshotOrFile' | 'VoiceMemo' | 'QuickText', ack = false): VaultAction {
  return { type: 'capture', id: `t-${input}`, at: TEST_NOW.toISOString(), input, category: 'MessageOrContact', voiceWarningAcknowledged: ack };
}

describe('vaultReducer', () => {
  it('capture lands in the Raw Inbox with a simulated, upload-time-only seal', () => {
    const s = vaultReducer(base(), capture('ScreenshotOrFile'));
    const item = s.items.find((i) => i.id === 't-ScreenshotOrFile');
    expect(item?.stage).toBe('RawInbox');
    expect(item?.simulatedSeal).toMatchObject({ isSimulated: true, scope: 'UploadTimeOnly' });
    expect(item?.simulatedSeal.demoHash).toMatch(/^DEMO-[0-9a-f]{8}-[0-9a-f]{8}$/);
  });

  it('refuses a voice capture unless the recording warning was acknowledged', () => {
    const before = base();
    expect(vaultReducer(before, capture('VoiceMemo', false))).toBe(before);
    const after = vaultReducer(before, capture('VoiceMemo', true));
    expect(after.items.at(-1)).toMatchObject({ kind: 'Voice', voiceConsentWarningAcknowledged: true });
  });

  it('every fixture item carries a simulated seal', () => {
    for (const id of ['A', 'B'] as const) {
      for (const item of buildPersonaVault(id, TEST_NOW).items) expect(item.simulatedSeal.isSimulated).toBe(true);
    }
  });

  it('maps each triage decision to a stage without touching the original', () => {
    const s0 = base();
    const target = s0.items.find((i) => i.stage === 'RawInbox')!;
    const cases = [
      ['IncludeInDossier', 'CuratedTimeline'],
      ['PatternCountOnly', 'PatternOnly'],
      ['Archive', 'Archived'],
    ] as const;
    for (const [decision, stage] of cases) {
      const s = vaultReducer(s0, { type: 'triage', itemId: target.id, decision, at: TEST_NOW.toISOString() });
      const moved = s.items.find((i) => i.id === target.id)!;
      expect(moved.stage).toBe(stage);
      expect(moved.original).toBe(target.original);
      expect(moved.simulatedSeal).toBe(target.simulatedSeal);
    }
  });

  it('context notes are appended with a date and never change the original', () => {
    const s0 = base();
    const target = s0.items[0]!;
    const originalCopy = structuredClone(target.original);
    const s1 = vaultReducer(s0, vaultActions.addContextNote(target.id, 'General', 'Added later'));
    const s2 = vaultReducer(s1, vaultActions.addContextNote(target.id, 'DailyLifeImpact', 'Second note'));
    const after = s2.items.find((i) => i.id === target.id)!;
    expect(after.contextNotes.slice(0, target.contextNotes.length)).toEqual(target.contextNotes);
    expect(after.contextNotes.slice(-2).map((n) => n.text)).toEqual(['Added later', 'Second note']);
    expect(after.contextNotes.at(-1)?.createdAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    expect(after.original).toEqual(originalCopy);
    expect(after.capturedAt).toBe(target.capturedAt);
  });

  it('ignores empty notes', () => {
    const s0 = base();
    expect(vaultReducer(s0, vaultActions.addContextNote(s0.items[0]!.id, 'General', '   '))).toBe(s0);
  });

  it('switching persona rebuilds that persona’s fixtures and drops session captures', () => {
    const withCapture = vaultReducer(base(), capture('QuickText'));
    const b = vaultReducer(withCapture, { type: 'switchPersona', personaId: 'B', at: TEST_NOW.toISOString() });
    expect(b.personaId).toBe('B');
    expect(b.items.some((i) => i.id === 't-QuickText')).toBe(false);
    expect(b.items.some((i) => i.original.language === 'pt')).toBe(true);
  });

  it('counts only included and pattern-only items, never raw or archived ones', () => {
    const s = base();
    const counted = countedPatternEvents(s).filter((e) => e.id.startsWith('pi-'));
    const ids = counted.map((e) => e.id.slice(3));
    for (const id of ids) {
      expect(['CuratedTimeline', 'PatternOnly']).toContain(s.items.find((i) => i.id === id)?.stage);
    }
  });
});

describe('fixtures are clearly fictional', () => {
  it('uses DEMO case ids and impossible +41 00 phone numbers only', async () => {
    const { DEMO_PERSONAS } = await import('../data/demoPersonas');
    for (const p of Object.values(DEMO_PERSONAS)) {
      for (const c of p.authorityCases) expect(c.fictionalCaseRef).toMatch(/^DEMO-ZH-2026-\d{3}$/);
      for (const c of p.contacts) expect(c.phone).toMatch(/^\+41 00 /);
    }
  });
});
