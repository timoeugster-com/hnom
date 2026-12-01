import { PERSONA_IDS, type PersonaId } from '../data/demoPersonas';
import { createVaultState, vaultReducer, type VaultState } from '../state/vault';
import { EXPORT_AUDIENCES, type ExportAudience } from '../types/schema';
import { EXPORTED_NOTE_KINDS, EXPORT_PROFILES, UPLOAD_SCOPE_CONSTANT, buildDossier, contactSummary } from './dossier';

/** Same fixed clock as src/test/appHarness.tsx. */
const TEST_NOW = new Date('2026-11-30T12:00:00');
const PRINTABLE =EXPORT_AUDIENCES.filter((a) => !EXPORT_PROFILES[a].isStub);

function dossier(vault: VaultState, audience: ExportAudience) {
  return buildDossier(vault, vault.personaId, audience, TEST_NOW);
}

function triage(vault: VaultState, itemId: string, decision: 'IncludeInDossier' | 'Archive' | 'PatternCountOnly') {
  return vaultReducer(vault, { type: 'triage', itemId, decision, at: TEST_NOW.toISOString() });
}

describe('buildDossier', () => {
  describe.each(PERSONA_IDS)('persona %s', (id: PersonaId) => {
    const vault = createVaultState(id, TEST_NOW);
    const excludedIds = vault.items.filter((i) => i.stage !== 'CuratedTimeline').map((i) => i.id);

    it.each(EXPORT_AUDIENCES)('%s: exhibits come only from the Curated Timeline', (audience) => {
      const d = dossier(vault, audience);
      for (const e of [...d.exhibits, ...d.complianceLog]) expect(e.item.stage).toBe('CuratedTimeline');
      const ids = d.exhibits.map((e) => e.item.id);
      for (const ex of excludedIds) expect(ids).not.toContain(ex);
    });

    it.each(EXPORT_AUDIENCES)('%s: never exports private General notes', (audience) => {
      for (const e of dossier(vault, audience).exhibits) {
        for (const n of e.notes) expect(EXPORTED_NOTE_KINDS).toContain(n.kind);
      }
    });

    it.each(PRINTABLE)('%s: always carries the upload-time scope disclaimer', (audience) => {
      expect(EXPORT_PROFILES[audience].disclaimerConstantIds).toContain(UPLOAD_SCOPE_CONSTANT);
    });

    it('KESB includes child-related items only', () => {
      for (const e of dossier(vault, 'Kesb').exhibits) expect(e.item.category).toBe('ChildOrHandover');
    });

    it('call prep card and Migrationsamt stub carry no exhibits', () => {
      expect(dossier(vault, 'CallPrepCard').exhibits).toHaveLength(0);
      const stub = dossier(vault, 'MigrationsamtStub');
      expect(stub.exhibits).toHaveLength(0);
      expect(stub.printable).toBe(false);
    });

    it('numbers exhibits sequentially in chronological order', () => {
      const ex = dossier(vault, 'CivilCourt').exhibits;
      expect(ex.map((e) => e.ref)).toEqual(ex.map((_, i) => `E-${String(i + 1).padStart(2, '0')}`));
      const times = ex.map((e) => e.item.capturedAt);
      expect(times).toEqual([...times].sort());
    });
  });

  it('switching audience changes the selection (persona B: KESB is a strict subset of Civil Court)', () => {
    const vault = createVaultState('B', TEST_NOW);
    const civil = dossier(vault, 'CivilCourt').exhibits.map((e) => e.item.id);
    const kesb = dossier(vault, 'Kesb').exhibits.map((e) => e.item.id);
    expect(kesb.length).toBeGreaterThan(0);
    expect(kesb.length).toBeLessThan(civil.length);
    for (const id of kesb) expect(civil).toContain(id);
  });

  it('persona A has no child-related items, so KESB is empty', () => {
    expect(dossier(createVaultState('A', TEST_NOW), 'Kesb').exhibits).toHaveLength(0);
  });

  it('a Raw Inbox item enters only after it is included in the dossier', () => {
    let vault = createVaultState('B', TEST_NOW);
    const raw = 'ev-b-foreign-chat';
    expect(vault.items.find((i) => i.id === raw)?.stage).toBe('RawInbox');
    expect(dossier(vault, 'CivilCourt').exhibits.map((e) => e.item.id)).not.toContain(raw);
    vault = triage(vault, raw, 'IncludeInDossier');
    const added = dossier(vault, 'CivilCourt').exhibits.find((e) => e.item.id === raw);
    expect(added?.hasTranslation).toBe(true);
  });

  it('archiving a curated item removes it from every dossier', () => {
    let vault = createVaultState('A', TEST_NOW);
    const curated = 'ev-a-police-receipt';
    expect(dossier(vault, 'PoliceProsecutor').exhibits.map((e) => e.item.id)).toContain(curated);
    vault = triage(vault, curated, 'Archive');
    for (const a of EXPORT_AUDIENCES) expect(dossier(vault, a).exhibits.map((e) => e.item.id)).not.toContain(curated);
  });

  it('Pattern-only items are counted in the contact summary but never listed as exhibits', () => {
    const vault = createVaultState('A', TEST_NOW);
    const patternOnly = vault.items.find((i) => i.stage === 'PatternOnly')!;
    const d = dossier(vault, 'PoliceProsecutor');
    expect(d.exhibits.map((e) => e.item.id)).not.toContain(patternOnly.id);

    const withoutIt = { ...vault, items: vault.items.filter((i) => i.id !== patternOnly.id) };
    expect(d.contactSummary!.total).toBe(contactSummary(withoutIt, TEST_NOW).total + 1);
  });

  it('police dossier flags the voice-warning acknowledgement on curated voice items', () => {
    const voice = dossier(createVaultState('A', TEST_NOW), 'PoliceProsecutor').exhibits.filter((e) => e.item.kind === 'Voice');
    expect(voice.length).toBeGreaterThan(0);
    for (const v of voice) expect(v.item.voiceConsentWarningAcknowledged).toBe(true);
  });
});
