import { Button, Card, LegalRef, ScreenHeading } from '../../components/ui';
import { getLegalConstant } from '../../data/legalConstants';
import { useT } from '../../i18n';
import { useSession } from '../../state/session';

/** Plain-language privacy promise. Last onboarding step; reachable later from Home and Settings. */
export function WhoCanSee() {
  const { t } = useT();
  const { state, dispatch } = useSession();

  return (
    <div className="space-y-6">
      <div>
        <ScreenHeading>{t.privacy.title}</ScreenHeading>
        <p className="mt-2 text-oasis-slate">{t.privacy.intro}</p>
      </div>

      <ul className="space-y-3">
        {t.privacy.items.map((item) => (
          <li key={item.title}>
            <Card>
              <h2 className="font-semibold">{item.title}</h2>
              <p className="mt-1">{item.body}</p>
            </Card>
          </li>
        ))}
      </ul>

      <div className="space-y-1">
        <p className="text-sm text-oasis-slate">{t.privacy.legalAnchorIntro}</p>
        <LegalRef constant={getLegalConstant('DATA_PROTECTION_NDSG')} />
      </div>

      {state.onboarded ? (
        <Button onClick={() => dispatch({ type: 'navigate', screen: 'home' })}>{t.common.back}</Button>
      ) : (
        <div className="flex gap-3">
          <Button onClick={() => dispatch({ type: 'navigate', screen: 'recoveryCode' })}>{t.common.back}</Button>
          <Button variant="primary" onClick={() => dispatch({ type: 'completeOnboarding' })}>
            {t.privacy.finish}
          </Button>
        </div>
      )}
    </div>
  );
}
