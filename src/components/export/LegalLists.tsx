import { getLegalConstant, type LegalConstantId } from '../../data/legalConstants';
import { useT } from '../../i18n';
import { constantAnchor, constantLabel, constantShort } from '../../lib/legal';
import { StatusBadge } from '../ui';

/**
 * Mandatory disclaimers, rendered from legalConstants.ts only.
 * Each line carries its verification badge.
 */
export function DisclaimerList({ ids }: { ids: readonly LegalConstantId[] }) {
  const { lang } = useT();
  return (
    <ul className="space-y-1.5 text-sm">
      {ids.map((id) => {
        const c = getLegalConstant(id);
        return (
          <li key={id} data-legal-ref={id} data-testid={`disclaimer-${id}`} className="flex flex-wrap items-start gap-2">
            <span className="flex-1">{constantShort(c, lang)}</span>
            <StatusBadge status={c.status} />
          </li>
        );
      })}
    </ul>
  );
}

/** Neutral legal references: anchor (verbatim from data), localized label/short line, status badge. */
export function ReferenceList({ ids }: { ids: readonly LegalConstantId[] }) {
  const { lang } = useT();
  return (
    <ul className="space-y-2 text-sm">
      {ids.map((id) => {
        const c = getLegalConstant(id);
        const anchor = constantAnchor(c);
        const label = constantLabel(c, lang);
        const short = constantShort(c, lang);
        return (
          <li key={id} data-legal-ref={id} data-testid={`reference-${id}`}>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold">{label}</span>
              {anchor && <span className="font-mono text-xs">{anchor}</span>}
              <StatusBadge status={c.status} />
            </div>
            {short !== label && <p className="mt-0.5">{short}</p>}
          </li>
        );
      })}
    </ul>
  );
}
