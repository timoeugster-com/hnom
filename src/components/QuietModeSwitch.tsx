import { useId } from 'react';
import { useT } from '../i18n';
import { useSession } from '../state/session';
import { Switch } from './ui';

export function QuietModeSwitch() {
  const { t } = useT();
  const { state, dispatch } = useSession();
  const hintId = useId();

  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <span className="font-medium">{t.home.quietModeLabel}</span>
        <p id={hintId} className="text-sm text-oasis-slate">
          {t.home.quietModeHint}
        </p>
      </div>
      <Switch
        checked={state.quietMode}
        onChange={(value) => dispatch({ type: 'setQuietMode', value })}
        label={t.home.quietModeLabel}
        describedBy={hintId}
      />
    </div>
  );
}
