import { initialSessionState, sessionReducer } from './session';

describe('sessionReducer', () => {
  it('starts at Safe Entry with no profile, Quiet Mode off and notifications off', () => {
    expect(initialSessionState).toEqual({
      screen: 'safeEntry',
      onboarded: false,
      profile: null,
      recoveryAcknowledged: false,
      quietMode: false,
      notificationsEnabled: false,
    });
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
});
