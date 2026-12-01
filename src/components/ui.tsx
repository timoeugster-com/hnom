import { useEffect, useRef, type ComponentPropsWithRef, type ReactNode } from 'react';
import type { LegalConstant } from '../data/legalConstants';
import { useT } from '../i18n';
import { constantLabel } from '../lib/legal';
import type { VerificationStatus } from '../types/schema';

const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oasis-sage-700';

type Variant = 'primary' | 'secondary' | 'quiet';
const VARIANTS: Record<Variant, string> = {
  primary: 'bg-oasis-sage-700 text-white hover:bg-oasis-sage-900 disabled:bg-oasis-sage-300 disabled:text-oasis-ink',
  secondary: 'border border-oasis-slate bg-oasis-card text-oasis-ink hover:bg-oasis-sand',
  quiet: 'text-oasis-slate underline underline-offset-4 hover:text-oasis-ink',
};

export function Button({
  variant = 'secondary',
  className = '',
  ...props
}: ComponentPropsWithRef<'button'> & { variant?: Variant }) {
  return (
    <button
      type="button"
      {...props}
      className={`min-h-11 min-w-11 rounded-md px-4 py-2 text-base disabled:cursor-not-allowed ${VARIANTS[variant]} ${FOCUS} ${className}`}
    />
  );
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-lg border border-oasis-line bg-oasis-card p-5 ${className}`}>{children}</div>;
}

/**
 * Screen title. Receives focus when the screen mounts so screen readers
 * announce state-based navigation (there is no route change to announce).
 */
export function ScreenHeading({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  return (
    <h1 ref={ref} tabIndex={-1} className={`text-2xl font-semibold text-oasis-ink ${FOCUS}`}>
      {children}
    </h1>
  );
}

/** "Simulated / Demo" badge for every simulated feature. */
export function SimulatedBadge() {
  const { t } = useT();
  return (
    <span className="inline-block rounded bg-oasis-sage-100 px-2 py-0.5 text-xs font-semibold text-oasis-sage-900">
      {t.common.demoBadge}
    </span>
  );
}

/** "Phase 2 Stub" badge for clickable-only previews of later product phases. */
export function StubBadge() {
  const { t } = useT();
  return (
    <span className="inline-block rounded border border-dashed border-oasis-slate px-2 py-0.5 text-xs font-normal text-oasis-slate">
      {t.caseHub.stubBadge}
    </span>
  );
}

const STATUS_STYLE: Record<VerificationStatus, string> = {
  verified: 'border-oasis-sage-700 text-oasis-sage-900',
  unverified: 'border-oasis-slate text-oasis-slate',
  'needs-lawyer': 'border-oasis-slate border-dashed text-oasis-slate',
};

/** Verification badge for a legal constant. Calm tones only. */
export function StatusBadge({ status }: { status: VerificationStatus }) {
  const { t } = useT();
  return (
    <span
      data-status={status}
      className={`inline-block whitespace-nowrap rounded border px-1.5 py-0.5 text-xs ${STATUS_STYLE[status]}`}
    >
      {t.labels.verificationStatus[status]}
    </span>
  );
}

/** A cited legal constant: localized label plus its verification badge. */
export function LegalRef({ constant }: { constant: LegalConstant }) {
  const { lang } = useT();
  return (
    <span data-legal-ref={constant.id} className="inline-flex flex-wrap items-center gap-2 text-sm text-oasis-slate">
      <span>{constantLabel(constant, lang)}</span>
      <StatusBadge status={constant.status} />
    </span>
  );
}

/** Accessible on/off switch (role="switch"), at least 44 px tall. */
export function Switch({
  checked,
  onChange,
  label,
  describedBy,
  testId,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  describedBy?: string;
  testId?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      aria-describedby={describedBy}
      data-testid={testId}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-11 w-16 shrink-0 items-center rounded-full border border-oasis-slate transition-colors ${FOCUS} ${
        checked ? 'bg-oasis-sage-700' : 'bg-oasis-sand'
      }`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-8 w-8 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-7' : 'translate-x-1'}`}
      />
    </button>
  );
}

export const focusRing = FOCUS;
