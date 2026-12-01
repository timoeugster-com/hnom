import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Button, StatusBadge, focusRing } from '../../components/ui';
import { getLegalConstant, type LegalConstant } from '../../data/legalConstants';
import { DIRECTORY_ENTRIES, DIRECTORY_TIERS } from '../../data/rightsContent';
import { useT } from '../../i18n';
import { constantLabel, constantShort } from '../../lib/legal';
import { useSession } from '../../state/session';
import type { LanguageCode } from '../../types/schema';

/** Short line for a dial-number entry; without a short text, the rule after its "number:" prefix. */
function dialDescription(c: LegalConstant, lang: LanguageCode): string {
  if (c.shortEn) return constantShort(c, lang);
  const idx = c.valueOrRule.indexOf(':');
  return idx > 0 ? c.valueOrRule.slice(idx + 1).trim() : c.valueOrRule;
}

function DirectoryEntry({ c }: { c: LegalConstant }) {
  const { t, lang } = useT();
  return (
    <li className="rounded-md border border-oasis-line bg-oasis-card p-3" data-testid="directory-entry" data-entry={c.id}>
      <div data-legal-ref={c.id} className="flex flex-wrap items-center gap-2">
        <span className="font-semibold">{constantLabel(c, lang)}</span>
        <StatusBadge status={c.status} />
      </div>
      <div data-legal-ref={c.id} className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
        {c.dialNumber ? (
          <a
            href={`tel:${c.dialNumber}`}
            aria-label={t.chrome.callLabel(constantLabel(c, lang), c.dialNumber)}
            className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-oasis-slate bg-oasis-card px-3 text-lg font-semibold tabular-nums hover:bg-oasis-sand ${focusRing}`}
          >
            {c.dialNumber}
          </a>
        ) : (
          <span className="text-sm">{c.valueOrRule}</span>
        )}
        {c.dialNumber && <span className="text-sm">{dialDescription(c, lang)}</span>}
        {c.sourceUrl && (
          <a
            href={c.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-11 items-center text-sm underline underline-offset-4 ${focusRing}`}
          >
            {t.rights.directory.website}: {new URL(c.sourceUrl).host}
          </a>
        )}
      </div>
    </li>
  );
}

/**
 * Tiered support directory drawer. Keeps police/ambulance dispatch, the
 * victim-support line (violence counselling, not dispatch) and emotional
 * support + specialist services strictly apart (see DIRECTORY_ENTRIES).
 * z-30 keeps the Quick-exit bar (z-40) above it. Focus is trapped inside,
 * Escape closes it, and focus returns to the opener.
 */
export function SupportDirectory({ onClose }: { onClose: () => void }) {
  const { t } = useT();
  const { dispatch } = useSession();
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Start below the sticky Quick-exit header so the drawer's title and Close button are never hidden under it.
  const [top] = useState(() => Math.max(0, document.querySelector('header')?.getBoundingClientRect().bottom ?? 0));

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => {
      if (opener?.isConnected) opener.focus();
    };
  }, []);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key !== 'Tab' || !panelRef.current) return;
    const focusable = [...panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')];
    if (focusable.length === 0) return;
    const first = focusable[0]!;
    const last = focusable[focusable.length - 1]!;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex justify-end bg-oasis-ink/40" style={{ top }} onClick={onClose}>
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onKeyDown={onKeyDown}
        onClick={(e) => e.stopPropagation()}
        data-testid="support-directory"
        className="h-full w-full max-w-md overflow-y-auto border-l border-oasis-slate bg-oasis-paper p-5 shadow-lg"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-xl font-semibold">
            {t.rights.directory.title}
          </h2>
          <Button ref={closeRef} onClick={onClose}>
            {t.rights.directory.close}
          </Button>
        </div>
        <p className="mt-2 text-oasis-slate">{t.rights.directory.intro}</p>

        <div className="mt-4 rounded-lg border border-oasis-sage-700 bg-oasis-sage-100 p-4">
          <h3 className="font-semibold">{t.rights.directory.callPrepHeading}</h3>
          <p className="mt-1 text-sm">{t.rights.directory.callPrepBody}</p>
          <Button variant="primary" className="mt-3 w-full" onClick={() => dispatch({ type: 'openCallPrepCard' })}>
            {t.rights.directory.openCallPrep}
          </Button>
        </div>

        {DIRECTORY_TIERS.map((tier) => {
          const headingId = `directory-tier-${tier}`;
          return (
            <section key={tier} aria-labelledby={headingId} data-testid={`tier-${tier}`} className="mt-6">
              <h3 id={headingId} className="text-lg font-semibold">
                {t.rights.directory.tiers[tier].heading}
              </h3>
              <p className="mt-1 text-sm text-oasis-slate">{t.rights.directory.tiers[tier].intro}</p>
              <ul className="mt-3 space-y-3">
                {DIRECTORY_ENTRIES[tier].map((id) => (
                  <DirectoryEntry key={id} c={getLegalConstant(id)} />
                ))}
              </ul>
            </section>
          );
        })}
        <p className="mt-6 text-xs text-oasis-slate">{t.rights.directory.websiteNote}</p>
      </div>
    </div>
  );
}
