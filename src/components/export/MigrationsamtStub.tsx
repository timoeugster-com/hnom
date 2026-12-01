import { useT } from '../../i18n';
import { EXPORT_PROFILES } from '../../lib/dossier';
import type { LegalConstantId } from '../../data/legalConstants';
import { Card } from '../ui';
import { DisclaimerList, ReferenceList } from './LegalLists';

const PROFILE = EXPORT_PROFILES.MigrationsamtStub;
const CONTACT_IDS: readonly LegalConstantId[] = ['ZH_FIZ', 'HELPLINE_OHG_142'];
const LAW_IDS = PROFILE.referenceConstantIds.filter((id) => !CONTACT_IDS.includes(id));

/**
 * Future-phase stub. Explains why residence-law documentation is scoped
 * separately and points to FIZ / Opferhilfe. No dossier, no print view.
 */
export function MigrationsamtStub() {
  const { t } = useT();
  const m = t.export.migration;
  return (
    <Card>
      <section aria-labelledby="migration-stub-title" data-testid="migrationsamt-stub" className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <h2 id="migration-stub-title" className="text-lg font-semibold">
            {m.title}
          </h2>
          <span className="rounded border border-dashed border-oasis-slate px-2 py-0.5 text-xs font-semibold text-oasis-slate">
            {t.export.futurePhase}
          </span>
        </div>
        <p>{m.body}</p>
        <ul className="list-disc space-y-1 pl-5">
          {m.whySeparate.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <DisclaimerList ids={PROFILE.disclaimerConstantIds} />
        <div>
          <h3 className="font-semibold">{m.indicatorsHeading}</h3>
          <div className="mt-2">
            <ReferenceList ids={LAW_IDS} />
          </div>
        </div>
        <div>
          <h3 className="font-semibold">{m.contactsHeading}</h3>
          <div className="mt-2">
            <ReferenceList ids={CONTACT_IDS} />
          </div>
        </div>
        <p className="text-sm text-oasis-slate">{m.notPrintable}</p>
      </section>
    </Card>
  );
}
