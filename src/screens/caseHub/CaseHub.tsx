import { useRef, useState, type KeyboardEvent } from 'react';
import { ScreenHeading, SimulatedBadge, StubBadge, focusRing } from '../../components/ui';
import { useT } from '../../i18n';
import { CASE_HUB_SECTIONS, type CaseHubSection } from '../../i18n/en';
import { AgencyPanel } from './AgencyPanel';
import { CoParentingPanel } from './CoParentingPanel';
import { MaintenancePanel } from './MaintenancePanel';

export const CASE_HUB_PANEL_ID = 'case-hub-panel';
const tabId = (s: CaseHubSection) => `case-hub-tab-${s}`;

/** Case Hub (Agencies & Orders) is a simulated demo; the two trackers are Phase 2 stubs. */
const IS_PHASE_2_STUB: Readonly<Record<CaseHubSection, boolean>> = {
  agencies: false,
  coParenting: true,
  maintenance: true,
};

/**
 * Post-separation companion (Pass 4): three clickable stubs behind an
 * accessible tablist. Section choice is local React state: no URL, no history.
 */
export function CaseHub() {
  const { t } = useT();
  const [section, setSection] = useState<CaseHubSection>('agencies');
  const refs = useRef<Partial<Record<CaseHubSection, HTMLButtonElement | null>>>({});

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const i = CASE_HUB_SECTIONS.indexOf(section);
    const n = CASE_HUB_SECTIONS.length;
    const next =
      e.key === 'ArrowRight' || e.key === 'ArrowDown'
        ? (i + 1) % n
        : e.key === 'ArrowLeft' || e.key === 'ArrowUp'
          ? (i - 1 + n) % n
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? n - 1
              : null;
    if (next === null) return;
    e.preventDefault();
    const s = CASE_HUB_SECTIONS[next]!;
    setSection(s);
    refs.current[s]?.focus();
  }

  return (
    <div className="space-y-6" data-testid="case-hub">
      <div>
        <SimulatedBadge />
        <div className="mt-2">
          <ScreenHeading>{t.caseHub.title}</ScreenHeading>
        </div>
        <p className="mt-2 text-oasis-slate">{t.caseHub.intro}</p>
      </div>

      <div role="tablist" aria-label={t.caseHub.sectionsLabel} onKeyDown={onKeyDown} className="grid gap-2 sm:grid-cols-3">
        {CASE_HUB_SECTIONS.map((s) => {
          const selected = s === section;
          return (
            <button
              key={s}
              ref={(el) => {
                refs.current[s] = el;
              }}
              id={tabId(s)}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={CASE_HUB_PANEL_ID}
              tabIndex={selected ? 0 : -1}
              onClick={() => setSection(s)}
              data-testid={`case-hub-tab-${s}`}
              className={`min-h-11 rounded-lg border p-3 text-left ${focusRing} ${
                selected
                  ? 'border-oasis-sage-700 bg-oasis-sage-100 ring-2 ring-oasis-sage-700'
                  : 'border-oasis-line bg-oasis-card hover:bg-oasis-sand'
              }`}
            >
              <span className="block font-semibold">{t.caseHub.sections[s].title}</span>
              <span className="mt-1 block">{IS_PHASE_2_STUB[s] ? <StubBadge /> : <SimulatedBadge />}</span>
              <span className="mt-1 block text-sm text-oasis-slate">{t.caseHub.sections[s].hint}</span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id={CASE_HUB_PANEL_ID} aria-labelledby={tabId(section)} data-testid={`case-hub-panel-${section}`}>
        {section === 'agencies' && <AgencyPanel />}
        {section === 'coParenting' && <CoParentingPanel />}
        {section === 'maintenance' && <MaintenancePanel />}
      </div>
    </div>
  );
}
