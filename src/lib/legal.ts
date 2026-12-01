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

/**
 * The citable anchor of a constant, taken verbatim from its data:
 * the dial number, a support service's contact line, or the statute
 * anchor before the first colon (e.g. "Art. 129 ZPO"). Null if none.
 */
export function constantAnchor(c: LegalConstant): string | null {
  if (c.dialNumber) return c.dialNumber;
  if (c.category === 'SupportService') return c.valueOrRule;
  const idx = c.valueOrRule.indexOf(':');
  if (idx > 0 && idx <= 40) return c.valueOrRule.slice(0, idx);
  return null;
}

/** Dial number, failing loudly if a non-phone constant is used as one. */
export function dialNumberOf(c: LegalConstant): string {
  if (!c.dialNumber) throw new Error(`Legal constant ${c.id} has no dialNumber`);
  return c.dialNumber;
}
