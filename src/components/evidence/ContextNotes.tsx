import { useId, useState, type FormEvent } from 'react';
import { useT } from '../../i18n';
import { formatDateTime } from '../../lib/format';
import { useVault } from '../../state/session';
import { vaultActions } from '../../state/vault';
import { CONTEXT_NOTE_KINDS, type ContextNoteKind, type EvidenceItem } from '../../types/schema';
import { Button, focusRing } from '../ui';

/** Dated, append-only notes. There is no edit or delete control by design. */
export function ContextNotes({ item }: { item: EvidenceItem }) {
  const { t, lang } = useT();
  const { dispatchVault } = useVault();
  const [text, setText] = useState('');
  const [kind, setKind] = useState<ContextNoteKind>('General');
  const textId = useId();
  const kindId = useId();
  const headingId = useId();

  function submit(e: FormEvent) {
    e.preventDefault();
    if (text.trim() === '') return;
    dispatchVault(vaultActions.addContextNote(item.id, kind, text));
    setText('');
  }

  return (
    <section aria-labelledby={headingId} className="space-y-3">
      <h3 id={headingId} className="font-semibold">
        {t.notes.heading}
      </h3>
      <p className="text-sm text-oasis-slate">{t.notes.intro}</p>
      {item.contextNotes.length === 0 ? (
        <p className="text-sm text-oasis-slate">{t.notes.empty}</p>
      ) : (
        <ol className="space-y-2" data-testid="context-notes">
          {item.contextNotes.map((n) => (
            <li key={n.id} className="rounded-md border-l-4 border-oasis-sage-300 bg-oasis-card px-3 py-2">
              <p className="text-xs text-oasis-slate">
                <time dateTime={n.createdAt}>{formatDateTime(n.createdAt, lang)}</time> · {t.notes.kinds[n.kind]}
              </p>
              <p className="mt-1 whitespace-pre-wrap">{n.text}</p>
            </li>
          ))}
        </ol>
      )}
      <form onSubmit={submit} className="space-y-2">
        <label htmlFor={kindId} className="block text-sm font-medium">
          {t.notes.kindLabel}
        </label>
        <select
          id={kindId}
          value={kind}
          onChange={(e) => setKind(e.target.value as ContextNoteKind)}
          className={`min-h-11 w-full rounded-md border border-oasis-slate bg-oasis-card px-3 ${focusRing}`}
        >
          {CONTEXT_NOTE_KINDS.map((k) => (
            <option key={k} value={k}>
              {t.notes.kinds[k]}
            </option>
          ))}
        </select>
        <label htmlFor={textId} className="block text-sm font-medium">
          {t.notes.addLabel}
        </label>
        <textarea
          id={textId}
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          className={`w-full rounded-md border border-oasis-slate bg-oasis-card p-3 ${focusRing}`}
        />
        <Button type="submit" variant="primary" disabled={text.trim() === ''}>
          {t.notes.add}
        </Button>
      </form>
    </section>
  );
}
