/**
 * Single time seam for the demo. Fixtures are expressed relative to "now",
 * so tests pin the clock with `vi.setSystemTime(...)`.
 */
export function now(): Date {
  return new Date();
}

export const DAY_MS = 24 * 60 * 60 * 1000;
export const WEEK_MS = 7 * DAY_MS;

/** Media older than this renders blurred by default (Product Bible Block 6). */
export const BLUR_AFTER_DAYS = 30;

/** Whole days between `iso` and `reference` (positive when `iso` is in the past). */
export function daysBefore(iso: string, reference: Date): number {
  return Math.floor((reference.getTime() - new Date(iso).getTime()) / DAY_MS);
}

/** A local date-time `daysAgo` days before `reference`, at the given local hour/minute. */
export function atDaysAgo(reference: Date, daysAgo: number, hour: number, minute = 0): Date {
  const d = new Date(reference.getTime());
  d.setDate(d.getDate() - daysAgo);
  d.setHours(hour, minute, 0, 0);
  return d;
}
