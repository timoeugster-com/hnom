import { useId } from 'react';
import { useT } from '../i18n';
import { useSession } from '../state/session';
import { focusRing } from './ui';

export function QuietModeSwitch() {
  const { t } = useT();
  const { state, dispatch } = useSession();
  const hintId = useId();
  const on = state.quietMode;

  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <span className="font-medium">{t.home.quietModeLabel}</span>
        <p id={hintId} className="text-sm text-oasis-slate">
          {t.home.quietModeHint}
        </p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={t.home.quietModeLabel}
        aria-describedby={hintId}
        onClick={() => dispatch({ type: 'setQuietMode', value: !on })}
        className={`relative inline-flex h-11 w-16 shrink-0 items-center rounded-full border border-oasis-slate transition-colors ${focusRing} ${
          on ? 'bg-oasis-sage-700' : 'bg-oasis-sand'
        }`}
      >
        <span
          aria-hidden="true"
          className={`inline-block h-8 w-8 rounded-full bg-white shadow transition-transform ${on ? 'translate-x-7' : 'translate-x-1'}`}
        />
      </button>
    </div>
  );
}
