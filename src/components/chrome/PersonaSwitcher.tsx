import { useId } from 'react';
import { PERSONA_IDS } from '../../data/demoPersonas';
import { useT } from '../../i18n';
import { useVault } from '../../state/session';
import { vaultActions } from '../../state/vault';
import { focusRing } from '../ui';

/** Subtle demo-only switch between the two fictional personas. In memory only. */
export function PersonaSwitcher() {
  const { t } = useT();
  const { vault, dispatchVault } = useVault();
  const noteId = useId();
  return (
    <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
      <div role="group" aria-label={t.persona.groupLabel} aria-describedby={noteId} className="flex flex-wrap gap-1">
        <span className="self-center text-xs text-oasis-slate">{t.persona.groupLabel}:</span>
        {PERSONA_IDS.map((id) => {
          const active = vault.personaId === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              title={t.persona.descriptions[id]}
              onClick={() => {
                if (!active) dispatchVault(vaultActions.switchPersona(id));
              }}
              className={`min-h-11 rounded px-2 text-xs ${focusRing} ${
                active ? 'bg-oasis-sage-700 font-semibold text-white' : 'bg-oasis-card text-oasis-ink hover:bg-oasis-sand'
              }`}
            >
              {t.persona.names[id]}
            </button>
          );
        })}
      </div>
      <span id={noteId} className="sr-only">
        {t.persona.switchNote}
      </span>
    </div>
  );
}
