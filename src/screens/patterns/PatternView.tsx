import { useMemo, useState } from 'react';
import { CHANNEL_COLOR, HourChart, LineChart, STACK_ORDER, StackedBarChart } from '../../components/charts/PatternCharts';
import { Button, Card, ScreenHeading, SimulatedBadge } from '../../components/ui';
import { useT } from '../../i18n';
import { now } from '../../lib/clock';
import { formatShortDate } from '../../lib/format';
import { DAY_PARTS, channelTotals, dayPartCounts, eventsInWindow, hourOfDayCounts, weeklyCounts } from '../../lib/patterns';
import { useVault } from '../../state/session';
import { countedPatternEvents } from '../../state/vault';

export const PATTERN_WEEKS = 8;

/**
 * Objective counts and times only. Labelled Simulated / Demo.
 * No scores, percentages, ratings or interpretive labels anywhere.
 */
export function PatternView() {
  const { t, lang } = useT();
  const { vault } = useVault();
  const [showTable, setShowTable] = useState(false);

  const data = useMemo(() => {
    const at = now();
    const events = eventsInWindow(countedPatternEvents(vault), at, PATTERN_WEEKS);
    const weeks = weeklyCounts(events, at, PATTERN_WEEKS);
    return {
      weeks,
      total: events.length,
      hours: hourOfDayCounts(events),
      parts: dayPartCounts(events),
      channels: channelTotals(weeks),
    };
  }, [vault]);

  const presentChannels = STACK_ORDER.filter((c) => data.channels[c] > 0);
  const weekLabel = (start: Date) => formatShortDate(start, lang);
  const hourLabel = (h: number) => t.patterns.hourOf(String(h).padStart(2, '0'));
  const first = data.weeks[0]?.total ?? 0;
  const last = data.weeks[data.weeks.length - 1]?.total ?? 0;

  return (
    <div className="space-y-8" data-testid="pattern-view">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <ScreenHeading>{t.patterns.title}</ScreenHeading>
          <SimulatedBadge />
        </div>
        <p className="mt-2 text-oasis-slate">{t.patterns.intro}</p>
        <p className="mt-1 text-sm text-oasis-slate">{t.patterns.windowNote(PATTERN_WEEKS)}</p>
      </div>

      <Card>
        <p className="text-lg font-semibold" data-testid="pattern-total">
          {t.patterns.totalLine(data.total)}
        </p>
        <p className="mt-1 text-oasis-slate" data-testid="pattern-first-last">
          {t.patterns.firstLastWeek(first, last)}
        </p>
      </Card>

      <section aria-labelledby="pv-weekly" className="space-y-3">
        <h2 id="pv-weekly" className="text-lg font-semibold">
          {t.patterns.weeklyHeading}
        </h2>
        {presentChannels.length >= 2 && (
          <ul className="flex flex-wrap gap-4 text-sm" aria-label={t.patterns.weeklyHeading}>
            {presentChannels.map((c) => (
              <li key={c} className="flex items-center gap-2">
                <span aria-hidden="true" className="inline-block h-3 w-3 rounded-sm" style={{ background: CHANNEL_COLOR[c] }} />
                {t.patterns.channels[c]} ({data.channels[c]})
              </li>
            ))}
          </ul>
        )}
        <Card>
          <StackedBarChart
            title={t.patterns.weeklyHeading}
            channelLabel={(c) => t.patterns.channels[c]}
            data={data.weeks.map((w) => ({
              label: weekLabel(w.start),
              segments: STACK_ORDER.map((c) => ({ channel: c, value: w.byChannel[c] })),
            }))}
          />
        </Card>
      </section>

      <section aria-labelledby="pv-line" className="space-y-3">
        <h2 id="pv-line" className="text-lg font-semibold">
          {t.patterns.weeklyTotalHeading}
        </h2>
        <Card>
          <LineChart
            title={t.patterns.weeklyTotalHeading}
            points={data.weeks.map((w) => ({ label: weekLabel(w.start), value: w.total }))}
          />
        </Card>
      </section>

      <section aria-labelledby="pv-hours" className="space-y-3">
        <h2 id="pv-hours" className="text-lg font-semibold">
          {t.patterns.hourHeading}
        </h2>
        <Card>
          <HourChart title={t.patterns.hourHeading} counts={data.hours} hourLabel={hourLabel} />
        </Card>
        <h3 className="font-semibold">{t.patterns.dayPartHeading}</h3>
        <ul className="grid gap-2 sm:grid-cols-4" data-testid="day-parts">
          {DAY_PARTS.map((p) => (
            <li key={p} className="rounded-md border border-oasis-line bg-oasis-card p-3">
              <span className="block text-sm text-oasis-slate">{t.patterns.dayParts[p]}</span>
              <span className="block text-2xl font-semibold tabular-nums" data-part={p}>
                {data.parts[p]}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <Button aria-expanded={showTable} onClick={() => setShowTable((s) => !s)}>
          {showTable ? t.patterns.hideTable : t.patterns.showTable}
        </Button>
        {showTable && (
          <table className="w-full text-left text-sm" data-testid="pattern-table">
            <caption className="sr-only">{t.patterns.weeklyHeading}</caption>
            <thead>
              <tr className="border-b border-oasis-line">
                <th scope="col" className="py-2">
                  {t.patterns.periodHeader}
                </th>
                {presentChannels.map((c) => (
                  <th key={c} scope="col" className="py-2">
                    {t.patterns.channels[c]}
                  </th>
                ))}
                <th scope="col" className="py-2">
                  {t.patterns.countHeader}
                </th>
              </tr>
            </thead>
            <tbody>
              {data.weeks.map((w) => (
                <tr key={w.start.toISOString()} className="border-b border-oasis-line">
                  <th scope="row" className="py-2 font-normal">
                    {t.patterns.weekOf(weekLabel(w.start))}
                  </th>
                  {presentChannels.map((c) => (
                    <td key={c} className="py-2 tabular-nums">
                      {w.byChannel[c]}
                    </td>
                  ))}
                  <td className="py-2 font-semibold tabular-nums">{w.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
