/**
 * In-memory session state. No browser storage, no URL, no history entries.
 * "Delete everything" remounts <SessionProvider> with a new key (see App.tsx),
 * which discards this reducer and all component-local state at once.
 */
import { createContext, useContext, useMemo, useReducer, type Dispatch, type ReactNode } from 'react';
import { DEFAULT_PERSONA } from '../data/demoPersonas';
import { now } from '../lib/clock';
import { generatePseudonym, generateRecoveryPhrase } from '../lib/demoIdentity';
import type { ExportAudience } from '../types/schema';
import { createVaultState, vaultReducer, type VaultAction, type VaultState } from './vault';

export const ONBOARDING_SCREENS = ['safeEntry', 'signUp', 'recoveryCode', 'whoCanSee'] as const;
export const APP_SCREENS = ['home', 'capture', 'timeline', 'patterns', 'export', 'caseHub', 'rights', 'settings'] as const;
export type OnboardingScreen = (typeof ONBOARDING_SCREENS)[number];
export type AppScreen = (typeof APP_SCREENS)[number];
export type Screen = OnboardingScreen | AppScreen;

export interface DemoProfile {
  readonly pseudonym: string;
  readonly recoveryPhrase: readonly string[];
}

export interface SessionState {
  screen: Screen;
  /** True once onboarding finished; "Who can see this?" then shows Back instead of Continue. */
  onboarded: boolean;
  profile: DemoProfile | null;
  recoveryAcknowledged: boolean;
  quietMode: boolean;
  /** Literal false: browser notifications cannot be switched on in this prototype. */
  notificationsEnabled: false;
  /** Fictional demo evidence for the active persona. */
  vault: VaultState;
  /** Calm one-off confirmation after "Seal & Close"; cleared on the next navigation. */
  justSealedId: string | null;
  /** Selected export audience; kept across tab switches so other screens can open a specific export. */
  exportAudience: ExportAudience;
}

export type SessionAction =
  | { type: 'navigate'; screen: Screen }
  | { type: 'createProfile' }
  | { type: 'regeneratePseudonym' }
  | { type: 'setRecoveryAcknowledged'; value: boolean }
  | { type: 'completeOnboarding' }
  | { type: 'setQuietMode'; value: boolean }
  | { type: 'setExportAudience'; audience: ExportAudience }
  /** Zero-history jump (React state only) to Export with the 1-Page Call Prep Card selected. */
  | { type: 'openCallPrepCard' }
  | { type: 'vault'; action: VaultAction };

export function createInitialSessionState(at: Date = now()): SessionState {
  return {
    screen: 'safeEntry',
    onboarded: false,
    profile: null,
    recoveryAcknowledged: false,
    quietMode: false,
    notificationsEnabled: false,
    vault: createVaultState(DEFAULT_PERSONA, at),
    justSealedId: null,
    exportAudience: 'PoliceProsecutor',
  };
}

export function sessionReducer(state: SessionState, action: SessionAction): SessionState {
  switch (action.type) {
    case 'navigate':
      return { ...state, screen: action.screen, justSealedId: null };
    case 'createProfile':
      if (state.profile) return { ...state, screen: 'signUp' };
      return {
        ...state,
        screen: 'signUp',
        profile: { pseudonym: generatePseudonym(), recoveryPhrase: generateRecoveryPhrase() },
      };
    case 'regeneratePseudonym':
      if (!state.profile) return state;
      return { ...state, profile: { ...state.profile, pseudonym: generatePseudonym() } };
    case 'setRecoveryAcknowledged':
      return { ...state, recoveryAcknowledged: action.value };
    case 'completeOnboarding':
      return { ...state, onboarded: true, screen: 'home' };
    case 'setQuietMode':
      return { ...state, quietMode: action.value };
    case 'setExportAudience':
      return { ...state, exportAudience: action.audience };
    case 'openCallPrepCard':
      if (!state.onboarded) return state;
      return { ...state, screen: 'export', exportAudience: 'CallPrepCard', justSealedId: null };
    case 'vault': {
      const vault = vaultReducer(state.vault, action.action);
      if (vault === state.vault) return state;
      if (action.action.type === 'capture') {
        // "Dump & Close": sealing returns straight to Home with a calm confirmation.
        return { ...state, vault, screen: state.onboarded ? 'home' : state.screen, justSealedId: action.action.id };
      }
      return { ...state, vault };
    }
  }
}

interface SessionContextValue {
  state: SessionState;
  dispatch: Dispatch<SessionAction>;
  /** Wipes all in-memory session state and returns to Safe Entry. */
  deleteEverything: () => void;
  /** True on the first Safe Entry render after a wipe. */
  justWiped: boolean;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({
  children,
  onDeleteEverything,
  justWiped = false,
}: {
  children: ReactNode;
  onDeleteEverything: () => void;
  justWiped?: boolean;
}) {
  const [state, dispatch] = useReducer(sessionReducer, undefined, () => createInitialSessionState());
  const value = useMemo(
    () => ({ state, dispatch, deleteEverything: onDeleteEverything, justWiped }),
    [state, onDeleteEverything, justWiped],
  );
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionContextValue {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used inside <SessionProvider>');
  return ctx;
}

/** Convenience: the vault plus a dispatcher for vault actions. */
export function useVault(): { vault: VaultState; dispatchVault: (a: VaultAction) => void } {
  const { state, dispatch } = useSession();
  return useMemo(
    () => ({ vault: state.vault, dispatchVault: (a: VaultAction) => dispatch({ type: 'vault', action: a }) }),
    [state.vault, dispatch],
  );
}
