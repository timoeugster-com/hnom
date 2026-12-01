import { buildPersonaVault } from '../data/demoPersonas';
import { TEST_NOW } from '../test/appHarness';
import { dayPartCounts, eventsInWindow, hourOfDayCounts, weeklyCounts } from './patterns';

describe('pattern counts', () => {
  const { patternEvents } = buildPersonaVault('A', TEST_NOW);

  it('places every persona A background event inside the 8-week window', () => {
    expect(eventsInWindow(patternEvents, TEST_NOW, 8)).toHaveLength(patternEvents.length);
    const weeks = weeklyCounts(patternEvents, TEST_NOW, 8);
    expect(weeks.reduce((s, w) => s + w.total, 0)).toBe(patternEvents.length);
  });

  it('persona A weekly totals rise from the oldest to the most recent week', () => {
    const totals = weeklyCounts(patternEvents, TEST_NOW, 8).map((w) => w.total);
    expect(totals).toEqual([3, 4, 6, 8, 11, 14, 18, 23]);
    for (let i = 1; i < totals.length; i += 1) expect(totals[i]!).toBeGreaterThanOrEqual(totals[i - 1]!);
  });

  it('persona A has its largest cluster at night (22:00–06:00)', () => {
    const parts = dayPartCounts(patternEvents);
    expect(parts.Night).toBeGreaterThan(parts.Morning);
    expect(parts.Night).toBeGreaterThan(parts.Afternoon);
    expect(parts.Night).toBeGreaterThan(parts.Evening);
    expect(hourOfDayCounts(patternEvents).reduce((a, b) => a + b, 0)).toBe(patternEvents.length);
  });

  it('is deterministic', () => {
    expect(buildPersonaVault('A', TEST_NOW).patternEvents).toEqual(patternEvents);
  });

  it('ignores future events', () => {
    const future = [{ id: 'f', occurredAt: new Date(TEST_NOW.getTime() + 60_000).toISOString(), channel: 'Call' as const }];
    expect(weeklyCounts(future, TEST_NOW).every((w) => w.total === 0)).toBe(true);
  });
});
