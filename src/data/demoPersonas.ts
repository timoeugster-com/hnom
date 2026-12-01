/**
 * FICTIONAL dual-persona demo fixtures. Every name, case ID, phone number,
 * message and figure below is invented for this prototype. Never put real
 * data here.
 *
 * Dates are expressed relative to "now" (days ago + local hour) and turned
 * into concrete items by `buildPersonaVault(id, now)`, so the demo always
 * looks recent and tests can pin the clock. Nothing here is random.
 *
 * Exhibit originals keep their original language (they are evidence and are
 * never translated in place). UI copy lives in src/i18n.
 */
import { atDaysAgo } from '../lib/clock';
import { createSimulatedSeal } from '../lib/simulatedSeal';
import type {
  AuthorityCase,
  CaptureCategory,
  ContactChannel,
  ContextNoteKind,
  DraftTranslation,
  EvidenceItem,
  EvidenceKind,
  EvidenceOriginal,
  EvidenceStage,
  IsoDate,
  Localized,
  MaintenanceEntry,
  PatternEvent,
} from '../types/schema';
import type { LegalConstantId } from './legalConstants';

export const PERSONA_IDS = ['A', 'B'] as const;
export type PersonaId = (typeof PERSONA_IDS)[number];
export const DEFAULT_PERSONA: PersonaId = 'A';

// ---------------------------------------------------------------------------
// Reminders & contacts
// ---------------------------------------------------------------------------

export const DEMO_REMINDER_CODES = ['complaintWindow', 'counsellingAppointment', 'hearingPrep'] as const;
export type DemoReminderCode = (typeof DEMO_REMINDER_CODES)[number];

export interface DemoReminder {
  readonly code: DemoReminderCode;
  /** Legal constants cited (rendered with their status badges). */
  readonly constantIds: readonly LegalConstantId[];
  /** Fictional appointment, in days from now. Shown as a date, never a countdown. */
  readonly inDays?: number;
  readonly caseRef?: string;
}

export const CONTACT_ROLES = ['Lawyer', 'Counsellor', 'TrustedPerson'] as const;
export type ContactRole = (typeof CONTACT_ROLES)[number];

export interface FictionalContact {
  readonly role: ContactRole;
  readonly name: string;
  /** Deliberately impossible "+41 00 …" numbers. */
  readonly phone: string;
}

// ---------------------------------------------------------------------------
// Evidence specs (relative dates)
// ---------------------------------------------------------------------------

interface EvidenceSpec {
  readonly key: string;
  readonly kind: EvidenceKind;
  readonly category: CaptureCategory;
  readonly stage: EvidenceStage;
  readonly daysAgo: number;
  readonly hour: number;
  readonly minute?: number;
  readonly original: EvidenceOriginal;
  readonly summary: Localized;
  readonly draftTranslations?: readonly DraftTranslation[];
  readonly voiceConsentWarningAcknowledged?: boolean;
  readonly patternChannel?: ContactChannel;
  readonly notes?: readonly { daysAgo: number; hour: number; kind: ContextNoteKind; text: string }[];
}

/** Weekly background contact log, oldest week first (8 weeks). */
interface PatternSpec {
  readonly weekly: readonly { readonly channel: ContactChannel; readonly counts: readonly number[] }[];
  /** Local hours cycled through deterministically when placing events. */
  readonly hours: readonly number[];
}

export interface PersonaFixture {
  readonly id: PersonaId;
  readonly hasChildren: boolean;
  readonly authorityCases: readonly AuthorityCase[];
  readonly contacts: readonly FictionalContact[];
  readonly reminders: readonly DemoReminder[];
  readonly maintenance?: Omit<MaintenanceEntry, 'period'> & { readonly monthsAgo: number };
  readonly evidence: readonly EvidenceSpec[];
  readonly pattern: PatternSpec;
}

// ---------------------------------------------------------------------------
// Persona A: unmarried ex-partner, no children. Repeated unwanted contact.
// ---------------------------------------------------------------------------

const PERSONA_A: PersonaFixture = {
  id: 'A',
  hasChildren: false,
  authorityCases: [
    { id: 'case-a-1', agency: 'Police', fictionalCaseRef: 'DEMO-ZH-2026-002', activeOrderSummaries: [] },
  ],
  contacts: [
    { role: 'Lawyer', name: 'Demo-Anwältin L. Muster (fictional)', phone: '+41 00 000 00 01' },
    { role: 'Counsellor', name: 'Demo-Beratungsstelle Limmat (fictional)', phone: '+41 00 000 00 02' },
    { role: 'TrustedPerson', name: 'Sam (fictional friend)', phone: '+41 00 000 00 03' },
  ],
  reminders: [
    { code: 'complaintWindow', constantIds: ['STALKING_STATUTE', 'ANTRAGSDELIKTE_3_MONTH_WINDOW'] },
    { code: 'counsellingAppointment', constantIds: [], inDays: 3 },
  ],
  evidence: [
    {
      key: 'a-old-screenshot',
      kind: 'File',
      category: 'MessageOrContact',
      stage: 'CuratedTimeline',
      daysAgo: 45,
      hour: 23,
      minute: 40,
      original: {
        fileName: 'screenshot_demo_chat.png',
        mimeType: 'image/png',
        language: 'de',
        textContent: 'Screenshot: 14 eingehende Nachrichten zwischen 23:12 und 01:47 (fiktiv).',
      },
      summary: {
        en: 'Screenshot of a chat: 14 incoming messages late in the evening (fictional).',
        de: 'Screenshot eines Chats: 14 eingehende Nachrichten spät am Abend (fiktiv).',
      },
      notes: [
        {
          daysAgo: 44,
          hour: 9,
          kind: 'DailyLifeImpact',
          text: 'Slept badly; phone on silent for work the next day.',
        },
      ],
    },
    {
      key: 'a-police-receipt',
      kind: 'Photo',
      category: 'AuthorityOrOrder',
      stage: 'CuratedTimeline',
      daysAgo: 20,
      hour: 14,
      minute: 5,
      original: {
        fileName: 'photo_demo_receipt.jpg',
        mimeType: 'image/jpeg',
        language: 'de',
        textContent: 'Foto: Empfangsbestätigung der Polizei, Referenz DEMO-ZH-2026-002 (fiktiv).',
      },
      summary: {
        en: 'Photo of a police receipt, reference DEMO-ZH-2026-002 (fictional).',
        de: 'Foto einer Empfangsbestätigung der Polizei, Referenz DEMO-ZH-2026-002 (fiktiv).',
      },
    },
    {
      key: 'a-voicemail-curated',
      kind: 'Voice',
      category: 'MessageOrContact',
      stage: 'CuratedTimeline',
      daysAgo: 16,
      hour: 22,
      minute: 50,
      original: {
        fileName: 'voicemail_demo_earlier.m4a',
        mimeType: 'audio/mp4',
        language: 'de',
        textContent: 'Simulierte Combox-Nachricht, 31 Sekunden (fiktiv). Keine Aufnahme eines Gesprächs.',
      },
      summary: {
        en: 'Earlier voicemail, 31 seconds, left after I asked for no further contact (simulated). Not a recording of a conversation.',
        de: 'Frühere Combox-Nachricht, 31 Sekunden, nach meiner Bitte um keinen weiteren Kontakt (simuliert). Keine Aufnahme eines Gesprächs.',
      },
      voiceConsentWarningAcknowledged: true,
      patternChannel: 'VoiceMessage',
      notes: [
        {
          daysAgo: 16,
          hour: 23,
          kind: 'ObjectiveFacts',
          text: 'Voicemail arrived at 22:50 after I had written that I do not want further contact.',
        },
      ],
    },
    {
      key: 'a-pattern-only',
      kind: 'File',
      category: 'MessageOrContact',
      stage: 'PatternOnly',
      daysAgo: 10,
      hour: 0,
      minute: 15,
      original: {
        fileName: 'screenshot_demo_message.png',
        mimeType: 'image/png',
        language: 'de',
        textContent: 'Screenshot: eine Nachricht um 00:15 (fiktiv).',
      },
      summary: {
        en: 'Screenshot of one message just after midnight (fictional).',
        de: 'Screenshot einer Nachricht kurz nach Mitternacht (fiktiv).',
      },
      patternChannel: 'Message',
    },
    {
      key: 'a-voicemail',
      kind: 'Voice',
      category: 'MessageOrContact',
      stage: 'RawInbox',
      daysAgo: 6,
      hour: 23,
      minute: 55,
      original: {
        fileName: 'voicemail_demo.m4a',
        mimeType: 'audio/mp4',
        language: 'de',
        textContent: 'Simulierte Combox-Nachricht, 48 Sekunden (fiktiv). Keine Aufnahme eines Gesprächs.',
      },
      summary: {
        en: 'Voicemail left on my phone, 48 seconds (simulated). Not a recording of a conversation.',
        de: 'Combox-Nachricht auf meinem Handy, 48 Sekunden (simuliert). Keine Aufnahme eines Gesprächs.',
      },
      voiceConsentWarningAcknowledged: true,
      patternChannel: 'VoiceMessage',
    },
    {
      key: 'a-car-note',
      kind: 'Text',
      category: 'SafetyOrPhysical',
      stage: 'RawInbox',
      daysAgo: 2,
      hour: 7,
      minute: 30,
      original: {
        language: 'de',
        textContent: 'Das gleiche Auto stand heute um 07:10 wieder gegenüber meinem Haus (fiktiv).',
      },
      summary: {
        en: 'Quick note: the same car parked opposite my building again this morning (fictional).',
        de: 'Kurznotiz: Das gleiche Auto stand heute Morgen wieder gegenüber meinem Haus (fiktiv).',
      },
    },
    {
      key: 'a-call-log',
      kind: 'File',
      category: 'MessageOrContact',
      stage: 'RawInbox',
      daysAgo: 1,
      hour: 1,
      minute: 20,
      original: {
        fileName: 'screenshot_demo_calls.png',
        mimeType: 'image/png',
        language: 'de',
        textContent: 'Screenshot Anrufliste: 9 verpasste Anrufe zwischen 22:30 und 01:05 (fiktiv).',
      },
      summary: {
        en: 'Screenshot of the call list: 9 missed calls late at night (fictional).',
        de: 'Screenshot der Anrufliste: 9 verpasste Anrufe spät in der Nacht (fiktiv).',
      },
    },
  ],
  pattern: {
    weekly: [
      { channel: 'Message', counts: [2, 3, 4, 6, 8, 10, 13, 16] },
      { channel: 'Call', counts: [1, 1, 2, 2, 3, 4, 5, 7] },
    ],
    hours: [23, 0, 22, 1, 23, 12, 0, 19, 22, 2, 9, 23, 0, 17, 1, 23],
  },
};

// ---------------------------------------------------------------------------
// Persona B: post-separation co-parenting & maintenance, Zurich.
// ---------------------------------------------------------------------------

const HEARING_IN_DAYS = 2;

const PERSONA_B: PersonaFixture = {
  id: 'B',
  hasChildren: true,
  authorityCases: [
    { id: 'case-b-1', agency: 'CivilCourt', fictionalCaseRef: 'DEMO-ZH-2026-001', activeOrderSummaries: [] },
    { id: 'case-b-2', agency: 'Kesb', fictionalCaseRef: 'DEMO-ZH-2026-003', activeOrderSummaries: [] },
  ],
  contacts: [
    { role: 'Lawyer', name: 'Demo-Anwalt R. Beispiel (fictional)', phone: '+41 00 000 00 11' },
    { role: 'Counsellor', name: 'Demo-Familienberatung Sihl (fictional)', phone: '+41 00 000 00 12' },
  ],
  reminders: [
    { code: 'hearingPrep', constantIds: [], inDays: HEARING_IN_DAYS, caseRef: 'DEMO-ZH-2026-001' },
    { code: 'counsellingAppointment', constantIds: [], inDays: 6 },
  ],
  maintenance: {
    id: 'maint-b-1',
    monthsAgo: 1,
    amountDueChf: 1200,
    amountReceivedChf: 700,
    documentChecklist: [
      { id: 'doc-1', label: 'Court decision or agreement (fictional)', done: true },
      { id: 'doc-2', label: 'Bank statements for the month (fictional)', done: true },
      { id: 'doc-3', label: 'Proof of residence (fictional)', done: false },
    ],
  },
  evidence: [
    {
      key: 'b-old-handover-photo',
      kind: 'Photo',
      category: 'ChildOrHandover',
      stage: 'CuratedTimeline',
      daysAgo: 40,
      hour: 17,
      minute: 5,
      original: {
        fileName: 'photo_demo_handover_place.jpg',
        mimeType: 'image/jpeg',
        language: 'de',
        textContent: 'Foto des vereinbarten Übergabeorts am Bahnhof, 17:05, niemand erschienen (fiktiv).',
      },
      summary: {
        en: 'Photo of the agreed handover place at the station; nobody came (fictional).',
        de: 'Foto des vereinbarten Übergabeorts am Bahnhof; niemand ist erschienen (fiktiv).',
      },
      patternChannel: 'HandoverChange',
    },
    {
      key: 'b-maintenance-statement',
      kind: 'Photo',
      category: 'MoneyOrMaintenance',
      stage: 'CuratedTimeline',
      daysAgo: 25,
      hour: 10,
      original: {
        fileName: 'photo_demo_statement.jpg',
        mimeType: 'image/jpeg',
        language: 'de',
        textContent: 'Kontoauszug: Unterhaltszahlung CHF 700 statt CHF 1200 eingegangen (fiktiv).',
      },
      summary: {
        en: 'Bank statement: maintenance of CHF 700 received instead of CHF 1200 (fictional).',
        de: 'Kontoauszug: Unterhalt von CHF 700 statt CHF 1200 eingegangen (fiktiv).',
      },
    },
    {
      key: 'b-court-letter',
      kind: 'Photo',
      category: 'AuthorityOrOrder',
      stage: 'CuratedTimeline',
      daysAgo: 15,
      hour: 11,
      minute: 30,
      original: {
        fileName: 'photo_demo_court_letter.jpg',
        mimeType: 'image/jpeg',
        language: 'de',
        textContent: 'Vorladung zur Verhandlung, Bezirksgericht, Verfahren DEMO-ZH-2026-001 (fiktiv).',
      },
      summary: {
        en: 'Summons to a hearing, district court, case DEMO-ZH-2026-001 (fictional).',
        de: 'Vorladung zur Verhandlung, Bezirksgericht, Verfahren DEMO-ZH-2026-001 (fiktiv).',
      },
    },
    {
      key: 'b-everyday-care',
      kind: 'File',
      category: 'ChildOrHandover',
      stage: 'CuratedTimeline',
      daysAgo: 12,
      hour: 18,
      minute: 20,
      original: {
        fileName: 'screenshot_demo_dentist.png',
        mimeType: 'image/png',
        language: 'de',
        textContent:
          'Du kannst nicht allein entscheiden, ob Mia zur Zahnkontrolle geht. Ich bin nicht einverstanden. (fiktiv)',
      },
      summary: {
        en: 'Message disputing a routine dentist check-up during my care time (fictional).',
        de: 'Nachricht, die eine Zahnkontrolle während meiner Betreuungszeit bestreitet (fiktiv).',
      },
      patternChannel: 'Message',
      notes: [
        {
          daysAgo: 12,
          hour: 19,
          kind: 'ObjectiveFacts',
          text: 'Check-up was booked during my care week. I replied calmly with the appointment time.',
        },
      ],
    },
    {
      key: 'b-foreign-text-curated',
      kind: 'File',
      category: 'ChildOrHandover',
      stage: 'CuratedTimeline',
      daysAgo: 9,
      hour: 20,
      minute: 35,
      original: {
        fileName: 'screenshot_demo_chat_pt_earlier.png',
        mimeType: 'image/png',
        language: 'pt',
        textContent: 'A Mia fica comigo este fim de semana. Não respondo a mais mensagens sobre isto. (fictício)',
      },
      summary: {
        en: 'Portuguese message changing the weekend care arrangement (fictional).',
        de: 'Nachricht auf Portugiesisch, die die Betreuung am Wochenende ändert (fiktiv).',
      },
      draftTranslations: [
        {
          targetLanguage: 'en',
          isUncertifiedDraft: true,
          text: 'Mia stays with me this weekend. I will not answer any more messages about this. (fictional)',
        },
        {
          targetLanguage: 'de',
          isUncertifiedDraft: true,
          text: 'Mia bleibt dieses Wochenende bei mir. Ich beantworte keine weiteren Nachrichten dazu. (fiktiv)',
        },
      ],
      patternChannel: 'HandoverChange',
      notes: [
        {
          daysAgo: 9,
          hour: 21,
          kind: 'DailyLifeImpact',
          text: 'Mia asked twice where she would sleep on Saturday; I explained calmly that plans may change.',
        },
      ],
    },
    {
      key: 'b-foreign-chat',
      kind: 'File',
      category: 'ChildOrHandover',
      stage: 'RawInbox',
      daysAgo: 5,
      hour: 21,
      minute: 10,
      original: {
        fileName: 'screenshot_demo_chat_pt.png',
        mimeType: 'image/png',
        language: 'pt',
        textContent:
          'Não vou levar a Mia no sábado. Já te disse que isso não depende de ti. Resolve com o teu advogado. (fictício)',
      },
      summary: {
        en: 'Chat in Portuguese about Saturday’s handover (fictional).',
        de: 'Chat auf Portugiesisch zur Übergabe am Samstag (fiktiv).',
      },
      draftTranslations: [
        {
          targetLanguage: 'en',
          isUncertifiedDraft: true,
          text: 'I won’t bring Mia on Saturday. I already told you this doesn’t depend on you. Sort it out with your lawyer. (fictional)',
        },
        {
          targetLanguage: 'de',
          isUncertifiedDraft: true,
          text: 'Ich bringe Mia am Samstag nicht. Ich habe dir schon gesagt, dass das nicht von dir abhängt. Kläre das mit deinem Anwalt. (fiktiv)',
        },
      ],
      patternChannel: 'Message',
    },
    {
      key: 'b-handover-breach',
      kind: 'Text',
      category: 'ChildOrHandover',
      stage: 'RawInbox',
      daysAgo: 1,
      hour: 19,
      minute: 45,
      original: {
        language: 'de',
        textContent: 'Übergabe war für 17:00 vereinbart. Mia wurde um 19:40 gebracht, ohne Nachricht vorher. (fiktiv)',
      },
      summary: {
        en: 'Quick note: handover agreed for 17:00, child brought at 19:40 without notice, two days before the hearing (fictional).',
        de: 'Kurznotiz: Übergabe für 17:00 vereinbart, Kind um 19:40 ohne Nachricht gebracht, zwei Tage vor der Verhandlung (fiktiv).',
      },
      patternChannel: 'HandoverChange',
    },
  ],
  pattern: {
    weekly: [
      { channel: 'Message', counts: [5, 4, 6, 5, 7, 6, 5, 6] },
      { channel: 'Call', counts: [1, 0, 1, 1, 0, 1, 1, 0] },
      { channel: 'HandoverChange', counts: [0, 1, 0, 1, 1, 0, 1, 1] },
    ],
    hours: [8, 12, 18, 19, 21, 7, 17, 20, 13, 18],
  },
};

export const DEMO_PERSONAS: Readonly<Record<PersonaId, PersonaFixture>> = { A: PERSONA_A, B: PERSONA_B };

export function getPersona(id: PersonaId): PersonaFixture {
  return DEMO_PERSONAS[id];
}

// ---------------------------------------------------------------------------
// Materialisation
// ---------------------------------------------------------------------------

/** Background contact log for Pattern View. Deterministic placement within each week. */
function buildPatternEvents(persona: PersonaFixture, now: Date): PatternEvent[] {
  const events: PatternEvent[] = [];
  const { hours } = persona.pattern;
  for (const series of persona.pattern.weekly) {
    const weeks = series.counts.length;
    series.counts.forEach((count, oldestFirstIndex) => {
      const weeksAgo = weeks - 1 - oldestFirstIndex;
      for (let i = 0; i < count; i += 1) {
        // Day 1..6 inside the week, so an event never lands in the future
        // or spills into a neighbouring week.
        const day = 1 + ((i * 3 + weeksAgo + series.channel.length) % 6);
        const hour = hours[(i * 5 + weeksAgo * 3 + series.channel.length) % hours.length] ?? 12;
        const minute = (i * 17 + weeksAgo * 7) % 60;
        events.push({
          id: `pe-${persona.id}-${series.channel}-${weeksAgo}-${i}`,
          occurredAt: atDaysAgo(now, weeksAgo * 7 + day, hour, minute).toISOString(),
          channel: series.channel,
        });
      }
    });
  }
  return events.sort((a, b) => a.occurredAt.localeCompare(b.occurredAt));
}

function buildEvidence(persona: PersonaFixture, now: Date): EvidenceItem[] {
  return persona.evidence.map((spec) => {
    const captured = atDaysAgo(now, spec.daysAgo, spec.hour, spec.minute ?? 0);
    const capturedAt = captured.toISOString();
    const uploadedAt = new Date(captured.getTime() + 4 * 60 * 1000).toISOString();
    return {
      id: `ev-${spec.key}`,
      kind: spec.kind,
      category: spec.category,
      stage: spec.stage,
      capturedAt,
      uploadedAt,
      original: spec.original,
      summary: spec.summary,
      contextNotes: (spec.notes ?? []).map((n, i) => ({
        id: `note-${spec.key}-${i}`,
        createdAt: atDaysAgo(now, n.daysAgo, n.hour).toISOString(),
        text: n.text,
        kind: n.kind,
      })),
      draftTranslations: spec.draftTranslations,
      simulatedSeal: createSimulatedSeal(
        `${spec.key}|${spec.original.fileName ?? ''}|${spec.original.textContent ?? ''}`,
        uploadedAt,
      ),
      voiceConsentWarningAcknowledged: spec.voiceConsentWarningAcknowledged,
      patternChannel: spec.patternChannel,
    };
  });
}

export interface PersonaVaultSeed {
  readonly items: EvidenceItem[];
  readonly patternEvents: PatternEvent[];
}

export function buildPersonaVault(id: PersonaId, now: Date): PersonaVaultSeed {
  const persona = getPersona(id);
  return { items: buildEvidence(persona, now), patternEvents: buildPatternEvents(persona, now) };
}

/** Local calendar date `inDays` from now, for fictional appointments. */
export function appointmentDate(now: Date, inDays: number): IsoDate {
  const d = atDaysAgo(now, -inDays, 12);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}

/** Maintenance stub for persona B (full tracker arrives in Pass 4). */
export function maintenanceStub(id: PersonaId, now: Date): MaintenanceEntry | null {
  const m = getPersona(id).maintenance;
  if (!m) return null;
  const d = new Date(now.getFullYear(), now.getMonth() - m.monthsAgo, 1);
  return {
    id: m.id,
    amountDueChf: m.amountDueChf,
    amountReceivedChf: m.amountReceivedChf,
    documentChecklist: m.documentChecklist,
    period: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`,
  };
}
