import { useState } from 'react';
import { LegalAnchorList } from '../../components/legal/LegalAnchorList';
import { StatusBadge, focusRing } from '../../components/ui';
import { getLegalConstant } from '../../data/legalConstants';
import { MYTH_ANCHORS, type MythId } from '../../data/rightsContent';
import { useT } from '../../i18n';
import type { VerificationStatus } from '../../types/schema';
import { useDialNumbers } from './PathwayCard';

/**
 * General-info "myth vs. what Swiss law generally says" card as a disclosure
 * accordion. The collapsed header shows the review status of every cited
 * source; the panel never states an individual legal verdict.
 */
export function MythCard({ id, index }: { id: MythId; index: number }) {
  const { t } = useT();
  const numbers = useDialNumbers();
  const [open, setOpen] = useState(false);
  const copy = t.rights.myths[id];
  const panelId = `myth-${id}-panel`;
  const buttonId = `myth-${id}-button`;
  const statuses = [
    ...new Set<VerificationStatus>(MYTH_ANCHORS[id].map((cid) => getLegalConstant(cid).status)),
  ];

  return (
    <li data-testid={`myth-${id}`} className="rounded-lg border border-oasis-line bg-oasis-card">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
          className={`flex min-h-11 w-full items-start justify-between gap-4 rounded-lg p-4 text-left hover:bg-oasis-sand ${focusRing}`}
        >
          <span>
            <span className="block text-xs font-semibold uppercase tracking-wide text-oasis-slate">
              {t.rights.mythLabel} {index + 1}
            </span>
            <span className="mt-1 block font-semibold">{copy.myth}</span>
          </span>
          <span aria-hidden="true" className="mt-1 text-xl leading-none text-oasis-slate">
            {open ? '−' : '+'}
          </span>
        </button>
      </h3>
      <div className="flex flex-wrap items-center gap-2 px-4 pb-3" data-testid="myth-statuses">
        <span className="text-xs text-oasis-slate">{t.rights.statusesLabel}:</span>
        {statuses.map((s) => (
          <StatusBadge key={s} status={s} />
        ))}
      </div>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!open}
        className="space-y-3 border-t border-oasis-line p-4"
        data-testid="myth-panel"
      >
        <h4 className="font-semibold text-oasis-sage-900">{t.rights.realityHeading}</h4>
        <p>{copy.reality(numbers)}</p>
        <LegalAnchorList constantIds={MYTH_ANCHORS[id]} />
        <p className="text-sm text-oasis-slate">{t.rights.askLawyer}</p>
      </div>
    </li>
  );
}
