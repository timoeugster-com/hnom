import { useT } from '../../i18n';
import { quickExit } from '../../safety/quickExit';
import { LANGUAGE_CODES } from '../../types/schema';
import { focusRing } from '../ui';
import { PersonaSwitcher } from './PersonaSwitcher';

/** Subtle Demo banner. The only role="note" on the page. */
export function DemoBanner() {
  const { t } = useT();
  return (
    <div
      role="note"
      aria-label={t.common.demoBannerLabel}
      className="bg-oasis-sage-100 px-4 py-1.5 text-center text-xs text-oasis-ink sm:text-sm"
    >
      <span className="mr-2 rounded bg-oasis-sage-700 px-2 py-0.5 text-xs font-semibold text-white">
        {t.common.demoBadge}
      </span>
      {t.common.demoBanner}
    </div>
  );
}

/** EN / DE switch. In-memory only: no storage, no URL change. */
function LanguageSwitcher() {
  const { t, lang, setLang } = useT();
  return (
    <div role="group" aria-label={t.common.languageLabel} className="flex shrink-0 overflow-hidden rounded-md border border-oasis-line">
      {LANGUAGE_CODES.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={`min-h-11 min-w-11 px-3 text-sm font-medium ${focusRing} ${
            lang === code ? 'bg-oasis-sage-700 text-white' : 'bg-oasis-card text-oasis-ink hover:bg-oasis-sand'
          }`}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

/**
 * Bar with language switch and the always-available Quick-Exit button.
 * AppShell makes its <header> sticky at z-40, above modal overlays and the
 * support drawer (z-30), so Quick exit stays reachable at any scroll position.
 */
export function TopBar() {
  const { t } = useT();
  return (
    <div className="border-b border-oasis-line bg-oasis-paper/95 backdrop-blur">
      <div className="bg-oasis-sage-100 pb-1">
        <DemoBanner />
        <PersonaSwitcher />
      </div>
      <div className="mx-auto flex max-w-3xl items-start justify-between gap-4 px-4 py-2">
        <LanguageSwitcher />
        <div className="flex min-w-0 max-w-xs flex-1 flex-col items-end gap-1 text-right">
          <button
            type="button"
            onClick={() => quickExit()}
            aria-describedby="quick-exit-note"
            className={`min-h-11 rounded-md bg-oasis-ink px-5 text-base font-semibold text-white hover:bg-oasis-slate ${focusRing}`}
          >
            {t.chrome.quickExit}
          </button>
          <p id="quick-exit-note" className="text-xs leading-snug text-oasis-slate">
            {t.chrome.quickExitNote}
          </p>
        </div>
      </div>
    </div>
  );
}
