/**
 * Frontend-only mock data model for the demo prototype.
 *
 * Conventions
 * - Internal codes are PascalCase string literals derived from `as const` arrays.
 *   They are NEVER rendered directly: every code has a display label in
 *   `src/i18n/{en,de}.ts` under `labels.*`, typed as `Record<Code, string>` so a
 *   missing label fails to compile.
 * - Names are strictly neutral and descriptive. No accusatory, clinical,
 *   diagnostic, or risk/danger-score fields exist anywhere in this model.
 * - Originals are immutable. Corrections and additions are dated addenda.
 */

// ---------------------------------------------------------------------------
// Shared primitives
// ---------------------------------------------------------------------------

/** ISO-8601 date-time string, e.g. "2026-03-14T21:40:00+01:00". */
export type IsoDateTime = string;
/** ISO-8601 calendar date string, e.g. "2026-03-14". */
export type IsoDate = string;
/** Opaque local demo identifier. Never a real case or person reference. */
export type DemoId = string;

export const LANGUAGE_CODES = ['en', 'de'] as const;
export type LanguageCode = (typeof LANGUAGE_CODES)[number];

// ---------------------------------------------------------------------------
// Code sets (internal keys; display labels live in i18n)
// ---------------------------------------------------------------------------

export const EVIDENCE_KINDS = ['File', 'Photo', 'Voice', 'Text'] as const;
export type EvidenceKind = (typeof EVIDENCE_KINDS)[number];

/** The single category pill chosen during 15-second capture. */
export const CAPTURE_CATEGORIES = [
  'MessageOrContact',
  'ChildOrHandover',
  'MoneyOrMaintenance',
  'AuthorityOrOrder',
  'SafetyOrPhysical',
] as const;
export type CaptureCategory = (typeof CAPTURE_CATEGORIES)[number];

/** The three simulated inputs offered by 15-second capture. */
export const CAPTURE_INPUTS = ['ScreenshotOrFile', 'VoiceMemo', 'QuickText'] as const;
export type CaptureInput = (typeof CAPTURE_INPUTS)[number];

/**
 * Where an item lives. Everything enters `RawInbox`; a triage decision moves it:
 * Include in Dossier → CuratedTimeline, Keep for Pattern Count Only → PatternOnly,
 * Archive (Low Friction) → Archived. Nothing is ever deleted by triage.
 */
export const EVIDENCE_STAGES = ['RawInbox', 'CuratedTimeline', 'PatternOnly', 'Archived'] as const;
export type EvidenceStage = (typeof EVIDENCE_STAGES)[number];

export const TRIAGE_DECISIONS = ['IncludeInDossier', 'PatternCountOnly', 'Archive'] as const;
export type TriageDecision = (typeof TRIAGE_DECISIONS)[number];

/** Neutral contact channel used for objective pattern counts. No severity field exists. */
export const CONTACT_CHANNELS = ['Message', 'Call', 'VoiceMessage', 'HandoverChange'] as const;
export type ContactChannel = (typeof CONTACT_CHANNELS)[number];

export const CONTEXT_NOTE_KINDS = ['General', 'ObjectiveFacts', 'DailyLifeImpact'] as const;
export type ContextNoteKind = (typeof CONTEXT_NOTE_KINDS)[number];

/** Neutral, observable description of what a timeline entry records. */
export const TIMELINE_ENTRY_TYPES = [
  'ContactByOtherParty',
  'FilingByOtherParty',
  'MyActionTaken',
  'AuthorityAction',
  'ChildRelatedObservation',
  'ContextNote',
] as const;
export type TimelineEntryType = (typeof TIMELINE_ENTRY_TYPES)[number];

export const EXPORT_AUDIENCES = [
  'PoliceProsecutor',
  'Kesb',
  'CivilCourt',
  'CallPrepCard',
  'MigrationsamtStub',
] as const;
export type ExportAudience = (typeof EXPORT_AUDIENCES)[number];

export const AGENCY_TYPES = [
  'Police',
  'Prosecutor',
  'CivilCourt',
  'Kesb',
  'MigrationOffice',
  'Alimentenhilfe',
  'VictimSupport',
] as const;
export type AgencyType = (typeof AGENCY_TYPES)[number];

export const DECISION_SCOPES = ['Everyday', 'Major'] as const;
export type DecisionScope = (typeof DECISION_SCOPES)[number];

export const VERIFICATION_STATUSES = ['verified', 'unverified', 'needs-lawyer'] as const;
export type VerificationStatus = (typeof VERIFICATION_STATUSES)[number];

// ---------------------------------------------------------------------------
// Evidence
// ---------------------------------------------------------------------------

/** Text in each UI language (for fixture summaries; never for originals). */
export type Localized = Readonly<Record<LanguageCode, string>>;

/** A dated, immutable note appended to an item. Originals are never edited in place. */
export interface ContextNote {
  readonly id: DemoId;
  readonly createdAt: IsoDateTime;
  readonly text: string;
  readonly kind: ContextNoteKind;
}

/** Older name for a dated note; kept for timeline events. */
export type Addendum = ContextNote;

/** One objective contact event used only for counts and times. */
export interface PatternEvent {
  readonly id: DemoId;
  readonly occurredAt: IsoDateTime;
  readonly channel: ContactChannel;
}

/** The original exhibit exactly as captured. Immutable by type. */
export interface EvidenceOriginal {
  readonly fileName?: string;
  readonly mimeType?: string;
  /** Text content or a short neutral description of the media. */
  readonly textContent?: string;
  readonly language?: string;
}

/** Machine/assisted draft translation shown side-by-side with the original. */
export interface DraftTranslation {
  readonly targetLanguage: LanguageCode;
  readonly text: string;
  /** Always true: rendered with the "Uncertified Draft — For Triage Only" watermark. */
  readonly isUncertifiedDraft: true;
}

/** Simulated ZertES/eIDAS-style seal. Purely illustrative in this demo. */
export interface SimulatedSeal {
  readonly isSimulated: true;
  /** Proves existence/integrity from upload time only, not authenticity before upload. */
  readonly scope: 'UploadTimeOnly';
  readonly sealedAt: IsoDateTime;
  readonly demoHash: string;
}

export interface EvidenceItem {
  readonly id: DemoId;
  readonly kind: EvidenceKind;
  readonly category: CaptureCategory;
  stage: EvidenceStage;
  /** When the user says the underlying event happened (user-stated). */
  readonly capturedAt: IsoDateTime;
  /** When the item entered the app. */
  readonly uploadedAt: IsoDateTime;
  readonly original: EvidenceOriginal;
  /** Calm, neutral description shown beside (blurred) previews. */
  readonly summary?: Localized;
  /** Dated, append-only notes. The original is never changed. */
  readonly contextNotes: readonly ContextNote[];
  /** One draft per UI language, shown beside the untouched original. */
  readonly draftTranslations?: readonly DraftTranslation[];
  readonly simulatedSeal: SimulatedSeal;
  /** Voice items only: user acknowledged the Art. 179ter StGB recording warning. */
  readonly voiceConsentWarningAcknowledged?: boolean;
  /** If set, this item also counts in Pattern View. */
  readonly patternChannel?: ContactChannel;
}

// ---------------------------------------------------------------------------
// Curated timeline
// ---------------------------------------------------------------------------

export interface TimelineEvent {
  readonly id: DemoId;
  readonly occurredAt: IsoDateTime;
  readonly entryType: TimelineEntryType;
  /** Observable facts only (who / what / when / where). */
  readonly objectiveFacts: string;
  /** Effects on daily life, kept separate from facts. */
  readonly dailyLifeImpact?: string;
  readonly linkedEvidenceIds: readonly DemoId[];
  readonly addenda: readonly Addendum[];
}

// ---------------------------------------------------------------------------
// Export profiles
// ---------------------------------------------------------------------------

export interface ExportExclusions {
  readonly excludePrivateNotes: boolean;
  readonly excludeRawInbox: boolean;
  readonly excludeUnclearedVoice: boolean;
  readonly excludeMediaAttachments: boolean;
}

export interface ExportProfile {
  readonly id: DemoId;
  readonly audience: ExportAudience;
  readonly includedEntryTypes: readonly TimelineEntryType[];
  readonly exclusions: ExportExclusions;
  /** IDs into `LEGAL_CONSTANTS` whose disclaimers must render on this export. */
  readonly disclaimerConstantIds: readonly string[];
  /** True for clickable-only stubs (e.g. Migrationsamt). */
  readonly isStub: boolean;
}

// ---------------------------------------------------------------------------
// Post-separation companion stubs (Pass 4)
// ---------------------------------------------------------------------------

/** Neutral kinds of logged orders or procedures. Display labels live in i18n. */
export const ORDER_KINDS = [
  'ContactRestriction',
  'HandoverSchedule',
  'MaintenanceOrder',
  'ClarificationOngoing',
  'CollectionRequest',
] as const;
export type OrderKind = (typeof ORDER_KINDS)[number];

/**
 * Neutral subject tags of an order. Used ONLY to notice that two logged orders
 * touch the same subject in overlapping periods, never to judge them.
 */
export const ORDER_TERMS = ['Contact', 'Handover', 'Money'] as const;
export type OrderTerm = (typeof ORDER_TERMS)[number];

export const AUTHORITY_CONTACT_ROLES = [
  'CaseOfficer',
  'CourtClerk',
  'KesbCaseworker',
  'ProsecutorOffice',
  'AlimentenhilfeCaseworker',
] as const;
export type AuthorityContactRole = (typeof AUTHORITY_CONTACT_ROLES)[number];

export interface LoggedOrder {
  readonly id: DemoId;
  readonly kind: OrderKind;
  readonly terms: readonly OrderTerm[];
  readonly startDate: IsoDate;
  /** Open-ended if absent. */
  readonly endDate?: IsoDate;
}

export interface AuthorityCase {
  readonly id: DemoId;
  readonly agency: AgencyType;
  /** Fictional demo reference only. */
  readonly fictionalCaseRef: string;
  /** Role of the person the user deals with at this authority (no names). */
  readonly contactRole: AuthorityContactRole;
  readonly activeOrders: readonly LoggedOrder[];
}

/** In-app-only reminder codes. Never pushed, never shown as a countdown. */
export const DEADLINE_WATCH_CODES = [
  'hearingDate',
  'orderEndDate',
  'kesbConversation',
  'albvDocuments',
  'complaintWindow',
] as const;
export type DeadlineWatchCode = (typeof DEADLINE_WATCH_CODES)[number];

export interface DeadlineWatch {
  readonly id: DemoId;
  readonly code: DeadlineWatchCode;
  readonly caseRef?: string;
  /** Calendar date shown as a date. Absent for neutral "ask your lawyer" reminders. */
  readonly date?: IsoDate;
}

export interface CoParentingEvent {
  readonly id: DemoId;
  readonly occurredAt: IsoDateTime;
  readonly decisionScope: DecisionScope;
  readonly entryType: TimelineEntryType;
  readonly objectiveFacts: string;
  /** The user's own (calm, child-focused) response, if any. */
  readonly myResponse?: string;
}

export const MAINTENANCE_DOC_CODES = ['CourtDecision', 'BankStatements', 'ProofOfResidence'] as const;
export type MaintenanceDocCode = (typeof MAINTENANCE_DOC_CODES)[number];

export interface MaintenanceDocumentItem {
  readonly id: DemoId;
  readonly code: MaintenanceDocCode;
  readonly done: boolean;
}

export interface MaintenanceEntry {
  readonly id: DemoId;
  /** Month the payment relates to, e.g. "2026-03". */
  readonly period: string;
  readonly amountDueChf: number;
  readonly amountReceivedChf: number;
  readonly documentChecklist: readonly MaintenanceDocumentItem[];
}
