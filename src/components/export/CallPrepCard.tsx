import { useT } from '../../i18n';
import { SAFETY_STATUS_CODES, type Dictionary, type SafetyStatusCode } from '../../i18n/en';
import type { Dossier } from '../../lib/dossier';
import { formatDate } from '../../lib/format';
import type { LanguageCode } from '../../types/schema';
import { focusRing } from '../ui';
import { AuthorityTable, SheetSection } from './DossierSections';

function keyDateText(t: Dictionary, lang: LanguageCode, d: Dossier['keyDates'][number]): string {
  return t.home.reminders[d.code].body({ date: d.date ? formatDate(d.date, lang) : '', caseRef: d.caseRef ?? '' });
}

/**
 * 1-page intake / call prep card: case references, key dates, contacts,
 * user-chosen neutral situation statements and questions. No logs, media
 * or manifests. Ticks live in screen state only and are never rated.
 */
export function CallPrepCard({
  dossier,
  ticked,
  onToggle,
}: {
  dossier: Dossier;
  ticked: ReadonlySet<SafetyStatusCode>;
  onToggle: (code: SafetyStatusCode) => void;
}) {
  const { t, lang } = useT();
  const x = t.export;
  return (
    <>
      <AuthorityTable cases={dossier.authorityCases} />

      <SheetSection id="keyDates" title={x.sections.keyDates}>
        <ul className="space-y-1 text-sm">
          {dossier.keyDates.map((d) => (
            <li key={d.code}>
              <span className="font-semibold">{t.home.reminders[d.code].title}:</span> {keyDateText(t, lang, d)}
            </li>
          ))}
        </ul>
      </SheetSection>

      <SheetSection id="contacts" title={x.sections.contacts}>
        <ul className="space-y-1 text-sm">
          {dossier.contacts.map((c) => (
            <li key={c.name}>
              <span className="font-semibold">{t.home.contactRoles[c.role]}:</span> {c.name},{' '}
              <span className="font-mono">{c.phone}</span>
            </li>
          ))}
        </ul>
      </SheetSection>

      <SheetSection id="safetyStatus" title={x.sections.safetyStatus}>
        <p className="text-sm" data-print-hide>
          {x.safetyStatusIntro}
        </p>
        <fieldset className="space-y-1" data-print-hide>
          <legend className="sr-only">{x.sections.safetyStatus}</legend>
          {SAFETY_STATUS_CODES.map((code) => (
            <label key={code} className="flex min-h-11 items-center gap-3">
              <input
                type="checkbox"
                className={`h-5 w-5 ${focusRing}`}
                checked={ticked.has(code)}
                onChange={() => onToggle(code)}
              />
              <span>{x.safetyStatus[code]}</span>
            </label>
          ))}
        </fieldset>
        {/* Printed version: only what the user chose to share. */}
        <ul className="hidden list-disc pl-5 text-sm print:block" data-testid="safety-status-print">
          {ticked.size === 0 ? (
            <li>{x.safetyStatusNoneTicked}</li>
          ) : (
            SAFETY_STATUS_CODES.filter((c) => ticked.has(c)).map((c) => <li key={c}>{x.safetyStatus[c]}</li>)
          )}
        </ul>
      </SheetSection>

      <SheetSection id="questions" title={x.sections.questions}>
        <ol className="list-decimal space-y-1 pl-5 text-sm">
          {x.questions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ol>
      </SheetSection>

      <SheetSection id="emergencyDistinction" title={x.sections.emergencyDistinction}>
        <p className="text-sm">{x.emergencyIntro}</p>
      </SheetSection>
    </>
  );
}
