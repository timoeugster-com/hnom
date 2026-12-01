/**
 * Pure selection layer for role-specific dossier exports (Pass 3).
 *
 * Rules enforced here (components only render the result):
 * - Exhibits come ONLY from the Curated Timeline. Raw Inbox and Archived items
 *   never enter a dossier; Pattern-only items are never exhibits.
 * - Pattern-only items (and the background contact log) appear only as
 *   objective counts in the contact summary.
 * - Private "General" notes are never exported; only Objective-facts and
 *   Daily-life-impact notes travel with an exhibit.
 * - No scoring, weighting or interpretation of any kind.
 */
import {
  appointmentDate,
  buildAuthorityCases,
  getPersona,
  maintenanceStub,
  type DemoReminderCode,
  type FictionalContact,
  type PersonaId,
} from '../data/demoPersonas';
import type { LegalConstantId } from '../data/legalConstants';
import { countedPatternEvents, type VaultState } from '../state/vault';
import type {
  AuthorityCase,
  CaptureCategory,
  ContactChannel,
  ContextNote,
  ContextNoteKind,
  EvidenceItem,
  ExportAudience,
  ExportProfile,
  IsoDate,
  MaintenanceEntry,
} from '../types/schema';
import { channelTotals, dayPartCounts, eventsInWindow, weeklyCounts, type DayPart } from './patterns';

export const DOSSIER_SECTIONS = [
  'chronology',
  'contactSummary',
  'hashManifest',
  'exhibitIndex',
  'complianceLog',
  'maintenance',
  'authorityTable',
  'keyDates',
  'contacts',
  'safetyStatus',
  'questions',
  'emergencyDistinction',
] as const;
export type DossierSection = (typeof DOSSIER_SECTIONS)[number];

/** Context-note kinds that may leave the vault in an export. */
export const EXPORTED_NOTE_KINDS: readonly ContextNoteKind[] = ['ObjectiveFacts', 'DailyLifeImpact'];

/** Shown in the header and footer of every printable dossier. */
export const PRINT_BANNER_CONSTANT: LegalConstantId = 'EXPORT_SIMULATED_NOT_FOR_FILING';
/** Required on every dossier preview. */
export const UPLOAD_SCOPE_CONSTANT: LegalConstantId = 'EXPORT_UPLOAD_TIME_SCOPE';

export interface AudienceProfile extends Omit<ExportProfile, 'disclaimerConstantIds'> {
  /** Curated categories this audience sees; null = no exhibits at all. 'all' = every curated item. */
  readonly categories: readonly CaptureCategory[] | 'all' | null;
  readonly sections: readonly DossierSection[];
  readonly disclaimerConstantIds: readonly LegalConstantId[];
  /** Neutral legal references printed with the dossier (statute anchors, support services). */
  readonly referenceConstantIds: readonly LegalConstantId[];
}

const NO_RAW = {
  excludePrivateNotes: true,
  excludeRawInbox: true,
  excludeUnclearedVoice: true,
  excludeMediaAttachments: true,
} as const;

export const EXPORT_PROFILES: Readonly<Record<ExportAudience, AudienceProfile>> = {
  PoliceProsecutor: {
    id: 'profile-police',
    audience: 'PoliceProsecutor',
    isStub: false,
    includedEntryTypes: ['ContactByOtherParty', 'AuthorityAction', 'MyActionTaken', 'ContextNote'],
    exclusions: NO_RAW,
    categories: 'all',
    sections: ['contactSummary', 'chronology', 'hashManifest'],
    disclaimerConstantIds: [
      UPLOAD_SCOPE_CONSTANT,
      'EXPORT_NO_FACT_VERIFICATION',
      'AUDIO_BAN_179TER',
      'EXPORT_GENERAL_INFO',
    ],
    referenceConstantIds: ['STALKING_STATUTE', 'ANTRAGSDELIKTE_3_MONTH_WINDOW'],
  },
  Kesb: {
    id: 'profile-kesb',
    audience: 'Kesb',
    isStub: false,
    includedEntryTypes: ['ChildRelatedObservation', 'AuthorityAction', 'MyActionTaken'],
    exclusions: NO_RAW,
    categories: ['ChildOrHandover'],
    sections: ['chronology', 'authorityTable'],
    disclaimerConstantIds: [UPLOAD_SCOPE_CONSTANT, 'EXPORT_NO_FACT_VERIFICATION', 'EXPORT_GENERAL_INFO'],
    referenceConstantIds: ['COPARENT_DAILY', 'KESB_RIGHT_TO_BE_HEARD_447', 'KESB_FILE_ACCESS_449B'],
  },
  CivilCourt: {
    id: 'profile-civil',
    audience: 'CivilCourt',
    isStub: false,
    includedEntryTypes: ['ContactByOtherParty', 'FilingByOtherParty', 'AuthorityAction', 'MyActionTaken'],
    exclusions: NO_RAW,
    categories: 'all',
    sections: ['exhibitIndex', 'contactSummary', 'complianceLog', 'maintenance', 'chronology'],
    disclaimerConstantIds: [
      UPLOAD_SCOPE_CONSTANT,
      'EXPORT_NO_FACT_VERIFICATION',
      'TRANSLATION_ART129_ZPO',
      'PARTEIENTSCHAEDIGUNG_FEE_RISK',
      'EXPORT_GENERAL_INFO',
    ],
    referenceConstantIds: ['CIVIL_ORDER_28B'],
  },
  CallPrepCard: {
    id: 'profile-callprep',
    audience: 'CallPrepCard',
    isStub: false,
    includedEntryTypes: [],
    exclusions: NO_RAW,
    categories: null,
    sections: ['authorityTable', 'keyDates', 'contacts', 'safetyStatus', 'questions', 'emergencyDistinction'],
    disclaimerConstantIds: [UPLOAD_SCOPE_CONSTANT, 'EXPORT_GENERAL_INFO'],
    referenceConstantIds: ['EMERGENCY_POLICE', 'HELPLINE_OHG_142'],
  },
  MigrationsamtStub: {
    id: 'profile-migration',
    audience: 'MigrationsamtStub',
    isStub: true,
    includedEntryTypes: [],
    exclusions: NO_RAW,
    categories: null,
    sections: [],
    disclaimerConstantIds: ['MIGRATION_INDIVIDUAL_REVIEW'],
    referenceConstantIds: [
      'RESIDENCE_ART50',
      'RESIDENCE_ART50_INDICATORS',
      'RESIDENCE_77F_VZAE',
      'ZH_FIZ',
      'HELPLINE_OHG_142',
    ],
  },
};

export interface DossierExhibit {
  /** Stable exhibit reference within this dossier, e.g. "E-01". */
  readonly ref: string;
  readonly item: EvidenceItem;
  /** Only exported note kinds; the original is untouched. */
  readonly notes: readonly ContextNote[];
  readonly hasTranslation: boolean;
}

export interface ContactSummary {
  readonly weeks: number;
  readonly total: number;
  readonly firstWeek: number;
  readonly lastWeek: number;
  readonly byChannel: Readonly<Record<ContactChannel, number>>;
  readonly byDayPart: Readonly<Record<DayPart, number>>;
}

export interface KeyDate {
  readonly code: DemoReminderCode;
  readonly date?: IsoDate;
  readonly caseRef?: string;
  readonly constantIds: readonly LegalConstantId[];
}

export interface Dossier {
  readonly audience: ExportAudience;
  readonly profile: AudienceProfile;
  readonly printable: boolean;
  readonly exhibits: readonly DossierExhibit[];
  readonly complianceLog: readonly DossierExhibit[];
  readonly contactSummary: ContactSummary | null;
  readonly maintenance: MaintenanceEntry | null;
  readonly authorityCases: readonly AuthorityCase[];
  readonly keyDates: readonly KeyDate[];
  readonly contacts: readonly FictionalContact[];
}

export const SUMMARY_WEEKS = 8;

function exportedNotes(item: EvidenceItem): ContextNote[] {
  return item.contextNotes.filter((n) => EXPORTED_NOTE_KINDS.includes(n.kind));
}

/** Curated Timeline items only, oldest first. The single entry point for exhibits. */
export function curatedPool(vault: VaultState): EvidenceItem[] {
  return vault.items
    .filter((i) => i.stage === 'CuratedTimeline')
    .sort((a, b) => a.capturedAt.localeCompare(b.capturedAt));
}

function isComplianceItem(item: EvidenceItem): boolean {
  return item.category === 'AuthorityOrOrder' || item.patternChannel === 'HandoverChange';
}

export function contactSummary(vault: VaultState, now: Date, weeks = SUMMARY_WEEKS): ContactSummary {
  const events = eventsInWindow(countedPatternEvents(vault), now, weeks);
  const weekly = weeklyCounts(events, now, weeks);
  return {
    weeks,
    total: events.length,
    firstWeek: weekly[0]?.total ?? 0,
    lastWeek: weekly[weekly.length - 1]?.total ?? 0,
    byChannel: channelTotals(weekly),
    byDayPart: dayPartCounts(events),
  };
}

export function buildDossier(vault: VaultState, personaId: PersonaId, audience: ExportAudience, now: Date): Dossier {
  const profile = EXPORT_PROFILES[audience];
  const persona = getPersona(personaId);
  const { categories, sections } = profile;

  const selected =
    categories === null
      ? []
      : curatedPool(vault).filter((i) => categories === 'all' || categories.includes(i.category));

  const exhibits: DossierExhibit[] = selected.map((item, idx) => ({
    ref: `E-${String(idx + 1).padStart(2, '0')}`,
    item,
    notes: exportedNotes(item),
    hasTranslation: (item.draftTranslations?.length ?? 0) > 0,
  }));

  return {
    audience,
    profile,
    printable: !profile.isStub,
    exhibits,
    complianceLog: sections.includes('complianceLog') ? exhibits.filter((e) => isComplianceItem(e.item)) : [],
    contactSummary: sections.includes('contactSummary') ? contactSummary(vault, now) : null,
    maintenance: sections.includes('maintenance') ? maintenanceStub(personaId, now) : null,
    authorityCases: sections.includes('authorityTable') ? buildAuthorityCases(personaId, now) : [],
    keyDates: sections.includes('keyDates')
      ? persona.reminders.map((r) => ({
          code: r.code,
          date: r.inDays !== undefined ? appointmentDate(now, r.inDays) : undefined,
          caseRef: r.caseRef,
          constantIds: r.constantIds,
        }))
      : [],
    contacts: sections.includes('contacts') ? persona.contacts : [],
  };
}
