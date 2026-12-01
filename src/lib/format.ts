import type { LanguageCode } from '../types/schema';

const LOCALE: Record<LanguageCode, string> = { en: 'en-GB', de: 'de-CH' };

export function formatDateTime(iso: string, lang: LanguageCode): string {
  return new Intl.DateTimeFormat(LOCALE[lang], { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso));
}

export function formatDate(value: string | Date, lang: LanguageCode): string {
  const d = typeof value === 'string' ? new Date(value.length === 10 ? `${value}T12:00:00` : value) : value;
  return new Intl.DateTimeFormat(LOCALE[lang], { dateStyle: 'medium' }).format(d);
}

export function formatShortDate(d: Date, lang: LanguageCode): string {
  return new Intl.DateTimeFormat(LOCALE[lang], { day: 'numeric', month: 'short' }).format(d);
}

export function formatMonth(period: string, lang: LanguageCode): string {
  return new Intl.DateTimeFormat(LOCALE[lang], { month: 'long', year: 'numeric' }).format(new Date(`${period}-01T12:00:00`));
}

export function formatChf(amount: number, lang: LanguageCode): string {
  return new Intl.NumberFormat(LOCALE[lang], { style: 'currency', currency: 'CHF', maximumFractionDigits: 0 }).format(amount);
}

/** Human-readable language name, e.g. "pt" → "Portuguese" / "Portugiesisch". */
export function languageName(code: string, lang: LanguageCode): string {
  try {
    return new Intl.DisplayNames([LOCALE[lang]], { type: 'language' }).of(code) ?? code;
  } catch {
    return code;
  }
}
