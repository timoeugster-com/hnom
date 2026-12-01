import type { ReactNode } from 'react';
import { getLegalConstant } from '../../data/legalConstants';
import { useT } from '../../i18n';
import { PRINT_BANNER_CONSTANT, UPLOAD_SCOPE_CONSTANT, type Dossier } from '../../lib/dossier';
import { formatDate } from '../../lib/format';
import { constantShort } from '../../lib/legal';
import { DisclaimerList, ReferenceList } from './LegalLists';

function RunningBanner({ position }: { position: 'top' | 'bottom' }) {
  const { lang } = useT();
  const text = constantShort(getLegalConstant(PRINT_BANNER_CONSTANT), lang);
  return (
    <div
      data-testid={position === 'top' ? 'print-header' : 'print-footer'}
      data-legal-ref={PRINT_BANNER_CONSTANT}
      className={`print-running print-running-${position} border-black py-1.5 text-center text-xs font-bold uppercase tracking-wider text-black ${
        position === 'top' ? 'border-b-2' : 'border-t-2'
      }`}
    >
      {text}
    </div>
  );
}

/**
 * High-contrast printable dossier sheet. The "not for court filing" banner is
 * repeated at the top and bottom (fixed on every printed page via print CSS).
 */
export function PrintSheet({
  dossier,
  audienceLabel,
  now,
  children,
}: {
  dossier: Dossier;
  audienceLabel: string;
  now: Date;
  children: ReactNode;
}) {
  const { t, lang } = useT();
  const { profile } = dossier;
  // The upload-time scope disclaimer is mandatory on every dossier.
  const disclaimers = profile.disclaimerConstantIds.includes(UPLOAD_SCOPE_CONSTANT)
    ? profile.disclaimerConstantIds
    : [UPLOAD_SCOPE_CONSTANT, ...profile.disclaimerConstantIds];

  return (
    <article
      aria-label={t.export.previewLabel(audienceLabel)}
      data-testid="print-preview"
      data-audience={dossier.audience}
      className="print-sheet rounded-md border border-black bg-white px-5 py-4 text-black shadow-sm sm:px-8"
    >
      <RunningBanner position="top" />
      <div className="print-sheet-body space-y-6 py-4">
        <header className="space-y-1">
          <h2 className="text-xl font-bold">{t.export.sheetTitle(audienceLabel)}</h2>
          <p className="text-sm">{t.export.preparedOn(formatDate(now, lang))}</p>
        </header>

        <section aria-labelledby="sheet-disclaimers" className="rounded border border-black p-3">
          <h3 id="sheet-disclaimers" className="mb-2 text-sm font-bold uppercase tracking-wide">
            {t.export.disclaimersHeading}
          </h3>
          <DisclaimerList ids={disclaimers} />
          {profile.categories !== null && <p className="mt-2 text-sm">{t.export.curatedOnlyNote}</p>}
        </section>

        {children}

        {profile.referenceConstantIds.length > 0 && (
          <section aria-labelledby="sheet-references" className="exhibit">
            <h3 id="sheet-references" className="text-base font-bold">
              {t.export.referencesHeading}
            </h3>
            <p className="mb-2 text-sm">{t.export.referencesNote}</p>
            <ReferenceList ids={profile.referenceConstantIds} />
          </section>
        )}
      </div>
      <RunningBanner position="bottom" />
    </article>
  );
}
