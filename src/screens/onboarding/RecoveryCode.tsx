import { useId } from 'react';
import { DeleteEverything } from '../../components/DeleteEverything';
import { Button, Card, ScreenHeading, SimulatedBadge } from '../../components/ui';
import { useT } from '../../i18n';
import { useSession } from '../../state/session';

/** Simulated one-time recovery phrase. No password-reset email exists. */
export function RecoveryCode() {
  const { t } = useT();
  const { state, dispatch } = useSession();
  const phrase = state.profile?.recoveryPhrase ?? [];
  const checkboxId = useId();

  return (
    <div className="space-y-6">
      <div>
        <SimulatedBadge />
        <div className="mt-2">
          <ScreenHeading>{t.recovery.title}</ScreenHeading>
        </div>
        <p className="mt-2 text-oasis-slate">{t.recovery.body}</p>
      </div>

      <Card>
        <ol aria-label={t.recovery.phraseLabel} data-testid="recovery-phrase" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {phrase.map((word, i) => (
            <li key={`${i}-${word}`} className="rounded-md bg-oasis-sand px-3 py-2 font-mono">
              <span className="mr-2 text-xs text-oasis-slate">{i + 1}</span>
              {word}
            </li>
          ))}
        </ol>
      </Card>

      <div className="space-y-2 rounded-md border border-oasis-slate p-4">
        <p className="font-semibold">{t.recovery.noResetEmail}</p>
        <p>{t.recovery.trustedPerson}</p>
      </div>

      <div className="flex min-h-11 items-center gap-3">
        <input
          id={checkboxId}
          type="checkbox"
          checked={state.recoveryAcknowledged}
          onChange={(e) => dispatch({ type: 'setRecoveryAcknowledged', value: e.target.checked })}
          className="h-6 w-6 accent-oasis-sage-700"
        />
        <label htmlFor={checkboxId}>{t.recovery.acknowledge}</label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-3">
          <Button onClick={() => dispatch({ type: 'navigate', screen: 'signUp' })}>{t.common.back}</Button>
          <Button
            variant="primary"
            disabled={!state.recoveryAcknowledged}
            onClick={() => dispatch({ type: 'navigate', screen: 'whoCanSee' })}
          >
            {t.common.continue}
          </Button>
        </div>
        <DeleteEverything compact />
      </div>
    </div>
  );
}
