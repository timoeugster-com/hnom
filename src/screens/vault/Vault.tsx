import { useState } from 'react';
import { isBlurredByDefault } from '../../components/evidence/MediaPreview';
import { Button, Card, ScreenHeading, focusRing } from '../../components/ui';
import { useT } from '../../i18n';
import { formatDateTime } from '../../lib/format';
import { useVault } from '../../state/session';
import { itemsInStage } from '../../state/vault';
import type { EvidenceItem } from '../../types/schema';
import { EvidenceDetail } from './EvidenceDetail';
import { TRIAGE_SESSION_SIZE, TriageSession } from './TriageSession';

type Mode = { view: 'list' } | { view: 'detail'; id: string } | { view: 'triage'; ids: readonly string[] };

function ItemRow({ item, onOpen }: { item: EvidenceItem; onOpen: () => void }) {
  const { t, lang } = useT();
  const summary = item.summary?.[lang] ?? item.original.fileName ?? '';
  return (
    <li>
      <button
        type="button"
        onClick={onOpen}
        aria-label={t.vault.open(summary)}
        className={`w-full rounded-lg border border-oasis-line bg-oasis-card p-4 text-left hover:bg-oasis-sand ${focusRing}`}
      >
        <span className="block text-xs uppercase tracking-wide text-oasis-slate">
          {t.labels.captureCategory[item.category]} · {t.labels.evidenceKind[item.kind]} ·{' '}
          <time dateTime={item.capturedAt}>{formatDateTime(item.capturedAt, lang)}</time>
        </span>
        {/* Older media: list rows show the calm summary only, never a thumbnail. */}
        <span className="mt-1 block" data-older-media={isBlurredByDefault(item) ? 'true' : undefined}>
          {summary}
        </span>
      </button>
    </li>
  );
}

/** Two-stage vault: Raw Inbox (unreviewed) and Curated Timeline (chosen for the dossier). */
export function Vault() {
  const { t } = useT();
  const { vault } = useVault();
  const [mode, setMode] = useState<Mode>({ view: 'list' });

  const inbox = itemsInStage(vault, 'RawInbox');
  const curated = itemsInStage(vault, 'CuratedTimeline');
  const other = [...itemsInStage(vault, 'PatternOnly'), ...itemsInStage(vault, 'Archived')];

  if (mode.view === 'detail') {
    const item = vault.items.find((i) => i.id === mode.id);
    return (
      <div className="space-y-6">
        <ScreenHeading>{t.vault.detailHeading}</ScreenHeading>
        <Button onClick={() => setMode({ view: 'list' })}>{t.vault.back}</Button>
        {item && <EvidenceDetail item={item} />}
      </div>
    );
  }

  if (mode.view === 'triage') {
    return (
      <div className="space-y-6">
        <ScreenHeading>{t.vault.title}</ScreenHeading>
        <TriageSession itemIds={mode.ids} onClose={() => setMode({ view: 'list' })} />
      </div>
    );
  }

  const open = (id: string) => setMode({ view: 'detail', id });
  // Oldest first, so a session works through the backlog in order.
  const sessionIds = [...inbox].reverse().slice(0, TRIAGE_SESSION_SIZE).map((i) => i.id);

  return (
    <div className="space-y-8">
      <div>
        <ScreenHeading>{t.vault.title}</ScreenHeading>
        <p className="mt-2 text-oasis-slate">{t.vault.intro}</p>
      </div>

      <section aria-labelledby="vault-inbox" data-testid="raw-inbox">
        <h2 id="vault-inbox" className="text-lg font-semibold">
          {t.vault.rawInboxHeading}
        </h2>
        <p className="text-sm text-oasis-slate">{inbox.length === 0 ? t.vault.inboxEmpty : t.home.inboxWaiting(inbox.length)}</p>
        {inbox.length > 0 && (
          <Card className="mt-3 bg-oasis-sage-100">
            <Button variant="primary" onClick={() => setMode({ view: 'triage', ids: sessionIds })}>
              {t.vault.startTriage}
            </Button>
            <p className="mt-2 text-sm text-oasis-slate">{t.vault.triageNote(TRIAGE_SESSION_SIZE)}</p>
          </Card>
        )}
        <ul className="mt-3 space-y-2">
          {inbox.map((item) => (
            <ItemRow key={item.id} item={item} onOpen={() => open(item.id)} />
          ))}
        </ul>
      </section>

      <section aria-labelledby="vault-curated" data-testid="curated-timeline">
        <h2 id="vault-curated" className="text-lg font-semibold">
          {t.vault.curatedHeading}
        </h2>
        {curated.length === 0 && <p className="text-sm text-oasis-slate">{t.vault.curatedEmpty}</p>}
        <ol className="mt-3 space-y-2 border-l-2 border-oasis-sage-300 pl-4">
          {curated.map((item) => (
            <ItemRow key={item.id} item={item} onOpen={() => open(item.id)} />
          ))}
        </ol>
      </section>

      {other.length > 0 && (
        <details className="rounded-lg border border-oasis-line bg-oasis-card p-4" data-testid="other-items">
          <summary className={`min-h-11 cursor-pointer font-semibold ${focusRing}`}>
            {t.vault.otherHeading} ({other.length})
          </summary>
          <ul className="mt-3 space-y-2">
            {other.map((item) => (
              <ItemRow key={item.id} item={item} onOpen={() => open(item.id)} />
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
