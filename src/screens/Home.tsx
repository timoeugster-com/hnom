import { QuietModeSwitch } from '../components/QuietModeSwitch';
import { Button, Card, LegalRef, ScreenHeading, SimulatedBadge } from '../components/ui';
import { DEMO_ACTIVITY, DEMO_REMINDERS } from '../data/demoHome';
import { getLegalConstant } from '../data/legalConstants';
import { useT } from '../i18n';
import { useSession } from '../state/session';

/**
 * Oasis Home. Quiet Mode swaps logged items for one calm card;
 * in-app reminders always stay visible. No counters, streaks or red.
 */
export function Home() {
  const { t } = useT();
  const { state, dispatch } = useSession();

  return (
    <div className="space-y-8">
      <div>
        <ScreenHeading>{t.home.greeting(state.profile?.pseudonym ?? '')}</ScreenHeading>
        <p className="mt-2 text-oasis-slate">{t.home.pause}</p>
      </div>

      <Card>
        <QuietModeSwitch />
      </Card>

      {state.quietMode ? (
        <section aria-label={t.home.quietCard.title} data-testid="quiet-card">
          <Card className="bg-oasis-sage-100">
            <h2 className="text-lg font-semibold text-oasis-sage-900">{t.home.quietCard.title}</h2>
            <p className="mt-1">{t.home.quietCard.body}</p>
          </Card>
        </section>
      ) : (
        <section aria-labelledby="home-activity" data-testid="activity-cards">
          <div className="flex items-center gap-3">
            <h2 id="home-activity" className="text-lg font-semibold">
              {t.home.activityHeading}
            </h2>
            <SimulatedBadge />
          </div>
          <ul className="mt-3 space-y-3">
            {DEMO_ACTIVITY.map((a) => (
              <li key={a.code}>
                <Card>
                  <p className="text-xs uppercase tracking-wide text-oasis-slate">
                    {t.labels.captureCategory[a.category]}
                  </p>
                  <h3 className="mt-1 font-semibold">{t.home.activity[a.code].title}</h3>
                  <p className="mt-1 text-oasis-slate">{t.home.activity[a.code].body}</p>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="home-reminders" data-testid="reminders">
        <h2 id="home-reminders" className="text-lg font-semibold">
          {t.home.remindersHeading}
        </h2>
        <p className="text-sm text-oasis-slate">{t.home.remindersNote}</p>
        <ul className="mt-3 space-y-3">
          {DEMO_REMINDERS.map((r) => (
            <li key={r.code}>
              <Card>
                <h3 className="font-semibold">{t.home.reminders[r.code].title}</h3>
                <p className="mt-1">{t.home.reminders[r.code].body}</p>
                {r.constantIds.length > 0 && (
                  <ul className="mt-3 space-y-1">
                    {r.constantIds.map((id) => (
                      <li key={id}>
                        <LegalRef constant={getLegalConstant(id)} />
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <Button variant="quiet" onClick={() => dispatch({ type: 'navigate', screen: 'whoCanSee' })}>
        {t.home.privacyLink}
      </Button>
    </div>
  );
}
