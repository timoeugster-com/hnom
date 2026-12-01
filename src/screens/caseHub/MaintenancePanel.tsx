import { Card, SimulatedBadge, StubBadge } from '../../components/ui';
import { buildMaintenanceLedger } from '../../data/demoPersonas';
import { useT } from '../../i18n';
import { ledgerTotals, notYetReceived } from '../../lib/caseHub';
import { now } from '../../lib/clock';
import { formatChf, formatMonth } from '../../lib/format';
import { useSession } from '../../state/session';
import { LegalRuleCard } from './LegalRuleCard';

/** Stub 3: ordered vs received maintenance per month, plus advance-payment reference cards. No calculations of entitlement. */
export function MaintenancePanel() {
  const { t, lang } = useT();
  const { state } = useSession();
  const copy = t.caseHub.maintenance;
  const ledger = buildMaintenanceLedger(state.vault.personaId, now());
  const latest = ledger.at(-1);
  const totals = ledgerTotals(ledger);
  const chf = (n: number) => formatChf(n, lang);

  return (
    <section aria-labelledby="maintenance-heading" className="space-y-6">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h2 id="maintenance-heading" className="text-lg font-semibold">
            {copy.heading}
          </h2>
          <StubBadge />
          <SimulatedBadge />
        </div>
        <p className="mt-1 text-sm text-oasis-slate">{copy.intro}</p>
      </div>

      {!latest ? (
        <div data-testid="maintenance-empty">
          <Card className="bg-oasis-sage-100">
            <h3 className="font-semibold text-oasis-sage-900">{copy.emptyTitle}</h3>
            <p className="mt-1">{copy.emptyBody}</p>
          </Card>
        </div>
      ) : (
        <>
          <Card className="overflow-x-auto">
            <table className="w-full border-collapse text-sm" data-testid="maintenance-table">
              <caption className="pb-2 text-left font-semibold">{copy.tableCaption}</caption>
              <thead>
                <tr className="border-b border-oasis-line text-left">
                  <th scope="col" className="py-2 pr-3">
                    {copy.month}
                  </th>
                  <th scope="col" className="py-2 pr-3 text-right">
                    {copy.ordered}
                  </th>
                  <th scope="col" className="py-2 pr-3 text-right">
                    {copy.received}
                  </th>
                  <th scope="col" className="py-2 text-right">
                    {copy.notYetReceived}
                  </th>
                </tr>
              </thead>
              <tbody>
                {ledger.map((e) => (
                  <tr key={e.id} className="border-b border-oasis-line" data-testid="maintenance-row">
                    <th scope="row" className="py-2 pr-3 text-left font-normal">
                      {formatMonth(e.period, lang)}
                    </th>
                    <td className="py-2 pr-3 text-right">{chf(e.amountDueChf)}</td>
                    <td className="py-2 pr-3 text-right">{chf(e.amountReceivedChf)}</td>
                    <td className="py-2 text-right text-oasis-slate">{chf(notYetReceived(e))}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="font-semibold" data-testid="maintenance-total">
                  <th scope="row" className="py-2 pr-3 text-left">
                    {copy.total}
                  </th>
                  <td className="py-2 pr-3 text-right">{chf(totals.ordered)}</td>
                  <td className="py-2 pr-3 text-right">{chf(totals.received)}</td>
                  <td className="py-2 text-right text-oasis-slate">{chf(totals.notYetReceived)}</td>
                </tr>
              </tfoot>
            </table>
          </Card>

          <Card>
            <h3 className="font-semibold">{copy.checklistHeading(formatMonth(latest.period, lang))}</h3>
            <ul className="mt-2 space-y-1 text-sm" data-testid="maintenance-checklist">
              {latest.documentChecklist.map((d) => (
                <li key={d.id} className="flex flex-wrap gap-2">
                  <span aria-hidden="true">{d.done ? '✓' : '○'}</span>
                  <span>{t.labels.maintenanceDoc[d.code]}</span>
                  <span className="text-oasis-slate">({d.done ? copy.done : copy.notYetDone})</span>
                </li>
              ))}
            </ul>
          </Card>
        </>
      )}

      <LegalRuleCard
        testId="albv-card"
        heading={copy.albvHeading}
        intro={copy.albvIntro}
        constantIds={['ZH_ALBV_CAP', 'MAINTENANCE_COLLECTION_INKHV']}
      />
    </section>
  );
}
