import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { VERIFICATION_STATUSES } from '../types/schema';
import { LEGAL_CATEGORIES, LEGAL_CONSTANTS, getLegalConstant, type LegalConstant } from './legalConstants';
import { renderLegalReviewTable } from './legalReviewTable';

/** Only items the Product Bible explicitly marks [verified]. Change only with a source. */
const VERIFIED_ALLOWLIST = [
  'HELPLINE_OHG_142',
  'STALKING_STATUTE',
  'RESIDENCE_ART50',
  'RESIDENCE_ART50_INDICATORS',
].sort();

/** Every key from Product Bible Block 3 must exist. */
const BLOCK_3_IDS = [
  'EMERGENCY_POLICE',
  'EMERGENCY_AMBULANCE',
  'HELPLINE_OHG_142',
  'HELPLINE_EMOTIONAL_143',
  'HELPLINE_YOUTH_147',
  'ZH_BIF',
  'ZH_SHELTER_VIOLETTA',
  'ZH_FIZ',
  'ZH_SCHULDEN',
  'STALKING_STATUTE',
  'RESIDENCE_ART50',
  'AUDIO_BAN_179TER',
  'ZH_GSG_EVICTION',
  'CIVIL_ORDER_28B',
  'OHG_SOFORTHILFE_ZH',
  'COPARENT_DAILY',
  'ZH_ALBV_CAP',
  'DEBT_SHIELD_8A',
];

describe('LEGAL_CONSTANTS', () => {
  it('has unique SCREAMING_SNAKE ids', () => {
    const ids = LEGAL_CONSTANTS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[A-Z][A-Z0-9]*(_[A-Z0-9]+)*$/);
  });

  it('has every required field filled with an allowed value', () => {
    for (const c of LEGAL_CONSTANTS) {
      expect(LEGAL_CATEGORIES).toContain(c.category);
      expect(VERIFICATION_STATUSES).toContain(c.status);
      expect(c.labelEn.trim()).not.toBe('');
      expect(c.labelDe.trim()).not.toBe('');
      expect(c.valueOrRule.trim()).not.toBe('');
      expect(c.sourceRef.trim()).not.toBe('');
      expect(c.lastVerified === null || /^\d{4}-\d{2}-\d{2}$/.test(c.lastVerified)).toBe(true);
      expect(c.sourceUrl === null || c.sourceUrl.startsWith('https://')).toBe(true);
    }
  });

  it('marks exactly the Product Bible [verified] items as verified', () => {
    const verified = LEGAL_CONSTANTS.filter((c) => c.status === 'verified')
      .map((c) => c.id)
      .sort();
    expect(verified).toEqual(VERIFIED_ALLOWLIST);
  });

  it('contains every Product Bible Block 3 key', () => {
    const ids = new Set<string>(LEGAL_CONSTANTS.map((c) => c.id));
    for (const id of BLOCK_3_IDS) expect(ids.has(id)).toBe(true);
  });

  it('keeps Art. 77f VZAE separate from verified Art. 50 AIG', () => {
    expect(getLegalConstant('RESIDENCE_77F_VZAE').status).toBe('needs-lawyer');
    expect(getLegalConstant('RESIDENCE_ART50').valueOrRule).not.toContain('77f');
  });

  it('flags the Editionspflicht question for archived triage notes', () => {
    const entry = getLegalConstant('OPEN_EDITIONSPFLICHT_TRIAGE_NOTES');
    expect(entry.status).toBe('needs-lawyer');
    expect(entry.category).toBe('OpenLegalQuestion');
  });

  it('throws on an unknown id', () => {
    // @ts-expect-error: deliberately invalid id
    expect(() => getLegalConstant('NOT_A_REAL_ID')).toThrow();
  });
});

describe('docs/LEGAL_REVIEW_TABLE.md', () => {
  it('is up to date with legalConstants.ts (run `npm run generate:legal-table`)', () => {
    const onDisk = readFileSync(resolve(process.cwd(), 'docs/LEGAL_REVIEW_TABLE.md'), 'utf8').replace(/\r\n/g, '\n');
    expect(onDisk).toBe(renderLegalReviewTable());
  });

  it('lists every entry id', () => {
    const md = renderLegalReviewTable();
    for (const c of LEGAL_CONSTANTS) expect(md).toContain(`\`${c.id}\``);
  });

  it('includes the exact UI wording (dialNumber, shortEn, shortDe) in each entry row', () => {
    const rows = renderLegalReviewTable().split('\n');
    const withUiText = LEGAL_CONSTANTS.filter(
      (c: LegalConstant) => c.dialNumber !== undefined || c.shortEn !== undefined || c.shortDe !== undefined,
    );
    expect(withUiText.map((c) => c.id)).toEqual(
      expect.arrayContaining(['EMERGENCY_POLICE', 'EMERGENCY_AMBULANCE', 'HELPLINE_OHG_142', 'AUDIO_BAN_179TER']),
    );
    for (const c of withUiText as readonly LegalConstant[]) {
      const line = rows.find((r) => r.includes(`\`${c.id}\``));
      expect(line).toBeDefined();
      if (c.dialNumber) expect(line).toContain(`**${c.dialNumber}**`);
      if (c.shortEn) expect(line).toContain(c.shortEn.replace(/\|/g, '\\|'));
      if (c.shortDe) expect(line).toContain(c.shortDe.replace(/\|/g, '\\|'));
    }
  });
});
