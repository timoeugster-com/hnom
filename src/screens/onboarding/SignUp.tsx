import { DeleteEverything } from '../../components/DeleteEverything';
import { Button, Card, ScreenHeading, SimulatedBadge } from '../../components/ui';
import { useT } from '../../i18n';
import { useSession } from '../../state/session';

/**
 * Simulated pseudonymous sign-up. Deliberately has NO text inputs:
 * no real name, no email address, no phone number can be entered.
 */
export function SignUp() {
  const { t } = useT();
  const { state, dispatch } = useSession();
  const pseudonym = state.profile?.pseudonym ?? '';

  return (
    <div className="space-y-6">
      <div>
        <SimulatedBadge />
        <div className="mt-2">
          <ScreenHeading>{t.signUp.title}</ScreenHeading>
        </div>
        <p className="mt-2 text-oasis-slate">{t.signUp.body}</p>
      </div>

      <Card>
        <p className="text-sm text-oasis-slate">{t.signUp.pseudonymLabel}</p>
        <p data-testid="pseudonym" aria-live="polite" className="mt-1 text-2xl font-semibold">
          {pseudonym}
        </p>
        <Button className="mt-4" onClick={() => dispatch({ type: 'regeneratePseudonym' })}>
          {t.signUp.regenerate}
        </Button>
      </Card>

      <p className="rounded-md bg-oasis-sage-100 p-3 text-oasis-sage-900">{t.signUp.noPersonalData}</p>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <Button variant="primary" onClick={() => dispatch({ type: 'navigate', screen: 'recoveryCode' })}>
          {t.common.continue}
        </Button>
        <DeleteEverything compact />
      </div>
    </div>
  );
}
