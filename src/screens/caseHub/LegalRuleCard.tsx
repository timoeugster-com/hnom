import type { ReactNode } from 'react';
import { LegalAnchorList } from '../../components/legal/LegalAnchorList';
import { Card } from '../../components/ui';
import type { LegalConstantId } from '../../data/legalConstants';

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
        <LegalAnchorList constantIds={constantIds} className="mt-3" />
      </Card>
    </section>
  );
}
