import { getLegalConstant } from '../../data/legalConstants';
import { useT } from '../../i18n';
import { languageName } from '../../lib/format';
import type { EvidenceItem } from '../../types/schema';
import { LegalRef } from '../ui';

/** True when an item has a draft translation to show beside its original. */
export function hasDraftTranslation(item: EvidenceItem): boolean {
  return (item.draftTranslations?.length ?? 0) > 0;
}

/**
 * Immutable original (left) beside a watermarked, uncertified draft (right).
 * The original text is rendered as-is and never replaced by the translation.
 */
export function BilingualViewer({ item, forPrint = false }: { item: EvidenceItem; forPrint?: boolean }) {
  const { t, lang } = useT();
  const draft = item.draftTranslations?.find((d) => d.targetLanguage === lang) ?? item.draftTranslations?.[0];
  if (!draft) return null;
  const originalLang = item.original.language ?? 'und';
  const idPrefix = forPrint ? 'bvp' : 'bv';

  return (
    <section aria-labelledby={`${idPrefix}-${item.id}`} className="space-y-3">
      <h3 id={`${idPrefix}-${item.id}`} className="font-semibold">
        {t.translation.heading}
      </h3>
      {/* Two columns on screen and on paper: original left, draft right. */}
      <div className={`grid gap-3 ${forPrint ? 'grid-cols-2' : 'sm:grid-cols-2'}`}>
        <figure
          className={`rounded-md border p-4 ${forPrint ? 'border-black bg-white' : 'border-oasis-slate bg-oasis-card'}`}
          data-testid="original-text"
        >
          <figcaption className="text-xs font-semibold uppercase tracking-wide text-oasis-slate">
            {forPrint
              ? `${t.export.exhibit.immutableOriginal} · ${languageName(originalLang, lang)}`
              : t.translation.original(languageName(originalLang, lang))}
          </figcaption>
          <blockquote lang={originalLang} className="mt-2 whitespace-pre-wrap">
            {item.original.textContent}
          </blockquote>
        </figure>
        <figure
          className="relative overflow-hidden rounded-md border border-dashed border-oasis-slate bg-oasis-sand p-4"
          data-testid="draft-translation"
          data-uncertified={draft.isUncertifiedDraft ? 'true' : 'false'}
        >
          <figcaption className="text-xs font-semibold uppercase tracking-wide text-oasis-slate">
            {t.translation.draft(languageName(draft.targetLanguage, lang))}
          </figcaption>
          <p
            data-testid="uncertified-watermark"
            className="mt-2 rounded border border-oasis-slate px-2 py-1 text-center text-xs font-semibold uppercase tracking-wide text-oasis-slate"
          >
            {t.translation.watermark}
          </p>
          {/* Diagonal repeat of the watermark behind the text; decorative only. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
          >
            <span className="-rotate-12 whitespace-nowrap text-lg font-bold uppercase tracking-widest text-oasis-slate/15">
              {t.translation.watermark}
            </span>
          </div>
          <p lang={draft.targetLanguage} className="relative mt-3 whitespace-pre-wrap">
            {draft.text}
          </p>
        </figure>
      </div>
      <LegalRef constant={getLegalConstant('TRANSLATION_ART129_ZPO')} />
    </section>
  );
}
