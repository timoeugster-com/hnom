/**
 * Display preferences: High contrast and the sample Leichte Sprache / Easy Read
 * copy. In-memory only (no storage, no URL, no history entries). Mounted
 * outside <SessionProvider> so "Delete everything" keeps them, like language.
 */
import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

interface DisplayPrefsValue {
  highContrast: boolean;
  easyLanguage: boolean;
  setHighContrast: (value: boolean) => void;
  setEasyLanguage: (value: boolean) => void;
}

const DisplayPrefsContext = createContext<DisplayPrefsValue | null>(null);

export function DisplayPrefsProvider({ children }: { children: ReactNode }) {
  const [highContrast, setHighContrast] = useState(false);
  const [easyLanguage, setEasyLanguage] = useState(false);
  const value = useMemo(
    () => ({ highContrast, easyLanguage, setHighContrast, setEasyLanguage }),
    [highContrast, easyLanguage],
  );
  return <DisplayPrefsContext.Provider value={value}>{children}</DisplayPrefsContext.Provider>;
}

export function useDisplayPrefs(): DisplayPrefsValue {
  const ctx = useContext(DisplayPrefsContext);
  if (!ctx) throw new Error('useDisplayPrefs must be used inside <DisplayPrefsProvider>');
  return ctx;
}
