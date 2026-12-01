import { QuietModeSwitch } from '../components/QuietModeSwitch';
import { Button, Card, LegalRef, ScreenHeading, SimulatedBadge } from '../components/ui';
import { appointmentDate, getPersona, maintenanceStub } from '../data/demoPersonas';
import { getLegalConstant } from '../data/legalConstants';
import { useT } from '../i18n';
import { now } from '../lib/clock';
import { formatChf, formatDate, formatMonth } from '../lib/format';
import { useSession } from '../state/session';
import { itemsInStage } from '../state/vault';

/**
 * Oasis Home for the active demo persona. Quiet Mode swaps logged items for one
 * calm card; in-app reminders always stay visible. No counters, streaks or red.
 */
export function Home() {
  const { t, lang } = useT();
  const { state, dispatch } = useSession();
  const persona = getPersona(state.vault.personaId);
  const at = now();
  const inbox = itemsInStage(state.vault, 'RawInbox');
  const recent = [...state.vault.items].sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt)).slice(0, 3);
  const maintenance = maintenanceStub(persona.id, at);

  return (
    <div className="space-y-8">
      <div>
        <ScreenHeading>{t.home.greeting(state.profile?.pseudonym ?? '')}</ScreenHeading>
        <p className="mt-2 text-oasis-slate">{t.home.pause}</p>
      </div>

      {state.justSealedId && (
        <p role="status" className="rounded-md bg-oasis-sage-100 px-4 py-3 text-oasis-sage-900">
          {t.home.sealedStatus}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <Button variant="primary" onClick={() => dispatch({ type: 'navigate', screen: 'capture' })}>
          {t.home.quickCapture}
        </Button>
        <Button onClick={() => dispatch({ type: 'navigate', screen: 'timeline' })}>{t.home.openVault}</Button>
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
        <section aria-labelledby="home-activity" data-testid="activity-cards" className="space-y-3">
          <div className="flex items-center gap-3">
            <h2 id="home-activity" className="text-lg font-semibold">
              {t.home.activityHeading}
            </h2>
            <SimulatedBadge />
          </div>
          <p className="text-oasis-slate" data-testid="inbox-waiting">
            {t.home.inboxWaiting(inbox.length)}
          </p>
          <ul className="space-y-3">
            {recent.map((item) => (
              <li key={item.id}>
                <Card>
                  <p className="text-xs uppercase tracking-wide text-oasis-slate">
                    {t.labels.captureCategory[item.category]} · {t.labels.evidenceStage[item.stage]}
                  </p>
                  <p className="mt-1">{item.summary?.[lang]}</p>
                </Card>
              </li>
            ))}
          </ul>
          {maintenance && (
            <div data-testid="maintenance-stub">
            <Card>
              <h3 className="font-semibold">{t.home.maintenanceTitle}</h3>
              <p className="mt-1">
                {t.home.maintenanceBody(
                  formatMonth(maintenance.period, lang),
                  formatChf(maintenance.amountDueChf, lang),
                  formatChf(maintenance.amountReceivedChf, lang),
                )}
              </p>
              <p className="mt-1 text-sm text-oasis-slate">{t.home.maintenanceNote}</p>
            </Card>
            </div>
          )}
        </section>
      )}

      <section aria-labelledby="home-reminders" data-testid="reminders">
        <h2 id="home-reminders" className="text-lg font-semibold">
          {t.home.remindersHeading}
        </h2>
        <p className="text-sm text-oasis-slate">{t.home.remindersNote}</p>
        <ul className="mt-3 space-y-3">
          {persona.reminders.map((r) => (
            <li key={r.code}>
              <Card>
                <h3 className="font-semibold">{t.home.reminders[r.code].title}</h3>
                <p className="mt-1">
                  {t.home.reminders[r.code].body({
                    date: r.inDays !== undefined ? formatDate(appointmentDate(at, r.inDays), lang) : '',
                    caseRef: r.caseRef ?? '',
                  })}
                </p>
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

      <section aria-labelledby="home-cases" className="grid gap-3 sm:grid-cols-2">
        <Card>
          <h2 id="home-cases" className="font-semibold">
            {t.home.caseRefsHeading}
          </h2>
          <ul className="mt-2 space-y-1 text-sm">
            {persona.authorityCases.map((c) => (
              <li key={c.id}>
                {t.labels.agencyType[c.agency]}: <span className="font-mono">{c.fictionalCaseRef}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="font-semibold">{t.home.contactsHeading}</h2>
          <ul className="mt-2 space-y-1 text-sm">
            {persona.contacts.map((c) => (
              <li key={c.name}>
                <span className="text-oasis-slate">{t.home.contactRoles[c.role]}:</span> {c.name},{' '}
                <span className="font-mono">{c.phone}</span>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <Button variant="quiet" onClick={() => dispatch({ type: 'navigate', screen: 'whoCanSee' })}>
        {t.home.privacyLink}
      </Button>
    </div>
  );
}
