import { EasyText } from '../../components/EasyLanguage';
import { LegalAnchorList } from '../../components/legal/LegalAnchorList';
import { Card } from '../../components/ui';
import { getLegalConstant } from '../../data/legalConstants';
import { EASY_LANGUAGE_PATHWAY, PATHWAY_ANCHORS, type PathwayId } from '../../data/rightsContent';
import { useT } from '../../i18n';
import type { DialNumbers } from '../../i18n/en';
import { dialNumberOf } from '../../lib/legal';

export function useDialNumbers(): DialNumbers {
  return {
    police: dialNumberOf(getLegalConstant('EMERGENCY_POLICE')),
    helpline: dialNumberOf(getLegalConstant('HELPLINE_OHG_142')),
  };
}

/**
 * One trauma-paced triage pathway: a calm 2-sentence summary, the cited
 * legal anchors with their verification badges, and a reassurance box.
 * Only the Immediate Safety card carries the sample easy-language copy.
 */
export function PathwayCard({ id }: { id: PathwayId }) {
  const { t } = useT();
  const numbers = useDialNumbers();
  const copy = t.rights.pathways[id];
  const headingId = `pathway-${id}-heading`;
  const plain = <p>{copy.summary(numbers)}</p>;

  return (
    <article aria-labelledby={headingId} data-testid={`pathway-${id}`}>
      <Card className="space-y-4">
        <h3 id={headingId} className="text-lg font-semibold">
          {copy.title}
        </h3>
        <div data-testid="pathway-summary">
          {id === EASY_LANGUAGE_PATHWAY ? (
            <EasyText
              plain={plain}
              easy={
                <ul className="space-y-1 text-lg">
                  {t.rights.immediateSafetyEasy(numbers).map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              }
            />
          ) : (
            plain
          )}
        </div>
        <aside
          aria-label={t.rights.notTodayHeading}
          data-testid="not-today"
          className="rounded-md border-l-4 border-oasis-sage-700 bg-oasis-sage-100 p-4"
        >
          <p className="font-semibold text-oasis-sage-900">{t.rights.notTodayHeading}</p>
          <p className="mt-1">{copy.notToday}</p>
        </aside>
        <div>
          <h4 className="text-sm font-semibold text-oasis-slate">{t.rights.anchorsHeading}</h4>
          <LegalAnchorList constantIds={PATHWAY_ANCHORS[id]} showRule={false} className="mt-2" />
        </div>
      </Card>
    </article>
  );
}
