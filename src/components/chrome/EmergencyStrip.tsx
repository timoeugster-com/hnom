import { getLegalConstant, type LegalConstant, type LegalConstantId } from '../../data/legalConstants';
import { useT } from '../../i18n';
import { constantLabel, constantShort, dialNumberOf } from '../../lib/legal';
import { StatusBadge, focusRing } from '../ui';

/** Acute danger: dispatch services. */
const ACUTE_IDS: readonly LegalConstantId[] = ['EMERGENCY_POLICE', 'EMERGENCY_AMBULANCE'];
/** Counselling: explicitly not emergency dispatch. */
const TALK_IDS: readonly LegalConstantId[] = ['HELPLINE_OHG_142'];

function NumberLink({ c }: { c: LegalConstant }) {
  const { t, lang } = useT();
  const number = dialNumberOf(c);
  return (
    <li className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <a
        href={`tel:${number}`}
        aria-label={t.chrome.callLabel(constantLabel(c, lang), number)}
        className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-oasis-slate bg-oasis-card px-3 text-lg font-semibold tabular-nums text-oasis-ink hover:bg-oasis-sand ${focusRing}`}
      >
        {number}
      </a>
      <span className="text-sm text-oasis-ink">{constantShort(c, lang)}</span>
      <StatusBadge status={c.status} />
    </li>
  );
}

/** Police + ambulance for immediate danger; the victim-support line for counselling (not dispatch). */
export function EmergencyStrip() {
  const { t } = useT();
  return (
    <aside aria-label={t.chrome.emergencyRegionLabel} className="border-b border-oasis-line bg-oasis-sand">
      <div className="mx-auto grid max-w-3xl gap-4 px-4 py-3 sm:grid-cols-2">
        <section aria-labelledby="emergency-acute">
          <h2 id="emergency-acute" className="text-xs font-semibold uppercase tracking-wide text-oasis-slate">
            {t.chrome.emergencyAcuteHeading}
          </h2>
          <ul className="mt-2 space-y-2">
            {ACUTE_IDS.map((id) => (
              <NumberLink key={id} c={getLegalConstant(id)} />
            ))}
          </ul>
        </section>
        <section aria-labelledby="emergency-talk">
          <h2 id="emergency-talk" className="text-xs font-semibold uppercase tracking-wide text-oasis-slate">
            {t.chrome.emergencyTalkHeading}
          </h2>
          <ul className="mt-2 space-y-2">
            {TALK_IDS.map((id) => (
              <NumberLink key={id} c={getLegalConstant(id)} />
            ))}
          </ul>
        </section>
      </div>
    </aside>
  );
}
