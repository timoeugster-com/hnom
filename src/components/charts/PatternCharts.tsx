/**
 * Small inline-SVG charts for Pattern View. No chart library, no CDN.
 * Marks show counts only. Every chart has a text alternative (table / list).
 *
 * Channel colours: validated with the dataviz palette checker (light surface,
 * adjacent-pair CVD + normal-vision checks pass in STACK_ORDER).
 */
import type { ContactChannel } from '../../types/schema';

export const STACK_ORDER: readonly ContactChannel[] = ['VoiceMessage', 'Message', 'Call', 'HandoverChange'];

export const CHANNEL_COLOR: Readonly<Record<ContactChannel, string>> = {
  VoiceMessage: '#3f8a50',
  Message: '#3b6ea8',
  Call: '#c07a1e',
  HandoverChange: '#8a4f9e',
};

const INK_MUTED = '#4a5866';
const GRID = '#d9d4c9';

/** Rect with only the top corners rounded (data end), anchored to the baseline. */
function topRoundedBar(x: number, y: number, w: number, h: number, r: number): string {
  const rr = Math.min(r, h, w / 2);
  return `M${x},${y + h} V${y + rr} Q${x},${y} ${x + rr},${y} H${x + w - rr} Q${x + w},${y} ${x + w},${y + rr} V${y + h} Z`;
}

export interface StackedBarDatum {
  readonly label: string;
  readonly segments: readonly { channel: ContactChannel; value: number }[];
}

export function StackedBarChart({
  data,
  channelLabel,
  title,
}: {
  data: readonly StackedBarDatum[];
  channelLabel: (c: ContactChannel) => string;
  title: string;
}) {
  const W = 640;
  const H = 220;
  const pad = { top: 20, right: 8, bottom: 28, left: 28 };
  const innerW = W - pad.left - pad.right;
  const innerH = H - pad.top - pad.bottom;
  const max = Math.max(1, ...data.map((d) => d.segments.reduce((s, x) => s + x.value, 0)));
  const step = innerW / data.length;
  const barW = Math.min(44, step * 0.6);
  const y = (v: number) => (v / max) * innerH;
  const ticks = [0, Math.round(max / 2), max];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={title}>
      {ticks.map((tk) => {
        const ty = pad.top + innerH - y(tk);
        return (
          <g key={tk}>
            <line x1={pad.left} x2={W - pad.right} y1={ty} y2={ty} stroke={GRID} strokeWidth={1} />
            <text x={pad.left - 6} y={ty + 4} textAnchor="end" fontSize={11} fill={INK_MUTED}>
              {tk}
            </text>
          </g>
        );
      })}
      {data.map((d, i) => {
        const x = pad.left + i * step + (step - barW) / 2;
        const total = d.segments.reduce((s, seg) => s + seg.value, 0);
        let acc = 0;
        const visible = d.segments.filter((s) => s.value > 0);
        return (
          <g key={d.label} data-testid="week-bar" data-total={total}>
            <title>{`${d.label}: ${total} (${visible.map((s) => `${channelLabel(s.channel)} ${s.value}`).join(', ')})`}</title>
            {/* Hit target wider than the mark. */}
            <rect x={pad.left + i * step} y={pad.top} width={step} height={innerH} fill="transparent" />
            {visible.map((s, si) => {
              const h = y(s.value);
              const top = pad.top + innerH - y(acc) - h;
              acc += s.value;
              const isTop = si === visible.length - 1;
              // 2px surface gap between stacked segments.
              const gap = si > 0 ? 2 : 0;
              return isTop ? (
                <path key={s.channel} d={topRoundedBar(x, top, barW, Math.max(0, h - gap), 4)} fill={CHANNEL_COLOR[s.channel]} />
              ) : (
                <rect key={s.channel} x={x} y={top} width={barW} height={Math.max(0, h - gap)} fill={CHANNEL_COLOR[s.channel]} />
              );
            })}
            {(i === 0 || i === data.length - 1) && (
              <text x={x + barW / 2} y={pad.top + innerH - y(total) - 6} textAnchor="middle" fontSize={12} fontWeight={600} fill="#1f2a33">
                {total}
              </text>
            )}
            <text x={x + barW / 2} y={H - 8} textAnchor="middle" fontSize={11} fill={INK_MUTED}>
              {d.label}
            </text>
          </g>
        );
      })}
      <line x1={pad.left} x2={W - pad.right} y1={pad.top + innerH} y2={pad.top + innerH} stroke={INK_MUTED} strokeWidth={1} />
    </svg>
  );
}

export function LineChart({ points, title }: { points: readonly { label: string; value: number }[]; title: string }) {
  const W = 640;
  const H = 180;
  const pad = { top: 22, right: 32, bottom: 28, left: 32 };
  const innerW = W - pad.left - pad.right;
  const innerH = H - pad.top - pad.bottom;
  const max = Math.max(1, ...points.map((p) => p.value));
  const xAt = (i: number) => pad.left + (points.length === 1 ? innerW / 2 : (i / (points.length - 1)) * innerW);
  const yAt = (v: number) => pad.top + innerH - (v / max) * innerH;
  const d = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xAt(i)},${yAt(p.value)}`).join(' ');

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={title}>
      {[0, max].map((tk) => (
        <g key={tk}>
          <line x1={pad.left} x2={W - pad.right} y1={yAt(tk)} y2={yAt(tk)} stroke={GRID} strokeWidth={1} />
          <text x={pad.left - 6} y={yAt(tk) + 4} textAnchor="end" fontSize={11} fill={INK_MUTED}>
            {tk}
          </text>
        </g>
      ))}
      <path d={d} fill="none" stroke="#33452f" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
      {points.map((p, i) => (
        <g key={p.label}>
          <title>{`${p.label}: ${p.value}`}</title>
          <circle cx={xAt(i)} cy={yAt(p.value)} r={12} fill="transparent" />
          <circle cx={xAt(i)} cy={yAt(p.value)} r={4} fill="#33452f" stroke="#fffdf9" strokeWidth={2} />
          {(i === 0 || i === points.length - 1) && (
            <text x={xAt(i)} y={yAt(p.value) - 10} textAnchor="middle" fontSize={12} fontWeight={600} fill="#1f2a33">
              {p.value}
            </text>
          )}
          <text x={xAt(i)} y={H - 8} textAnchor="middle" fontSize={11} fill={INK_MUTED}>
            {p.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** 24 hourly bars; the 22:00–06:00 band is shaded so late hours are easy to find. */
export function HourChart({
  counts,
  title,
  hourLabel,
}: {
  counts: readonly number[];
  title: string;
  hourLabel: (h: number) => string;
}) {
  const W = 640;
  const H = 180;
  const pad = { top: 16, right: 8, bottom: 26, left: 28 };
  const innerW = W - pad.left - pad.right;
  const innerH = H - pad.top - pad.bottom;
  const max = Math.max(1, ...counts);
  const step = innerW / 24;
  const barW = step - 2; // 2px surface gap between adjacent bars
  const xAt = (h: number) => pad.left + h * step;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={title}>
      <rect x={xAt(22)} y={pad.top} width={step * 2} height={innerH} fill="#efe9dd" />
      <rect x={xAt(0)} y={pad.top} width={step * 6} height={innerH} fill="#efe9dd" />
      {counts.map((c, h) => {
        const bh = (c / max) * innerH;
        return (
          <g key={h} data-testid="hour-bar" data-hour={h} data-count={c}>
            <title>{`${hourLabel(h)}: ${c}`}</title>
            <rect x={xAt(h)} y={pad.top} width={step} height={innerH} fill="transparent" />
            {c > 0 && <path d={topRoundedBar(xAt(h) + 1, pad.top + innerH - bh, barW, bh, 4)} fill="#3b6ea8" />}
          </g>
        );
      })}
      {[0, 6, 12, 18].map((h) => (
        <text key={h} x={xAt(h) + 2} y={H - 8} fontSize={11} fill={INK_MUTED}>
          {hourLabel(h)}
        </text>
      ))}
      <line x1={pad.left} x2={W - pad.right} y1={pad.top + innerH} y2={pad.top + innerH} stroke={INK_MUTED} strokeWidth={1} />
      <text x={pad.left - 6} y={pad.top + 4} textAnchor="end" fontSize={11} fill={INK_MUTED}>
        {max}
      </text>
    </svg>
  );
}
