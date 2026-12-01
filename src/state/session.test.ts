import { createInitialSessionState, sessionReducer } from './session';
import { vaultActions } from './vault';

const initialSessionState = createInitialSessionState(new Date('2026-11-30T12:00:00'));

describe('sessionReducer', () => {
  it('starts at Safe Entry with no profile, Quiet Mode off, notifications off and persona A', () => {
    const { vault, ...rest } = initialSessionState;
    expect(rest).toEqual({
      screen: 'safeEntry',
      onboarded: false,
      profile: null,
      recoveryAcknowledged: false,
      quietMode: false,
      notificationsEnabled: false,
      justSealedId: null,
      exportAudience: 'PoliceProsecutor',
    });
    expect(vault.personaId).toBe('A');
  });

  it('creates a pseudonymous profile with an 8-word phrase and no personal fields', () => {
    const s = sessionReducer(initialSessionState, { type: 'createProfile' });
    expect(s.screen).toBe('signUp');
    expect(Object.keys(s.profile ?? {}).sort()).toEqual(['pseudonym', 'recoveryPhrase']);
    expect(s.profile?.pseudonym).toMatch(/^\w+ \w+ \d{2}$/);
    expect(s.profile?.recoveryPhrase).toHaveLength(8);
  });

  it('keeps the recovery phrase when regenerating the pseudonym', () => {
    const s1 = sessionReducer(initialSessionState, { type: 'createProfile' });
    const s2 = sessionReducer(s1, { type: 'regeneratePseudonym' });
    expect(s2.profile?.recoveryPhrase).toEqual(s1.profile?.recoveryPhrase);
  });

  it('openCallPrepCard jumps to Export with the Call Prep Card selected, only after onboarding', () => {
    expect(sessionReducer(initialSessionState, { type: 'openCallPrepCard' })).toBe(initialSessionState);
    const onboarded = { ...initialSessionState, onboarded: true, screen: 'rights' as const };
    const s = sessionReducer(onboarded, { type: 'openCallPrepCard' });
    expect(s).toEqual({ ...onboarded, screen: 'export', exportAudience: 'CallPrepCard' });
    const s2 = sessionReducer(s, { type: 'setExportAudience', audience: 'Kesb' });
    expect(s2.exportAudience).toBe('Kesb');
    expect(s2.screen).toBe('export');
  });

  it('navigates and toggles Quiet Mode without side effects on other fields', () => {
    const s1 = sessionReducer(initialSessionState, { type: 'navigate', screen: 'settings' });
    const s2 = sessionReducer(s1, { type: 'setQuietMode', value: true });
    expect(s2).toEqual({ ...initialSessionState, screen: 'settings', quietMode: true });
  });

  it('completing onboarding lands on Home', () => {
    const s = sessionReducer(initialSessionState, { type: 'completeOnboarding' });
    expect(s.onboarded).toBe(true);
    expect(s.screen).toBe('home');
  });

  it('Seal & Close returns to Home with a one-off confirmation that clears on navigation', () => {
    const onCapture = sessionReducer(sessionReducer(initialSessionState, { type: 'completeOnboarding' }), {
      type: 'navigate',
      screen: 'capture',
    });
    const action = vaultActions.capture('QuickText', 'MessageOrContact');
    if (action.type !== 'capture') throw new Error('expected a capture action');
    const sealed = sessionReducer(onCapture, { type: 'vault', action });
    expect(sealed.screen).toBe('home');
    expect(sealed.justSealedId).toBe(action.id);
    expect(sessionReducer(sealed, { type: 'navigate', screen: 'timeline' }).justSealedId).toBeNull();
  });
});
