/**
 * Simulated content for items captured during a demo session. No real file,
 * camera or microphone is ever accessed: capture only creates these placeholders.
 */
import type { CaptureInput, EvidenceKind, EvidenceOriginal, Localized } from '../types/schema';

export const CAPTURE_KIND: Readonly<Record<CaptureInput, EvidenceKind>> = {
  ScreenshotOrFile: 'File',
  VoiceMemo: 'Voice',
  QuickText: 'Text',
};

export function simulatedOriginal(input: CaptureInput, stamp: string, text?: string): EvidenceOriginal {
  switch (input) {
    case 'ScreenshotOrFile':
      return { fileName: `screenshot_demo_${stamp}.png`, mimeType: 'image/png', textContent: 'Simulated screenshot.' };
    case 'VoiceMemo':
      return { fileName: `voice_memo_demo_${stamp}.m4a`, mimeType: 'audio/mp4', textContent: 'Simulated voice memo.' };
    case 'QuickText':
      return { textContent: text && text.trim() !== '' ? text.trim() : 'Simulated quick note.' };
  }
}

export const SIMULATED_SUMMARY: Readonly<Record<CaptureInput, Localized>> = {
  ScreenshotOrFile: {
    en: 'Simulated screenshot captured in this session.',
    de: 'Simulierter Screenshot, in dieser Sitzung erfasst.',
  },
  VoiceMemo: {
    en: 'Simulated voice memo captured in this session.',
    de: 'Simuliertes Sprachmemo, in dieser Sitzung erfasst.',
  },
  QuickText: {
    en: 'Quick note captured in this session.',
    de: 'Kurznotiz, in dieser Sitzung erfasst.',
  },
};
