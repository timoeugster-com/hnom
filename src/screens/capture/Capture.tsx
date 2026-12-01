import { useId, useState } from 'react';
import { EasyText } from '../../components/EasyLanguage';
import { VoiceRecordingWarning } from '../../components/evidence/VoiceRecordingWarning';
import { Button, Card, ScreenHeading, SimulatedBadge, focusRing } from '../../components/ui';
import { useT } from '../../i18n';
import { useDisplayPrefs } from '../../state/displayPrefs';
import { useVault } from '../../state/session';
import { vaultActions } from '../../state/vault';
import { CAPTURE_CATEGORIES, CAPTURE_INPUTS, type CaptureCategory, type CaptureInput } from '../../types/schema';

/**
 * 15-second "Dump & Close": (1) input, (2) one category pill, (3) Seal & Close.
 * No required prose, no timestamp editing. Voice adds the mandatory
 * covert-recording warning (AUDIO_BAN_179TER) before the input is accepted.
 */
export function Capture() {
  const { t } = useT();
  const { dispatchVault } = useVault();
  const { easyLanguage } = useDisplayPrefs();
  /** Sample easy-language copy; marked so tests and reviewers can find it. */
  const easy = easyLanguage ? t.capture.easy : null;
  const easyMark = easy ? { 'data-easy-language-sample': '' } : {};
  const [input, setInput] = useState<CaptureInput | null>(null);
  const [category, setCategory] = useState<CaptureCategory | null>(null);
  const [voiceAcknowledged, setVoiceAcknowledged] = useState(false);
  const [warningOpen, setWarningOpen] = useState(false);
  const [text, setText] = useState('');
  const textId = useId();
  const hintId = useId();

  function chooseInput(next: CaptureInput) {
    if (next === 'VoiceMemo' && !voiceAcknowledged) {
      setWarningOpen(true);
      return;
    }
    setInput(next);
  }

  function seal() {
    if (!input || !category) return;
    dispatchVault(
      vaultActions.capture(input, category, {
        text: input === 'QuickText' ? text : undefined,
        voiceWarningAcknowledged: input === 'VoiceMemo' && voiceAcknowledged,
      }),
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <ScreenHeading>{t.capture.title}</ScreenHeading>
        <div className="mt-2" data-testid="capture-intro">
          <EasyText
            plain={<p className="text-oasis-slate">{t.capture.intro}</p>}
            easy={<p className="text-lg">{t.capture.easy.intro}</p>}
          />
        </div>
        <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-oasis-slate">
          <SimulatedBadge /> {t.capture.simulatedNote}
        </p>
      </div>

      <section aria-labelledby="capture-step-1">
        <h2 id="capture-step-1" className="text-lg font-semibold" {...easyMark}>
          1. {easy ? easy.step1 : t.capture.step1}
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {CAPTURE_INPUTS.map((code) => {
            const selected = input === code;
            return (
              <button
                key={code}
                type="button"
                aria-pressed={selected}
                onClick={() => chooseInput(code)}
                className={`min-h-24 rounded-lg border p-4 text-left ${focusRing} ${
                  selected
                    ? 'border-oasis-sage-700 bg-oasis-sage-100'
                    : 'border-oasis-line bg-oasis-card hover:bg-oasis-sand'
                }`}
              >
                <span className="block font-semibold">{t.capture.inputs[code].title}</span>
                <span className="mt-1 block text-sm text-oasis-slate" {...easyMark}>
                  {easy ? easy.inputs[code] : t.capture.inputs[code].body}
                </span>
              </button>
            );
          })}
        </div>
        {input === 'QuickText' && (
          <div className="mt-4">
            <label htmlFor={textId} className="block text-sm font-medium">
              {t.capture.quickTextLabel}
            </label>
            <textarea
              id={textId}
              aria-describedby={hintId}
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={2}
              maxLength={280}
              className={`mt-1 w-full rounded-md border border-oasis-slate bg-oasis-card p-3 ${focusRing}`}
            />
            <p id={hintId} className="text-sm text-oasis-slate">
              {t.capture.quickTextHint}
            </p>
          </div>
        )}
      </section>

      <section aria-labelledby="capture-step-2">
        <h2 id="capture-step-2" className="text-lg font-semibold" {...easyMark}>
          2. {easy ? easy.step2 : t.capture.step2}
        </h2>
        <div role="group" aria-labelledby="capture-step-2" className="mt-3 flex flex-wrap gap-2">
          {CAPTURE_CATEGORIES.map((code) => {
            const selected = category === code;
            return (
              <button
                key={code}
                type="button"
                aria-pressed={selected}
                onClick={() => setCategory(code)}
                className={`min-h-11 rounded-full border px-4 text-sm ${focusRing} ${
                  selected
                    ? 'border-oasis-sage-700 bg-oasis-sage-700 text-white'
                    : 'border-oasis-slate bg-oasis-card text-oasis-ink hover:bg-oasis-sand'
                }`}
              >
                {t.labels.captureCategory[code]}
              </button>
            );
          })}
        </div>
      </section>

      <Card>
        <h2 className="text-lg font-semibold" {...easyMark}>
          3. {easy ? easy.step3 : t.capture.step3}
        </h2>
        <Button variant="primary" className="mt-3 w-full sm:w-auto" disabled={!input || !category} onClick={seal}>
          {t.capture.sealAndClose}
        </Button>
      </Card>

      {warningOpen && (
        <VoiceRecordingWarning
          onCancel={() => setWarningOpen(false)}
          onConfirm={() => {
            setVoiceAcknowledged(true);
            setWarningOpen(false);
            setInput('VoiceMemo');
          }}
        />
      )}
    </div>
  );
}
