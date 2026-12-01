import { getLegalConstant, type LegalConstantId } from '../../data/legalConstants';
import { constantAnchor } from '../../lib/legal';
import { LegalRef } from '../ui';

/**
 * Cited legal constants, each with its localized label and verification
 * badge. `showRule` adds the rule text exactly as stored in legalConstants.ts;
 * otherwise only the citable anchor (statute, number or contact) is shown.
 * Everything inside is marked data-legal-ref: these are citations from the
 * single source of legal facts, never app-generated conclusions.
 */
export function LegalAnchorList({
  constantIds,
  showRule = true,
  className = '',
}: {
  constantIds: readonly LegalConstantId[];
  showRule?: boolean;
  className?: string;
}) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {constantIds.map((id) => {
        const c = getLegalConstant(id);
        const anchor = showRule ? null : constantAnchor(c);
        return (
          <li key={id}>
            <LegalRef constant={c} />
            {showRule ? (
              <p data-legal-ref={c.id} className="mt-1 text-sm">
                {c.valueOrRule}
              </p>
            ) : (
              anchor && (
                <p data-legal-ref={c.id} className="mt-0.5 text-sm font-medium">
                  {anchor}
                </p>
              )
            )}
          </li>
        );
      })}
    </ul>
  );
}
