import { useState } from 'react';
import { useT } from '../../i18n';
import { BLUR_AFTER_DAYS, daysBefore, now } from '../../lib/clock';
import type { EvidenceItem } from '../../types/schema';
import { Button } from '../ui';

/** Only image-like items have a visual preview. */
export function hasVisualPreview(item: EvidenceItem): boolean {
  return item.kind === 'File' || item.kind === 'Photo';
}

/** Trauma content shield: media older than 30 days starts blurred. */
export function isBlurredByDefault(item: EvidenceItem, reference: Date = now()): boolean {
  return hasVisualPreview(item) && daysBefore(item.capturedAt, reference) > BLUR_AFTER_DAYS;
}

/** Abstract placeholder art. No real images exist in this demo. */
function PlaceholderArt({ kind }: { kind: EvidenceItem['kind'] }) {
  if (kind === 'Photo') {
    return (
      <svg viewBox="0 0 160 100" className="h-full w-full" aria-hidden="true">
        <rect width="160" height="100" fill="#efe9dd" />
        <circle cx="120" cy="28" r="12" fill="#b7c7b2" />
        <path d="M0 80 L45 45 L80 72 L110 52 L160 85 L160 100 L0 100 Z" fill="#4b6346" opacity="0.55" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 160 100" className="h-full w-full" aria-hidden="true">
      <rect width="160" height="100" fill="#fffdf9" />
      <rect x="12" y="12" width="90" height="16" rx="8" fill="#d9d4c9" />
      <rect x="58" y="36" width="90" height="16" rx="8" fill="#b7c7b2" />
      <rect x="12" y="60" width="70" height="16" rx="8" fill="#d9d4c9" />
      <rect x="12" y="82" width="50" height="10" rx="5" fill="#d9d4c9" />
    </svg>
  );
}

export function MediaPreview({ item }: { item: EvidenceItem }) {
  const { t, lang } = useT();
  const [blurred, setBlurred] = useState(() => isBlurredByDefault(item));
  const summary = item.summary?.[lang] ?? '';

  if (item.kind === 'Voice') {
    return (
      <div className="flex items-center gap-3 rounded-md border border-oasis-line bg-oasis-sand p-3 text-sm text-oasis-slate">
        <svg viewBox="0 0 60 20" className="h-6 w-16" aria-hidden="true">
          {[3, 8, 14, 6, 11, 17, 9, 4, 12, 7].map((h, i) => (
            <rect key={i} x={i * 6} y={10 - h / 2} width="3" height={h} rx="1.5" fill="#4a5866" />
          ))}
        </svg>
        <span>{t.media.audioLabel}</span>
      </div>
    );
  }
  if (!hasVisualPreview(item)) return null;

  return (
    <figure className="space-y-2" data-testid="media-preview" data-blurred={blurred ? 'true' : 'false'}>
      <div
        role="img"
        aria-label={t.media.previewLabel(summary)}
        className="h-40 overflow-hidden rounded-md border border-oasis-line"
      >
        <div className={`h-full w-full transition ${blurred ? 'scale-105 blur-xl' : ''}`}>
          <PlaceholderArt kind={item.kind} />
        </div>
      </div>
      <figcaption className="text-sm text-oasis-slate">
        {blurred ? t.media.blurredNote(BLUR_AFTER_DAYS) : summary}
      </figcaption>
      {isBlurredByDefault(item) && (
        <Button variant="secondary" aria-pressed={!blurred} onClick={() => setBlurred((b) => !b)}>
          {blurred ? t.media.show : t.media.hide}
        </Button>
      )}
    </figure>
  );
}
