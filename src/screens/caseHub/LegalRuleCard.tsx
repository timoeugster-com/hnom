import type { ReactNode } from 'react';
import { Card, LegalRef } from '../../components/ui';
import { getLegalConstant, type LegalConstantId } from '../../data/legalConstants';

/**
 * Informational reference card: a calm intro plus cited legal constants, each
 * with its label, verification badge and rule text exactly as stored in
 * legalConstants.ts. General information only; never a conclusion.
 */
export function LegalRuleCard({
  heading,
  intro,
  constantIds,
  testId,
}: {
  heading: string;
  intro: ReactNode;
  constantIds: readonly LegalConstantId[];
  testId?: string;
}) {
  return (
    <section data-testid={testId} aria-label={heading}>
      <Card className="bg-oasis-sand">
        <h3 className="font-semibold">{heading}</h3>
        <p className="mt-1 text-sm text-oasis-slate">{intro}</p>
        <ul className="mt-3 space-y-3">
          {constantIds.map((id) => {
            const c = getLegalConstant(id);
            return (
              <li key={id}>
                <LegalRef constant={c} />
                <p data-legal-ref={c.id} className="mt-1 text-sm">
                  {c.valueOrRule}
                </p>
              </li>
            );
          })}
        </ul>
      </Card>
    </section>
  );
}
