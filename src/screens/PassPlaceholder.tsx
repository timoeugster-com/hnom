import { Card, ScreenHeading, SimulatedBadge } from '../components/ui';
import { useT } from '../i18n';
import type { PlaceholderScreen } from '../i18n/en';

export type { PlaceholderScreen };

const PASS_FOR: Record<PlaceholderScreen, number> = {
  export: 3,
  caseHub: 4,
  rights: 5,
};

/** Clean placeholder for sections built in later passes. */
export function PassPlaceholder({ screen }: { screen: PlaceholderScreen }) {
  const { t } = useT();
  const copy = t.placeholders.screens[screen];
  return (
    <div className="space-y-6">
      <div>
        <SimulatedBadge />
        <div className="mt-2">
          <ScreenHeading>{copy.title}</ScreenHeading>
        </div>
      </div>
      <Card>
        <p>{copy.body}</p>
        <p className="mt-2 text-sm text-oasis-slate">{t.placeholders.arrivesIn(PASS_FOR[screen])}</p>
      </Card>
    </div>
  );
}
