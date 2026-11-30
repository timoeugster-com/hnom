/**
 * Fictional Oasis Home content for Pass 1. Codes only: copy lives in i18n.
 * Pass 2 may fold these into src/data/demoPersonas.ts.
 */
import type { CaptureCategory } from '../types/schema';
import type { LegalConstantId } from './legalConstants';

export const DEMO_ACTIVITY_CODES = ['messageLogged', 'handoverNote', 'letterFiled'] as const;
export type DemoActivityCode = (typeof DEMO_ACTIVITY_CODES)[number];

export interface DemoActivity {
  readonly code: DemoActivityCode;
  readonly category: CaptureCategory;
}

/** Potentially distressing items: hidden while Quiet Mode is on. */
export const DEMO_ACTIVITY: readonly DemoActivity[] = [
  { code: 'messageLogged', category: 'MessageOrContact' },
  { code: 'handoverNote', category: 'ChildOrHandover' },
  { code: 'letterFiled', category: 'AuthorityOrOrder' },
];

export const DEMO_REMINDER_CODES = ['complaintWindow', 'counsellingAppointment'] as const;
export type DemoReminderCode = (typeof DEMO_REMINDER_CODES)[number];

export interface DemoReminder {
  readonly code: DemoReminderCode;
  /** Legal constants cited (rendered with their status badges). */
  readonly constantIds: readonly LegalConstantId[];
}

/** In-app reminders. Always visible, also in Quiet Mode. Never a countdown. */
export const DEMO_REMINDERS: readonly DemoReminder[] = [
  { code: 'complaintWindow', constantIds: ['STALKING_STATUTE', 'ANTRAGSDELIKTE_3_MONTH_WINDOW'] },
  { code: 'counsellingAppointment', constantIds: [] },
];
