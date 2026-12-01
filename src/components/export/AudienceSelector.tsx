import { useRef, type KeyboardEvent } from 'react';
import { useT } from '../../i18n';
import { EXPORT_AUDIENCES, type ExportAudience } from '../../types/schema';
import { focusRing } from '../ui';
import { EXPORT_PROFILES } from '../../lib/dossier';

export const PANEL_ID = 'export-audience-panel';
export const tabId = (a: ExportAudience) => `export-tab-${a}`;

/** Audience cards as an accessible tablist (arrow keys, Home/End). */
export function AudienceSelector({ value, onChange }: { value: ExportAudience; onChange: (a: ExportAudience) => void }) {
  const { t } = useT();
  const refs = useRef<Partial<Record<ExportAudience, HTMLButtonElement | null>>>({});

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const i = EXPORT_AUDIENCES.indexOf(value);
    const last = EXPORT_AUDIENCES.length - 1;
    const next =
      e.key === 'ArrowRight' || e.key === 'ArrowDown'
        ? (i + 1) % EXPORT_AUDIENCES.length
        : e.key === 'ArrowLeft' || e.key === 'ArrowUp'
          ? (i - 1 + EXPORT_AUDIENCES.length) % EXPORT_AUDIENCES.length
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    const a = EXPORT_AUDIENCES[next]!;
    onChange(a);
    refs.current[a]?.focus();
  }

  return (
    <div
      role="tablist"
      aria-label={t.export.selectorLabel}
      onKeyDown={onKeyDown}
      className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3"
      data-print-hide
    >
      {EXPORT_AUDIENCES.map((a) => {
        const selected = a === value;
        const stub = EXPORT_PROFILES[a].isStub;
        return (
          <button
            key={a}
            ref={(el) => {
              refs.current[a] = el;
            }}
            id={tabId(a)}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={PANEL_ID}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(a)}
            className={`min-h-11 rounded-lg border p-3 text-left ${focusRing} ${
              selected
                ? 'border-oasis-sage-700 bg-oasis-sage-100 ring-2 ring-oasis-sage-700'
                : `bg-oasis-card hover:bg-oasis-sand ${stub ? 'border-dashed border-oasis-slate' : 'border-oasis-line'}`
            }`}
          >
            <span className="flex flex-wrap items-center gap-2 font-semibold">
              {t.labels.exportAudience[a]}
              {stub && (
                <span className="rounded border border-dashed border-oasis-slate px-1.5 py-0.5 text-xs font-normal text-oasis-slate">
                  {t.export.futurePhase}
                </span>
              )}
            </span>
            <span className="mt-1 block text-sm text-oasis-slate">{t.export.audienceHints[a]}</span>
          </button>
        );
      })}
    </div>
  );
}
