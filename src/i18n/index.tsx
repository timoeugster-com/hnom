import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { LanguageCode } from '../types/schema';
import { de } from './de';
import { en, type Dictionary } from './en';

const DICTIONARIES: Record<LanguageCode, Dictionary> = { en, de };

interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  t: Dictionary;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

/** In-memory language state only (no storage, no URL params, no history entries). */
export function LanguageProvider({
  children,
  initialLang = 'en',
}: {
  children: ReactNode;
  initialLang?: LanguageCode;
}) {
  const [lang, setLang] = useState<LanguageCode>(initialLang);
  const value = useMemo(() => ({ lang, setLang, t: DICTIONARIES[lang] }), [lang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useT(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useT must be used inside <LanguageProvider>');
  return ctx;
}
