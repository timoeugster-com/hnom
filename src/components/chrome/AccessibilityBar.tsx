import { useId } from 'react';
import { useT } from '../../i18n';
import { useDisplayPrefs } from '../../state/displayPrefs';
import { Switch } from '../ui';

/**
 * High contrast + sample Leichte Sprache / Easy Read toggles.
 * In-memory only; shown on every screen, including before onboarding.
 */
export function AccessibilityBar() {
  const { t } = useT();
  const { highContrast, setHighContrast, easyLanguage, setEasyLanguage } = useDisplayPrefs();
  const easyNoteId = useId();

  return (
    <div
      role="group"
      aria-label={t.a11y.groupLabel}
      className="mx-auto flex max-w-3xl flex-wrap items-start gap-x-6 gap-y-2 px-4 py-2"
      data-testid="accessibility-bar"
    >
      <div className="flex items-center gap-2">
        <Switch
          checked={highContrast}
          onChange={setHighContrast}
          label={t.a11y.highContrast}
          testId="toggle-high-contrast"
        />
        <span aria-hidden="true" className="text-sm font-medium">
          {t.a11y.highContrast}
        </span>
      </div>
      <div className="flex max-w-md items-start gap-2">
        <Switch
          checked={easyLanguage}
          onChange={setEasyLanguage}
          label={t.a11y.easyLanguage}
          describedBy={easyNoteId}
          testId="toggle-easy-language"
        />
        <div>
          <span aria-hidden="true" className="text-sm font-medium">
            {t.a11y.easyLanguage}
          </span>
          <p id={easyNoteId} className="text-xs leading-snug text-oasis-slate">
            {t.a11y.easyLanguageNote}
          </p>
        </div>
      </div>
    </div>
  );
}
