/**
 * Objective counts for Pattern View. Counts and clock times only:
 * no weighting, no scoring, no interpretation of any kind.
 */
import { CONTACT_CHANNELS, type ContactChannel, type PatternEvent } from '../types/schema';
import { WEEK_MS } from './clock';

export interface WeekCount {
  /** Start of the 7-day window (inclusive). */
  readonly start: Date;
  readonly total: number;
  readonly byChannel: Readonly<Record<ContactChannel, number>>;
}

function emptyChannels(): Record<ContactChannel, number> {
  return Object.fromEntries(CONTACT_CHANNELS.map((c) => [c, 0])) as Record<ContactChannel, number>;
}

/** Rolling 7-day windows ending at `now`, oldest first. Future events are ignored. */
export function weeklyCounts(events: readonly PatternEvent[], now: Date, weeks = 8): WeekCount[] {
  const buckets = Array.from({ length: weeks }, (_, i) => ({
    start: new Date(now.getTime() - (weeks - i) * WEEK_MS),
    total: 0,
    byChannel: emptyChannels(),
  }));
  for (const e of events) {
    const age = now.getTime() - new Date(e.occurredAt).getTime();
    if (age < 0) continue;
    const weeksAgo = Math.floor(age / WEEK_MS);
    const bucket = buckets[weeks - 1 - weeksAgo];
    if (!bucket) continue;
    bucket.total += 1;
    bucket.byChannel[e.channel] += 1;
  }
  return buckets;
}

/** Events in each local hour of the day, index 0–23. */
export function hourOfDayCounts(events: readonly PatternEvent[]): number[] {
  const hours = Array.from({ length: 24 }, () => 0);
  for (const e of events) {
    const h = new Date(e.occurredAt).getHours();
    hours[h] = (hours[h] ?? 0) + 1;
  }
  return hours;
}

export const DAY_PARTS = ['Morning', 'Afternoon', 'Evening', 'Night'] as const;
export type DayPart = (typeof DAY_PARTS)[number];

/** Local-hour ranges: [from, to) with Night wrapping midnight. */
export const DAY_PART_HOURS: Readonly<Record<DayPart, readonly [number, number]>> = {
  Morning: [6, 12],
  Afternoon: [12, 18],
  Evening: [18, 22],
  Night: [22, 6],
};

export function dayPartOf(hour: number): DayPart {
  if (hour >= 6 && hour < 12) return 'Morning';
  if (hour >= 12 && hour < 18) return 'Afternoon';
  if (hour >= 18 && hour < 22) return 'Evening';
  return 'Night';
}

export function dayPartCounts(events: readonly PatternEvent[]): Record<DayPart, number> {
  const counts: Record<DayPart, number> = { Morning: 0, Afternoon: 0, Evening: 0, Night: 0 };
  for (const e of events) counts[dayPartOf(new Date(e.occurredAt).getHours())] += 1;
  return counts;
}

export function channelTotals(weeks: readonly WeekCount[]): Record<ContactChannel, number> {
  const totals = emptyChannels();
  for (const w of weeks) for (const c of CONTACT_CHANNELS) totals[c] += w.byChannel[c];
  return totals;
}

/** Only events inside the shown window, so every number on screen adds up. */
export function eventsInWindow(events: readonly PatternEvent[], now: Date, weeks = 8): PatternEvent[] {
  const from = now.getTime() - weeks * WEEK_MS;
  return events.filter((e) => {
    const t = new Date(e.occurredAt).getTime();
    return t > from && t <= now.getTime();
  });
}
