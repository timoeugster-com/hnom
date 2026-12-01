import { Card, LegalRef, SimulatedBadge } from '../../components/ui';
import { buildAuthorityCases, buildDeadlineWatches } from '../../data/demoPersonas';
import { getLegalConstant } from '../../data/legalConstants';
import { useT } from '../../i18n';
import { findOrderOverlaps, type OrderRef } from '../../lib/caseHub';
import { now } from '../../lib/clock';
import { formatDate } from '../../lib/format';
import { constantShort } from '../../lib/legal';
import { useSession } from '../../state/session';

/** Stub 1: authorities, fictional case references, logged orders, neutral overlap notice, in-app date watches. */
export function AgencyPanel() {
  const { t, lang } = useT();
  const { state } = useSession();
  const at = now();
  const personaId = state.vault.personaId;
  const cases = buildAuthorityCases(personaId, at);
  const overlaps = findOrderOverlaps(cases);
  const watches = buildDeadlineWatches(personaId, at);
  const copy = t.caseHub.agencies;
  const overlapConstant = getLegalConstant('ORDER_OVERLAP_NEUTRAL_NOTICE');
  const inAppConstant = getLegalConstant('IN_APP_REMINDERS_ONLY');

  const describe = (r: OrderRef) => `${t.labels.agencyType[r.caseRef.agency]} (${t.labels.orderKind[r.order.kind]})`;

  return (
    <div className="space-y-8">
      <section aria-labelledby="case-hub-agencies" className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <h2 id="case-hub-agencies" className="text-lg font-semibold">
            {copy.heading}
          </h2>
          <SimulatedBadge />
        </div>
        <p className="text-sm text-oasis-slate">{copy.intro}</p>

        {overlaps.map((o) => (
          <div
            key={o.id}
            role="note"
            data-testid="order-overlap-notice"
            className="rounded-lg border border-oasis-sage-300 bg-oasis-sage-100 p-4 text-oasis-sage-900"
          >
            <h3 className="font-semibold">{copy.overlapHeading}</h3>
            <p className="mt-1" data-testid="order-overlap-text">
              {constantShort(overlapConstant, lang)}
            </p>
            <p className="mt-1 text-sm">{copy.overlapBetween(describe(o.first), describe(o.second))}</p>
            <div className="mt-2">
              <LegalRef constant={overlapConstant} />
            </div>
          </div>
        ))}

        <ul className="grid gap-3 sm:grid-cols-2">
          {cases.map((c) => (
            <li key={c.id} data-testid="agency-card">
              <Card className="h-full">
                <h3 className="font-semibold">{t.labels.agencyType[c.agency]}</h3>
                <dl className="mt-2 space-y-1 text-sm">
                  <div>
                    <dt className="inline text-oasis-slate">{copy.caseRef}: </dt>
                    <dd className="inline font-mono">{c.fictionalCaseRef}</dd>
                  </div>
                  <div>
                    <dt className="inline text-oasis-slate">{copy.contactRole}: </dt>
                    <dd className="inline">{t.labels.authorityContactRole[c.contactRole]}</dd>
                  </div>
                </dl>
                <h4 className="mt-3 text-sm font-semibold">{copy.ordersHeading}</h4>
                {c.activeOrders.length === 0 ? (
                  <p className="mt-1 text-sm text-oasis-slate">{copy.noOrders}</p>
                ) : (
                  <ul className="mt-1 space-y-2 text-sm">
                    {c.activeOrders.map((o) => (
                      <li key={o.id} data-testid="order-summary">
                        <span className="block">{t.labels.orderKind[o.kind]}</span>
                        <span className="block text-oasis-slate">
                          {copy.period(formatDate(o.startDate, lang), o.endDate ? formatDate(o.endDate, lang) : null)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="case-hub-watches" data-testid="deadline-watches" className="space-y-3">
        <h2 id="case-hub-watches" className="text-lg font-semibold">
          {copy.watchesHeading}
        </h2>
        <div className="text-sm text-oasis-slate" data-testid="in-app-only">
          <p>{constantShort(inAppConstant, lang)}</p>
          <div className="mt-1">
            <LegalRef constant={inAppConstant} />
          </div>
        </div>
        <ul className="space-y-3">
          {watches.map((w) => (
            <li key={w.id} data-testid={`watch-${w.code}`}>
              <Card>
                <h3 className="font-semibold">{copy.watches[w.code].title}</h3>
                <p className="mt-1">
                  {copy.watches[w.code].body({ date: w.date ? formatDate(w.date, lang) : '', caseRef: w.caseRef ?? '' })}
                </p>
                {w.constantIds.length > 0 && (
                  <ul className="mt-3 space-y-1">
                    {w.constantIds.map((id) => (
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
    </div>
  );
}
