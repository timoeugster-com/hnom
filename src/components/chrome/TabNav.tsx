import { useT } from '../../i18n';
import { APP_SCREENS, useSession } from '../../state/session';
import { focusRing } from '../ui';

/** Section tabs. Buttons + React state only: never links, hashes or history entries. */
export function TabNav() {
  const { t } = useT();
  const { state, dispatch } = useSession();
  return (
    <nav aria-label={t.chrome.mainNavLabel} className="border-b border-oasis-line bg-oasis-paper">
      <ul className="mx-auto flex max-w-3xl gap-1 overflow-x-auto px-2 py-2">
        {APP_SCREENS.map((screen) => {
          const current = state.screen === screen;
          return (
            <li key={screen} className="shrink-0">
              <button
                type="button"
                aria-current={current ? 'page' : undefined}
                onClick={() => dispatch({ type: 'navigate', screen })}
                className={`min-h-11 rounded-md px-3 text-sm ${focusRing} ${
                  current ? 'bg-oasis-sage-100 font-semibold text-oasis-sage-900' : 'text-oasis-slate hover:bg-oasis-sand'
                }`}
              >
                {t.tabs[screen]}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
