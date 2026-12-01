import type { ReactNode } from 'react';
import { useT } from '../i18n';
import { useDisplayPrefs } from '../state/displayPrefs';

/** Small marker shown on every sample easy-language block. */
export function EasyLanguageBadge() {
  const { t } = useT();
  return (
    <span className="inline-block rounded border border-dashed border-oasis-sage-700 px-2 py-0.5 text-xs font-semibold text-oasis-sage-900">
      {t.a11y.sampleBadge}
    </span>
  );
}

/**
 * Renders the sample Leichte Sprache (DE) / Easy Read (EN) version when the
 * toggle is on, otherwise the plain-language version. Used on three sample
 * surfaces only: Safe Entry, Quick Capture and the Immediate Safety card.
 */
export function EasyText({ plain, easy }: { plain: ReactNode; easy: ReactNode }) {
  const { easyLanguage } = useDisplayPrefs();
  if (!easyLanguage) return <>{plain}</>;
  return (
    <div data-easy-language-sample className="space-y-2">
      <EasyLanguageBadge />
      {easy}
    </div>
  );
}
