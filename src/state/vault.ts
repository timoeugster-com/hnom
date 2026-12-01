/**
 * Evidence vault state: Raw Inbox → triage → Curated Timeline / Pattern only / Archived.
 *
 * The reducer is pure: ids and timestamps travel in the action (see the
 * action creators below), so React may re-run it safely.
 *
 * Integrity rules enforced here:
 * - `original`, `capturedAt`, `uploadedAt` and `simulatedSeal` are never replaced.
 * - Context notes are append-only.
 * - A voice memo cannot be captured unless the Art. 179ter StGB warning was acknowledged.
 */
import {
  DEFAULT_PERSONA,
  buildPersonaVault,
  getPersona,
  type CoParentingEntryType,
  type PersonaId,
} from '../data/demoPersonas';
import { CAPTURE_KIND, SIMULATED_SUMMARY, simulatedOriginal } from '../data/simulatedCapture';
import { now } from '../lib/clock';
import { createSimulatedSeal } from '../lib/simulatedSeal';
import type {
  CaptureCategory,
  CaptureInput,
  CoParentingEvent,
  ContextNote,
  DecisionScope,
  ContextNoteKind,
  EvidenceItem,
  EvidenceStage,
  IsoDateTime,
  PatternEvent,
  TriageDecision,
} from '../types/schema';

export interface VaultState {
  readonly personaId: PersonaId;
  readonly items: readonly EvidenceItem[];
  /** Background contact log for the persona (already-sorted history). */
  readonly patternEvents: readonly PatternEvent[];
  /** Co-parenting entries logged in this session (Case Hub demo form). In memory only. */
  readonly coParentingAdded: readonly CoParentingEvent[];
}

export interface NewCoParentingEntry {
  readonly decisionScope: DecisionScope;
  readonly entryType: CoParentingEntryType;
  readonly objectiveFacts: string;
  readonly myResponse?: string;
}

export type VaultAction =
  | { type: 'switchPersona'; personaId: PersonaId; at: IsoDateTime }
  | {
      type: 'capture';
      id: string;
      at: IsoDateTime;
      input: CaptureInput;
      category: CaptureCategory;
      text?: string;
      voiceWarningAcknowledged: boolean;
    }
  | {
      type: 'triage';
      itemId: string;
      decision: TriageDecision;
      at: IsoDateTime;
      notes?: readonly { kind: ContextNoteKind; text: string }[];
    }
  | { type: 'addContextNote'; itemId: string; id: string; at: IsoDateTime; kind: ContextNoteKind; text: string }
  | { type: 'logCoParentingEvent'; id: string; at: IsoDateTime; entry: NewCoParentingEntry };

export const STAGE_FOR_DECISION: Readonly<Record<TriageDecision, EvidenceStage>> = {
  IncludeInDossier: 'CuratedTimeline',
  PatternCountOnly: 'PatternOnly',
  Archive: 'Archived',
};

export function createVaultState(personaId: PersonaId = DEFAULT_PERSONA, at: Date = now()): VaultState {
  const seed = buildPersonaVault(personaId, at);
  return { personaId, items: seed.items, patternEvents: seed.patternEvents, coParentingAdded: [] };
}

function appendNote(item: EvidenceItem, note: ContextNote): EvidenceItem {
  return { ...item, contextNotes: [...item.contextNotes, note] };
}

export function vaultReducer(state: VaultState, action: VaultAction): VaultState {
  switch (action.type) {
    case 'switchPersona':
      return createVaultState(action.personaId, new Date(action.at));

    case 'capture': {
      if (action.input === 'VoiceMemo' && !action.voiceWarningAcknowledged) return state;
      const stamp = action.at.replace(/\D/g, '').slice(0, 14);
      const original = simulatedOriginal(action.input, stamp, action.text);
      const item: EvidenceItem = {
        id: action.id,
        kind: CAPTURE_KIND[action.input],
        category: action.category,
        stage: 'RawInbox',
        capturedAt: action.at,
        uploadedAt: action.at,
        original,
        summary: SIMULATED_SUMMARY[action.input],
        contextNotes: [],
        simulatedSeal: createSimulatedSeal(`${action.id}|${original.fileName ?? ''}|${original.textContent ?? ''}`, action.at),
        voiceConsentWarningAcknowledged: action.input === 'VoiceMemo' ? true : undefined,
      };
      return { ...state, items: [...state.items, item] };
    }

    case 'triage':
      return {
        ...state,
        items: state.items.map((item) => {
          if (item.id !== action.itemId) return item;
          const notes: ContextNote[] = (action.notes ?? [])
            .filter((n) => n.text.trim() !== '')
            .map((n, i) => ({ id: `${action.itemId}-triage-${action.at}-${i}`, createdAt: action.at, kind: n.kind, text: n.text.trim() }));
          return { ...item, stage: STAGE_FOR_DECISION[action.decision], contextNotes: [...item.contextNotes, ...notes] };
        }),
      };

    case 'addContextNote': {
      const text = action.text.trim();
      if (text === '') return state;
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.itemId
            ? appendNote(item, { id: action.id, createdAt: action.at, kind: action.kind, text })
            : item,
        ),
      };
    }

    case 'logCoParentingEvent': {
      const facts = action.entry.objectiveFacts.trim();
      if (facts === '' || !getPersona(state.personaId).hasChildren) return state;
      const response = action.entry.myResponse?.trim();
      const event: CoParentingEvent = {
        id: action.id,
        occurredAt: action.at,
        decisionScope: action.entry.decisionScope,
        entryType: action.entry.entryType,
        objectiveFacts: facts,
        myResponse: response ? response : undefined,
      };
      return { ...state, coParentingAdded: [...state.coParentingAdded, event] };
    }
  }
}

// ---------------------------------------------------------------------------
// Action creators (the only place that reads the clock or mints ids)
// ---------------------------------------------------------------------------

let counter = 0;
function nextId(prefix: string): string {
  counter += 1;
  return `${prefix}-${Date.now().toString(36)}-${counter}`;
}

export const vaultActions = {
  switchPersona: (personaId: PersonaId): VaultAction => ({ type: 'switchPersona', personaId, at: now().toISOString() }),
  capture: (
    input: CaptureInput,
    category: CaptureCategory,
    opts: { text?: string; voiceWarningAcknowledged?: boolean } = {},
  ): VaultAction => ({
    type: 'capture',
    id: nextId('cap'),
    at: now().toISOString(),
    input,
    category,
    text: opts.text,
    voiceWarningAcknowledged: opts.voiceWarningAcknowledged ?? false,
  }),
  triage: (
    itemId: string,
    decision: TriageDecision,
    notes?: readonly { kind: ContextNoteKind; text: string }[],
  ): VaultAction => ({ type: 'triage', itemId, decision, at: now().toISOString(), notes }),
  addContextNote: (itemId: string, kind: ContextNoteKind, text: string): VaultAction => ({
    type: 'addContextNote',
    itemId,
    id: nextId('note'),
    at: now().toISOString(),
    kind,
    text,
  }),
  logCoParentingEvent: (entry: NewCoParentingEntry): VaultAction => ({
    type: 'logCoParentingEvent',
    id: nextId('cp'),
    at: now().toISOString(),
    entry,
  }),
};

// ---------------------------------------------------------------------------
// Selectors
// ---------------------------------------------------------------------------

export function itemsInStage(state: VaultState, stage: EvidenceStage): EvidenceItem[] {
  return state.items
    .filter((i) => i.stage === stage)
    .sort((a, b) => b.capturedAt.localeCompare(a.capturedAt));
}

/** Objective contact events for Pattern View: background log plus items the user chose to count. */
export function countedPatternEvents(state: VaultState): PatternEvent[] {
  const fromItems = state.items
    .filter((i) => i.patternChannel && (i.stage === 'CuratedTimeline' || i.stage === 'PatternOnly'))
    .map((i) => ({ id: `pi-${i.id}`, occurredAt: i.capturedAt, channel: i.patternChannel! }));
  return [...state.patternEvents, ...fromItems];
}
