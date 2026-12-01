import { useId, useState } from 'react';
import { BilingualViewer } from '../../components/evidence/BilingualViewer';
import { MediaPreview } from '../../components/evidence/MediaPreview';
import { Button, Card, focusRing } from '../../components/ui';
import { useT } from '../../i18n';
import { formatDateTime } from '../../lib/format';
import { useVault } from '../../state/session';
import { vaultActions } from '../../state/vault';
import { TRIAGE_DECISIONS, type TriageDecision } from '../../types/schema';

export const TRIAGE_SESSION_SIZE = 5;

/**
 * A calm, bounded sorting session over a fixed snapshot of Raw Inbox items.
 * "Stop for now" is always available; nothing is required.
 */
export function TriageSession({ itemIds, onClose }: { itemIds: readonly string[]; onClose: () => void }) {
  const { t, lang } = useT();
  const { vault, dispatchVault } = useVault();
  const [index, setIndex] = useState(0);
  const [facts, setFacts] = useState('');
  const [impact, setImpact] = useState('');
  const factsId = useId();
  const impactId = useId();
  const headingId = useId();

  const total = itemIds.length;
  const item = vault.items.find((i) => i.id === itemIds[index]);

  if (!item || index >= total) {
    return (
      <Card className="bg-oasis-sage-100">
        <h2 className="text-lg font-semibold text-oasis-sage-900">{t.triage.doneTitle}</h2>
        <p className="mt-1">{t.triage.doneBody}</p>
        <Button className="mt-4" onClick={onClose}>
          {t.triage.backToVault}
        </Button>
      </Card>
    );
  }

  function decide(decision: TriageDecision) {
    if (!item) return;
    dispatchVault(
      vaultActions.triage(
        item.id,
        decision,
        decision === 'IncludeInDossier'
          ? [
              { kind: 'ObjectiveFacts', text: facts },
              { kind: 'DailyLifeImpact', text: impact },
            ]
          : [],
      ),
    );
    setFacts('');
    setImpact('');
    setIndex((i) => i + 1);
  }

  return (
    <section aria-labelledby={headingId} className="space-y-4" data-testid="triage-session">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id={headingId} className="text-lg font-semibold">
            {t.triage.title}
          </h2>
          <p className="text-sm text-oasis-slate">{t.triage.progress(index + 1, total)}</p>
        </div>
        <Button onClick={onClose}>{t.triage.stop}</Button>
      </div>

      <Card className="space-y-4">
        <p className="text-xs uppercase tracking-wide text-oasis-slate">
          {t.labels.captureCategory[item.category]} ·{' '}
          <time dateTime={item.capturedAt}>{formatDateTime(item.capturedAt, lang)}</time>
        </p>
        {item.summary && <p className="text-lg">{item.summary[lang]}</p>}
        <MediaPreview key={item.id} item={item} />
        <BilingualViewer item={item} />

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor={factsId} className="block text-sm font-medium">
              {t.triage.objectiveFactsLabel} <span className="font-normal text-oasis-slate">({t.triage.optional})</span>
            </label>
            <textarea
              id={factsId}
              value={facts}
              onChange={(e) => setFacts(e.target.value)}
              rows={2}
              className={`mt-1 w-full rounded-md border border-oasis-slate bg-oasis-card p-2 ${focusRing}`}
            />
          </div>
          <div>
            <label htmlFor={impactId} className="block text-sm font-medium">
              {t.triage.dailyLifeImpactLabel} <span className="font-normal text-oasis-slate">({t.triage.optional})</span>
            </label>
            <textarea
              id={impactId}
              value={impact}
              onChange={(e) => setImpact(e.target.value)}
              rows={2}
              className={`mt-1 w-full rounded-md border border-oasis-slate bg-oasis-card p-2 ${focusRing}`}
            />
          </div>
        </div>

        <div role="group" aria-label={t.triage.decisionsLabel} className="grid gap-2 sm:grid-cols-3">
          {TRIAGE_DECISIONS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => decide(d)}
              className={`min-h-11 rounded-md border p-3 text-left ${focusRing} ${
                d === 'IncludeInDossier'
                  ? 'border-oasis-sage-700 bg-oasis-sage-100 hover:bg-oasis-sage-300'
                  : 'border-oasis-slate bg-oasis-card hover:bg-oasis-sand'
              }`}
            >
              <span className="block font-semibold">{t.triage.decisions[d].title}</span>
              <span className="block text-sm text-oasis-slate">{t.triage.decisions[d].body}</span>
            </button>
          ))}
        </div>
      </Card>
    </section>
  );
}
