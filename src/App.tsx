import { useT } from './i18n';

/** Placeholder only. The real app shell (Quick-Exit, navigation, etc.) is Pass 1. */
export default function App() {
  const { t, lang, setLang } = useT();

  return (
    <div lang={lang} className="min-h-screen bg-oasis-paper text-oasis-ink">
      <div
        role="note"
        aria-label={t.common.demoBadge}
        className="bg-oasis-sage-100 px-4 py-2 text-center text-sm text-oasis-ink"
      >
        <span className="mr-2 rounded bg-oasis-sage-700 px-2 py-0.5 text-xs font-semibold text-white">
          {t.common.demoBadge}
        </span>
        {t.common.demoBanner}
      </div>
      <main className="mx-auto max-w-xl px-6 py-16">
        <h1 className="text-2xl font-semibold">{t.common.setupPlaceholderTitle}</h1>
        <p className="mt-2 text-oasis-slate">{t.common.setupPlaceholderBody}</p>
        <button
          type="button"
          onClick={() => setLang(lang === 'en' ? 'de' : 'en')}
          className="mt-8 min-h-11 min-w-11 rounded-md border border-oasis-slate px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oasis-sage-700"
        >
          {t.common.languageToggle}
        </button>
      </main>
    </div>
  );
}
