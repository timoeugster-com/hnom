import { useT } from '../../i18n';
import type { DossierExhibit } from '../../lib/dossier';
import { formatDateTime, languageName } from '../../lib/format';
import { BilingualViewer } from '../evidence/BilingualViewer';
import { SimulatedBadge } from '../ui';

/**
 * One exhibit in a dossier. The original is printed verbatim and never
 * replaced; a draft translation, if any, sits beside it with its watermark.
 */
export function ExhibitBlock({ exhibit, showFingerprint = true }: { exhibit: DossierExhibit; showFingerprint?: boolean }) {
  const { t, lang } = useT();
  const { item, ref, notes } = exhibit;
  const e = t.export.exhibit;
  const originalLang = item.original.language ?? 'und';

  return (
    <li className="exhibit rounded border border-black p-3" data-testid="exhibit" data-item-id={item.id} data-stage={item.stage}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="font-bold">
          {e.ref} {ref}
        </h4>
        <span className="text-sm">
          {t.labels.evidenceKind[item.kind]} / {t.labels.captureCategory[item.category]}
        </span>
      </div>
      {item.summary && <p className="mt-1">{item.summary[lang]}</p>}

      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-sm">
        <dt className="font-semibold">{e.capturedAt}</dt>
        <dd>{formatDateTime(item.capturedAt, lang)}</dd>
        <dt className="font-semibold">{e.uploadedAt}</dt>
        <dd>{formatDateTime(item.uploadedAt, lang)}</dd>
        {item.original.fileName && (
          <>
            <dt className="font-semibold">{e.fileName}</dt>
            <dd className="break-all font-mono text-xs">{item.original.fileName}</dd>
          </>
        )}
        {item.kind === 'Voice' && (
          <>
            <dt className="font-semibold">{e.voiceAckLabel}</dt>
            <dd data-testid="voice-ack-flag">{item.voiceConsentWarningAcknowledged ? e.voiceAckYes : '—'}</dd>
          </>
        )}
        {showFingerprint && (
          <>
            <dt className="font-semibold">{e.sealFingerprint}</dt>
            <dd className="flex flex-wrap items-center gap-2">
              <span className="break-all font-mono text-xs">{item.simulatedSeal.demoHash}</span>
              <SimulatedBadge />
            </dd>
          </>
        )}
      </dl>

      {exhibit.hasTranslation ? (
        <div className="mt-3">
          <p className="mb-2 text-sm font-semibold" data-testid="translation-flag">
            {e.translationFlag}
          </p>
          <BilingualViewer item={item} forPrint />
        </div>
      ) : (
        item.original.textContent && (
          <figure className="mt-3 rounded border border-black p-2" data-testid="immutable-original">
            <figcaption className="text-xs font-semibold uppercase tracking-wide">
              {e.immutableOriginal} · {languageName(originalLang, lang)}
            </figcaption>
            <blockquote lang={originalLang} className="mt-1 whitespace-pre-wrap">
              {item.original.textContent}
            </blockquote>
          </figure>
        )
      )}

      {notes.length > 0 && (
        <div className="mt-3">
          <p className="text-sm font-semibold">{e.notes}</p>
          <ul className="mt-1 space-y-1 text-sm">
            {notes.map((n) => (
              <li key={n.id} data-note-kind={n.kind}>
                <span className="font-semibold">{t.notes.kinds[n.kind]}</span> · {formatDateTime(n.createdAt, lang)}:{' '}
                <span>{n.text}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}
