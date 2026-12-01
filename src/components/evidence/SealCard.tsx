import { useT } from '../../i18n';
import { formatDateTime } from '../../lib/format';
import type { SimulatedSeal } from '../../types/schema';
import { SimulatedBadge } from '../ui';

/** Simulated ZertES/eIDAS-style seal. Always badged, always scoped to upload time. */
export function SealCard({ seal }: { seal: SimulatedSeal }) {
  const { t, lang } = useT();
  return (
    <section
      aria-label={t.seal.title}
      data-testid="simulated-seal"
      className="rounded-md border border-dashed border-oasis-sage-700 bg-oasis-sage-100/50 p-3 text-sm"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-semibold text-oasis-sage-900">{t.seal.title}</span>
        <SimulatedBadge />
      </div>
      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
        <dt className="text-oasis-slate">{t.seal.sealedAt}</dt>
        <dd>{formatDateTime(seal.sealedAt, lang)}</dd>
        <dt className="text-oasis-slate">{t.seal.fingerprint}</dt>
        <dd className="break-all font-mono text-xs">{seal.demoHash}</dd>
      </dl>
      <p className="mt-2 text-oasis-slate">{t.seal.disclaimer}</p>
    </section>
  );
}
