import { useMemo, useState } from 'react';
import { AudienceSelector, PANEL_ID, tabId } from '../../components/export/AudienceSelector';
import { CallPrepCard } from '../../components/export/CallPrepCard';
import {
  AuthorityTable,
  Chronology,
  ComplianceLog,
  ContactSummarySection,
  ExhibitIndex,
  HashManifest,
  MaintenanceSection,
} from '../../components/export/DossierSections';
import { MigrationsamtStub } from '../../components/export/MigrationsamtStub';
import { PrintSheet } from '../../components/export/PrintSheet';
import { Button, ScreenHeading, SimulatedBadge } from '../../components/ui';
import { useT } from '../../i18n';
import type { SafetyStatusCode } from '../../i18n/en';
import { now as clockNow } from '../../lib/clock';
import { buildDossier, type Dossier } from '../../lib/dossier';
import { useSession } from '../../state/session';
import type { ExportAudience } from '../../types/schema';

function DossierBody({
  dossier,
  ticked,
  onToggle,
}: {
  dossier: Dossier;
  ticked: ReadonlySet<SafetyStatusCode>;
  onToggle: (c: SafetyStatusCode) => void;
}) {
  const { t } = useT();
  const s = t.export.sections;
  switch (dossier.audience) {
    case 'PoliceProsecutor':
      return (
        <>
          {dossier.contactSummary && <ContactSummarySection summary={dossier.contactSummary} />}
          <Chronology exhibits={dossier.exhibits} title={s.chronology} />
          <HashManifest exhibits={dossier.exhibits} />
          <p className="rounded border border-black p-3 text-sm" data-testid="complaint-reminder">
            {t.export.complaintReminder}
          </p>
        </>
      );
    case 'Kesb':
      return (
        <>
          <Chronology exhibits={dossier.exhibits} title={s.kesbChronology} />
          <AuthorityTable cases={dossier.authorityCases} />
        </>
      );
    case 'CivilCourt':
      return (
        <>
          <ExhibitIndex exhibits={dossier.exhibits} />
          {dossier.contactSummary && <ContactSummarySection summary={dossier.contactSummary} />}
          <ComplianceLog entries={dossier.complianceLog} />
          <MaintenanceSection entry={dossier.maintenance} />
          <Chronology exhibits={dossier.exhibits} title={s.chronology} />
        </>
      );
    case 'CallPrepCard':
      return <CallPrepCard dossier={dossier} ticked={ticked} onToggle={onToggle} />;
    case 'MigrationsamtStub':
      return null;
  }
}

/**
 * Role-specific export. Builds an HTML print preview from the Curated Timeline
 * only; printing uses the browser's own dialog (window.print). All state is
 * local to this screen: no history entries, no storage, no network.
 */
export function Export() {
  const { t } = useT();
  const { state, dispatch } = useSession();
  const audience = state.exportAudience;
  const setAudience = (a: ExportAudience) => dispatch({ type: 'setExportAudience', audience: a });
  const [ticked, setTicked] = useState<ReadonlySet<SafetyStatusCode>>(new Set());
  const at = useMemo(() => clockNow(), []);
  const { vault } = state;
  const dossier = useMemo(() => buildDossier(vault, vault.personaId, audience, at), [vault, audience, at]);
  const audienceLabel = t.labels.exportAudience[audience];

  const toggle = (code: SafetyStatusCode) =>
    setTicked((prev) => {
      const next = new Set(prev);
      if (next.has(code)) next.delete(code);
      else next.add(code);
      return next;
    });

  return (
    <div className="space-y-6" data-testid="export-screen">
      <div data-print-hide>
        <SimulatedBadge />
        <div className="mt-2">
          <ScreenHeading>{t.export.title}</ScreenHeading>
        </div>
        <p className="mt-2 text-oasis-slate">{t.export.intro}</p>
      </div>

      <AudienceSelector value={audience} onChange={setAudience} />

      <div id={PANEL_ID} role="tabpanel" aria-labelledby={tabId(audience)} className="space-y-4">
        {dossier.printable ? (
          <>
            <div className="flex flex-wrap items-center gap-3" data-print-hide>
              <Button variant="primary" onClick={() => window.print()}>
                {t.export.print}
              </Button>
              <p className="text-sm text-oasis-slate">{t.export.printNote}</p>
            </div>
            <PrintSheet dossier={dossier} audienceLabel={audienceLabel} now={at}>
              <DossierBody dossier={dossier} ticked={ticked} onToggle={toggle} />
            </PrintSheet>
          </>
        ) : (
          <MigrationsamtStub />
        )}
      </div>
    </div>
  );
}
