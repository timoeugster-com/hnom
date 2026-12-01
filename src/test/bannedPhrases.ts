/**
 * Shared tripwires for calm, neutral UI copy (CLAUDE.md: zero legal
 * conclusions, diagnoses or risk scores).
 */

/** No scores, percentages, probabilities, diagnoses or legal/clinical labels. */
export const BANNED =
  /risk|danger|score|%|percent|likelihood|probab|lethal|threat level|severity|diagnos|narciss|perpetrator|abuser|stalker|stalking|escalat|Gefahr|Risiko|Täter|Wahrscheinlich|Prozent|Bedrohung|Eskalation/i;

/**
 * Strict subset that must never appear anywhere, including in statute names
 * cited from legalConstants.ts (which may legitimately name e.g. "stalking"
 * as an offence or "costs risk" as a procedural rule).
 */
export const BANNED_EVEN_IN_LEGAL_REFS =
  /\bscore|%|percent|likelihood|probab|lethal|threat level|severity|diagnos|narciss|perpetrator|abuser|stalker\b|alienation|escalat|Risikowert|Täter|Wahrscheinlich|Prozent|Eskalation|Entfremdung/i;

/**
 * Text of an element with every cited legal-constant reference removed
 * (elements marked `data-legal-ref`). Those are statute citations from the
 * single source of legal facts, checked separately with BANNED_EVEN_IN_LEGAL_REFS.
 */
export function textWithoutLegalRefs(root: Element): string {
  const clone = root.cloneNode(true) as Element;
  clone.querySelectorAll('[data-legal-ref]').forEach((el) => el.remove());
  return clone.textContent ?? '';
}
