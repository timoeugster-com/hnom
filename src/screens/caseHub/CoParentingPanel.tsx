import { useId, useState, type FormEvent } from 'react';
import { Button, Card, SimulatedBadge, StubBadge, focusRing } from '../../components/ui';
import {
  CO_PARENTING_ENTRY_TYPES,
  buildCoParentingLog,
  getPersona,
  type CoParentingEntryType,
} from '../../data/demoPersonas';
import { useT } from '../../i18n';
import { now } from '../../lib/clock';
import { formatDateTime } from '../../lib/format';
import { useVault } from '../../state/session';
import { vaultActions } from '../../state/vault';
import { DECISION_SCOPES, type DecisionScope } from '../../types/schema';
import { LegalRuleCard } from './LegalRuleCard';

/** Stub 2: co-parenting and everyday-care log with a neutral, in-memory entry form. */
export function CoParentingPanel() {
  const { t, lang } = useT();
  const { vault } = useVault();
  const copy = t.caseHub.coParenting;
  const persona = getPersona(vault.personaId);

  if (!persona.hasChildren) {
    return (
      <section aria-labelledby="coparenting-heading" className="space-y-3">
        <PanelHeading id="coparenting-heading" title={copy.heading} />
        <div data-testid="coparenting-empty">
          <Card className="bg-oasis-sage-100">
            <h3 className="font-semibold text-oasis-sage-900">{copy.emptyTitle}</h3>
            <p className="mt-1">{copy.emptyBody}</p>
          </Card>
        </div>
      </section>
    );
  }

  const fixtures = buildCoParentingLog(vault.personaId, now());
  const fixtureIds = new Set(fixtures.map((e) => e.id));
  const entries = [...fixtures, ...vault.coParentingAdded].sort((a, b) => b.occurredAt.localeCompare(a.occurredAt));

  return (
    <section aria-labelledby="coparenting-heading" className="space-y-6">
      <div>
        <PanelHeading id="coparenting-heading" title={copy.heading} />
        <p className="mt-1 text-sm text-oasis-slate">{copy.intro}</p>
      </div>

      <LegalRuleCard
        testId="everyday-care-card"
        heading={copy.everydayHeading}
        intro={copy.everydayIntro}
        constantIds={['COPARENT_DAILY', 'SUPERVISED_HANDOVERS']}
      />

      <CoParentingForm />

      <div className="space-y-3">
        <h3 className="font-semibold">{copy.entriesHeading}</h3>
        <ul className="space-y-3">
          {entries.map((e) => (
            <li key={e.id} data-testid="coparenting-entry">
              <Card>
                <p className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-wide text-oasis-slate">
                  <span>{t.labels.decisionScope[e.decisionScope]}</span>
                  <span aria-hidden="true">·</span>
                  <span data-testid="coparenting-entry-type">{t.labels.timelineEntryType[e.entryType]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="normal-case tracking-normal">{formatDateTime(e.occurredAt, lang)}</span>
                  {!fixtureIds.has(e.id) && (
                    <span className="rounded bg-oasis-sage-100 px-1.5 py-0.5 normal-case tracking-normal text-oasis-sage-900">
                      {copy.addedInSession}
                    </span>
                  )}
                </p>
                <p className="mt-2">{e.objectiveFacts}</p>
                {e.myResponse && (
                  <p className="mt-2 border-l-2 border-oasis-sage-300 pl-3 text-sm">
                    <span className="text-oasis-slate">{copy.myResponse}: </span>
                    {e.myResponse}
                  </p>
                )}
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function PanelHeading({ id, title }: { id: string; title: string }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <h2 id={id} className="text-lg font-semibold">
        {title}
      </h2>
      <StubBadge />
      <SimulatedBadge />
    </div>
  );
}

const FIELD = `mt-1 block w-full rounded-md border border-oasis-slate bg-oasis-card px-3 py-2 ${focusRing}`;

/** Inline disclosure form. Entries live in vault memory only and vanish on persona switch or "Delete everything". */
function CoParentingForm() {
  const { t } = useT();
  const { dispatchVault } = useVault();
  const copy = t.caseHub.coParenting;
  const uid = useId();
  const [open, setOpen] = useState(false);
  const [scope, setScope] = useState<DecisionScope>('Everyday');
  const [entryType, setEntryType] = useState<CoParentingEntryType>('ContextNote');
  const [facts, setFacts] = useState('');
  const [response, setResponse] = useState('');
  const [saved, setSaved] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (facts.trim() === '') return;
    dispatchVault(
      vaultActions.logCoParentingEvent({ decisionScope: scope, entryType, objectiveFacts: facts, myResponse: response }),
    );
    setFacts('');
    setResponse('');
    setSaved(true);
    setOpen(false);
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <Button
          aria-expanded={open}
          aria-controls={`${uid}-form`}
          onClick={() => {
            setOpen((o) => !o);
            setSaved(false);
          }}
        >
          {open ? copy.closeForm : copy.openForm}
        </Button>
        {saved && (
          <p role="status" className="rounded-md bg-oasis-sage-100 px-3 py-2 text-sm text-oasis-sage-900">
            {copy.savedStatus}
          </p>
        )}
      </div>

      {open && (
        <form id={`${uid}-form`} aria-label={copy.formHeading} onSubmit={onSubmit} data-testid="coparenting-form">
          <Card className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-semibold">{copy.formHeading}</h3>
              <SimulatedBadge />
            </div>
            <p className="text-sm text-oasis-slate">{copy.sessionOnly}</p>

            <fieldset>
              <legend className="text-sm font-semibold">{copy.scopeLabel}</legend>
              <div className="mt-1 flex flex-wrap gap-4">
                {DECISION_SCOPES.map((s) => (
                  <label key={s} className="inline-flex min-h-11 items-center gap-2">
                    <input
                      type="radio"
                      name={`${uid}-scope`}
                      value={s}
                      checked={scope === s}
                      onChange={() => setScope(s)}
                      className={focusRing}
                    />
                    {t.labels.decisionScope[s]}
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="block text-sm font-semibold">
              {copy.typeLabel}
              <select
                value={entryType}
                onChange={(e) => setEntryType(e.target.value as CoParentingEntryType)}
                className={`${FIELD} font-normal`}
              >
                {CO_PARENTING_ENTRY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {t.labels.timelineEntryType[type]}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-sm font-semibold">
              {copy.factsLabel}
              <span className="block font-normal text-oasis-slate">{copy.factsHint}</span>
              <textarea
                required
                rows={3}
                value={facts}
                onChange={(e) => setFacts(e.target.value)}
                className={`${FIELD} font-normal`}
              />
            </label>

            <label className="block text-sm font-semibold">
              {copy.responseLabel}
              <textarea
                rows={2}
                value={response}
                onChange={(e) => setResponse(e.target.value)}
                className={`${FIELD} font-normal`}
              />
            </label>

            <Button type="submit" variant="primary" disabled={facts.trim() === ''}>
              {copy.save}
            </Button>
          </Card>
        </form>
      )}
    </div>
  );
}
