import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { useT } from '../i18n';
import { useSession } from '../state/session';
import { Button } from './ui';

/**
 * 1-tap "Delete everything" with one simple confirmation step.
 * The confirmation is inline (no portal) so it is visible where it was opened.
 */
export function DeleteEverything({ compact = false }: { compact?: boolean }) {
  const { t } = useT();
  const { deleteEverything } = useSession();
  const [confirming, setConfirming] = useState(false);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const bodyId = useId();

  useEffect(() => {
    if (confirming) cancelRef.current?.focus();
  }, [confirming]);

  function close() {
    setConfirming(false);
    // Return focus to the opener after it re-renders.
    queueMicrotask(() => openerRef.current?.focus());
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
      return;
    }
    if (e.key === 'Tab') {
      // Keep focus on the two choices.
      e.preventDefault();
      const next = document.activeElement === cancelRef.current ? confirmRef.current : cancelRef.current;
      next?.focus();
    }
  }

  if (!confirming) {
    return (
      <Button ref={openerRef} variant={compact ? 'quiet' : 'secondary'} onClick={() => setConfirming(true)}>
        {t.deleteEverything.button}
      </Button>
    );
  }

  return (
    <div
      role="alertdialog"
      aria-modal="false"
      aria-labelledby={titleId}
      aria-describedby={bodyId}
      onKeyDown={onKeyDown}
      className="rounded-lg border border-oasis-slate bg-oasis-sand p-4"
    >
      <h2 id={titleId} className="font-semibold">
        {t.deleteEverything.confirmTitle}
      </h2>
      <p id={bodyId} className="mt-1 text-oasis-slate">
        {t.deleteEverything.confirmBody}
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button ref={cancelRef} onClick={close}>
          {t.deleteEverything.cancel}
        </Button>
        <Button ref={confirmRef} variant="primary" onClick={deleteEverything}>
          {t.deleteEverything.confirm}
        </Button>
      </div>
    </div>
  );
}
