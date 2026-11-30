/**
 * In-memory session state. No browser storage, no URL, no history entries.
 * "Delete everything" remounts <SessionProvider> with a new key (see App.tsx),
 * which discards this reducer and all component-local state at once.
 */
import { createContext, useContext, useMemo, useReducer, type Dispatch, type ReactNode } from 'react';
import { generatePseudonym, generateRecoveryPhrase } from '../lib/demoIdentity';

export const ONBOARDING_SCREENS = ['safeEntry', 'signUp', 'recoveryCode', 'whoCanSee'] as const;
export const APP_SCREENS = ['home', 'capture', 'timeline', 'export', 'caseHub', 'rights', 'settings'] as const;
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
}

export type SessionAction =
  | { type: 'navigate'; screen: Screen }
  | { type: 'createProfile' }
  | { type: 'regeneratePseudonym' }
  | { type: 'setRecoveryAcknowledged'; value: boolean }
  | { type: 'completeOnboarding' }
  | { type: 'setQuietMode'; value: boolean };

export const initialSessionState: SessionState = {
  screen: 'safeEntry',
  onboarded: false,
  profile: null,
  recoveryAcknowledged: false,
  quietMode: false,
  notificationsEnabled: false,
};

export function sessionReducer(state: SessionState, action: SessionAction): SessionState {
  switch (action.type) {
    case 'navigate':
      return { ...state, screen: action.screen };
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
  const [state, dispatch] = useReducer(sessionReducer, initialSessionState);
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
