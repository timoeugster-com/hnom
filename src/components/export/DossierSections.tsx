import type { ReactNode } from 'react';
import { useT } from '../../i18n';
import type { ContactSummary, DossierExhibit } from '../../lib/dossier';
import { formatChf, formatDateTime, formatMonth } from '../../lib/format';
import { DAY_PARTS } from '../../lib/patterns';
import type { AuthorityCase, MaintenanceEntry } from '../../types/schema';
import { CONTACT_CHANNELS } from '../../types/schema';
import { SimulatedBadge } from '../ui';
import { ExhibitBlock } from './ExhibitBlock';

export function SheetSection({ id, title, children, badge = false }: { id: string; title: string; children: ReactNode; badge?: boolean }) {
  return (
    <section aria-labelledby={`sheet-${id}`} data-testid={`section-${id}`} className="space-y-2">
      <h3 id={`sheet-${id}`} className="flex flex-wrap items-center gap-2 border-b border-black pb-1 text-base font-bold">
        {title}
        {badge && <SimulatedBadge />}
      </h3>
      {children}
    </section>
  );
}

export function Chronology({ exhibits, title, showFingerprint = true }: { exhibits: readonly DossierExhibit[]; title: string; showFingerprint?: boolean }) {
  const { t } = useT();
  return (
    <SheetSection id="chronology" title={title}>
      {exhibits.length === 0 ? (
        <p data-testid="no-exhibits">{t.export.noExhibits}</p>
      ) : (
        <ol className="space-y-3">
          {exhibits.map((e) => (
            <ExhibitBlock key={e.item.id} exhibit={e} showFingerprint={showFingerprint} />
          ))}
        </ol>
      )}
    </SheetSection>
  );
}

export function ContactSummarySection({ summary }: { summary: ContactSummary }) {
  const { t } = useT();
  const c = t.export.contactSummary;
  return (
    <SheetSection id="contactSummary" title={t.export.sections.contactSummary} badge>
      <p className="text-sm">{c.intro(summary.weeks)}</p>
      <p data-testid="summary-total">{c.total(summary.total)}</p>
      <p>{c.firstLast(summary.firstWeek, summary.lastWeek)}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <table className="w-full border-collapse text-sm">
          <caption className="text-left font-semibold">{c.byChannel}</caption>
          <tbody>
            {CONTACT_CHANNELS.map((ch) => (
              <tr key={ch} className="border-b border-black/30">
                <th scope="row" className="py-0.5 text-left font-normal">
                  {t.patterns.channels[ch]}
                </th>
                <td className="py-0.5 text-right tabular-nums" data-channel={ch}>
                  {summary.byChannel[ch]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <table className="w-full border-collapse text-sm">
          <caption className="text-left font-semibold">{c.byDayPart}</caption>
          <tbody>
            {DAY_PARTS.map((p) => (
              <tr key={p} className="border-b border-black/30">
                <th scope="row" className="py-0.5 text-left font-normal">
                  {t.patterns.dayParts[p]}
                </th>
                <td className="py-0.5 text-right tabular-nums" data-part={p}>
                  {summary.byDayPart[p]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm">{c.patternOnlyNote}</p>
    </SheetSection>
  );
}

export function HashManifest({ exhibits }: { exhibits: readonly DossierExhibit[] }) {
  const { t, lang } = useT();
  const e = t.export.exhibit;
  if (exhibits.length === 0) return null;
  return (
    <SheetSection id="hashManifest" title={t.export.sections.hashManifest} badge>
      <table className="w-full border-collapse text-xs">
        <thead>
          <tr className="border-b border-black text-left">
            <th className="py-1 pr-2">{e.ref}</th>
            <th className="py-1 pr-2">{e.uploadedAt}</th>
            <th className="py-1">{e.sealFingerprint}</th>
          </tr>
        </thead>
        <tbody>
          {exhibits.map((x) => (
            <tr key={x.item.id} className="border-b border-black/30 align-top">
              <td className="py-1 pr-2">{x.ref}</td>
              <td className="py-1 pr-2">{formatDateTime(x.item.simulatedSeal.sealedAt, lang)}</td>
              <td className="break-all py-1 font-mono">{x.item.simulatedSeal.demoHash}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </SheetSection>
  );
}

export function ExhibitIndex({ exhibits }: { exhibits: readonly DossierExhibit[] }) {
  const { t, lang } = useT();
  const e = t.export.exhibit;
  return (
    <SheetSection id="exhibitIndex" title={t.export.sections.exhibitIndex}>
      {exhibits.length === 0 ? (
        <p>{t.export.noExhibits}</p>
      ) : (
        <table className="w-full border-collapse text-sm" data-testid="exhibit-index">
          <thead>
            <tr className="border-b border-black text-left">
              <th className="py-1 pr-2">{e.ref}</th>
              <th className="py-1 pr-2">{e.capturedAt}</th>
              <th className="py-1 pr-2">{e.kindCategory}</th>
              <th className="py-1">{e.fileName}</th>
            </tr>
          </thead>
          <tbody>
            {exhibits.map((x) => (
              <tr key={x.item.id} className="border-b border-black/30 align-top">
                <td className="py-1 pr-2 font-semibold">{x.ref}</td>
                <td className="py-1 pr-2">{formatDateTime(x.item.capturedAt, lang)}</td>
                <td className="py-1 pr-2">
                  {t.labels.evidenceKind[x.item.kind]} / {t.labels.captureCategory[x.item.category]}
                  {x.hasTranslation && <span className="block text-xs">{e.translationFlag}</span>}
                </td>
                <td className="break-all py-1 font-mono text-xs">{x.item.original.fileName ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </SheetSection>
  );
}

export function ComplianceLog({ entries }: { entries: readonly DossierExhibit[] }) {
  const { t, lang } = useT();
  return (
    <SheetSection id="complianceLog" title={t.export.sections.complianceLog}>
      {entries.length === 0 ? (
        <p>{t.export.complianceEmpty}</p>
      ) : (
        <ul className="space-y-1 text-sm">
          {entries.map((x) => (
            <li key={x.item.id}>
              <span className="font-semibold">{x.ref}</span> · {formatDateTime(x.item.capturedAt, lang)} ·{' '}
              {x.item.summary?.[lang] ?? t.labels.captureCategory[x.item.category]}
            </li>
          ))}
        </ul>
      )}
    </SheetSection>
  );
}

export function MaintenanceSection({ entry }: { entry: MaintenanceEntry | null }) {
  const { t, lang } = useT();
  return (
    <SheetSection id="maintenance" title={t.export.sections.maintenance}>
      {entry ? (
        <p>
          {t.home.maintenanceBody(
            formatMonth(entry.period, lang),
            formatChf(entry.amountDueChf, lang),
            formatChf(entry.amountReceivedChf, lang),
          )}
        </p>
      ) : (
        <p>{t.export.maintenanceNone}</p>
      )}
      <p className="text-sm">{t.export.maintenanceStubNote}</p>
    </SheetSection>
  );
}

export function AuthorityTable({ cases }: { cases: readonly AuthorityCase[] }) {
  const { t } = useT();
  return (
    <SheetSection id="authorityTable" title={t.export.sections.authorityTable}>
      {cases.length === 0 ? (
        <p>{t.export.noCases}</p>
      ) : (
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-black text-left">
              <th className="py-1 pr-2">{t.export.authorityAgency}</th>
              <th className="py-1">{t.export.authorityRef}</th>
            </tr>
          </thead>
          <tbody>
            {cases.map((c) => (
              <tr key={c.id} className="border-b border-black/30">
                <td className="py-1 pr-2">{t.labels.agencyType[c.agency]}</td>
                <td className="py-1 font-mono">{c.fictionalCaseRef}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </SheetSection>
  );
}
