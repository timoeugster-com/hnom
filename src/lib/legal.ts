import type { LegalConstant } from '../data/legalConstants';
import type { LanguageCode } from '../types/schema';

export function constantLabel(c: LegalConstant, lang: LanguageCode): string {
  return lang === 'de' ? c.labelDe : c.labelEn;
}

/** Short plain-language line, falling back to the label. */
export function constantShort(c: LegalConstant, lang: LanguageCode): string {
  const short = lang === 'de' ? c.shortDe : c.shortEn;
  return short ?? constantLabel(c, lang);
}

/** Dial number, failing loudly if a non-phone constant is used as one. */
export function dialNumberOf(c: LegalConstant): string {
  if (!c.dialNumber) throw new Error(`Legal constant ${c.id} has no dialNumber`);
  return c.dialNumber;
}
