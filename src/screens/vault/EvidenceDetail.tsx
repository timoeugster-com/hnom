import { BilingualViewer } from '../../components/evidence/BilingualViewer';
import { ContextNotes } from '../../components/evidence/ContextNotes';
import { MediaPreview } from '../../components/evidence/MediaPreview';
import { SealCard } from '../../components/evidence/SealCard';
import { useT } from '../../i18n';
import { formatDateTime, languageName } from '../../lib/format';
import type { EvidenceItem } from '../../types/schema';

/** Read-only view of one item. The original block is rendered once and never edited. */
export function EvidenceDetail({ item }: { item: EvidenceItem }) {
  const { t, lang } = useT();
  const hasDraft = (item.draftTranslations?.length ?? 0) > 0;

  return (
    <article className="space-y-5" data-testid="evidence-detail" aria-label={t.vault.detailHeading}>
      <div className="flex flex-wrap gap-2 text-xs">
        <span className="rounded-full bg-oasis-sand px-3 py-1">{t.labels.captureCategory[item.category]}</span>
        <span className="rounded-full bg-oasis-sand px-3 py-1">{t.labels.evidenceKind[item.kind]}</span>
        <span className="rounded-full bg-oasis-sand px-3 py-1">{t.labels.evidenceStage[item.stage]}</span>
      </div>
      {item.summary && <p className="text-lg">{item.summary[lang]}</p>}
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
        <dt className="text-oasis-slate">{t.vault.capturedAt}</dt>
        <dd>
          <time dateTime={item.capturedAt}>{formatDateTime(item.capturedAt, lang)}</time>
        </dd>
        <dt className="text-oasis-slate">{t.vault.uploadedAt}</dt>
        <dd>
          <time dateTime={item.uploadedAt}>{formatDateTime(item.uploadedAt, lang)}</time>
        </dd>
        {item.original.fileName && (
          <>
            <dt className="text-oasis-slate">{t.vault.fileName}</dt>
            <dd className="break-all font-mono text-xs">{item.original.fileName}</dd>
          </>
        )}
      </dl>

      <MediaPreview item={item} />

      {hasDraft ? (
        <BilingualViewer item={item} />
      ) : (
        item.original.textContent && (
          <figure className="rounded-md border border-oasis-slate bg-oasis-card p-4" data-testid="original-text">
            <figcaption className="text-xs font-semibold uppercase tracking-wide text-oasis-slate">
              {t.translation.original(languageName(item.original.language ?? lang, lang))}
            </figcaption>
            <blockquote lang={item.original.language} className="mt-2 whitespace-pre-wrap">
              {item.original.textContent}
            </blockquote>
          </figure>
        )
      )}

      {item.voiceConsentWarningAcknowledged && <p className="text-sm text-oasis-slate">{t.vault.voiceAck}</p>}

      <SealCard seal={item.simulatedSeal} />
      <ContextNotes item={item} />
    </article>
  );
}
