import { useEffect, useId, useRef, type KeyboardEvent } from 'react';
import { getLegalConstant } from '../../data/legalConstants';
import { useT } from '../../i18n';
import { constantShort } from '../../lib/legal';
import { Button, StatusBadge } from '../ui';

/**
 * Blocking covert-recording warning (AUDIO_BAN_179TER) before any simulated voice capture.
 * Statute wording comes only from legalConstants (AUDIO_BAN_179TER).
 */
export function VoiceRecordingWarning({ onConfirm, onCancel }: { onConfirm: () => void; onCancel: () => void }) {
  const { t, lang } = useT();
  const constant = getLegalConstant('AUDIO_BAN_179TER');
  const titleId = useId();
  const bodyId = useId();
  const cancelRef = useRef<HTMLButtonElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    cancelRef.current?.focus();
  }, []);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'Escape') {
      e.preventDefault();
      onCancel();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const next = document.activeElement === cancelRef.current ? confirmRef.current : cancelRef.current;
      next?.focus();
    }
  }

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-oasis-ink/40 p-4">
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={bodyId}
        onKeyDown={onKeyDown}
        className="w-full max-w-lg rounded-lg border border-oasis-slate bg-oasis-card p-6 shadow-lg"
      >
        <h2 id={titleId} className="text-lg font-semibold">
          {t.voiceWarning.title}
        </h2>
        <p id={bodyId} className="mt-2">
          {t.voiceWarning.body}
        </p>
        <div className="mt-4 rounded-md bg-oasis-sand p-3 text-sm" data-testid="voice-legal-basis">
          <p className="text-oasis-slate">{t.voiceWarning.legalIntro}</p>
          <p className="mt-1">{constantShort(constant, lang)}</p>
          <div className="mt-2">
            <StatusBadge status={constant.status} />
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button ref={cancelRef} onClick={onCancel}>
            {t.voiceWarning.cancel}
          </Button>
          <Button ref={confirmRef} variant="primary" onClick={onConfirm}>
            {t.voiceWarning.confirm}
          </Button>
        </div>
      </div>
    </div>
  );
}
