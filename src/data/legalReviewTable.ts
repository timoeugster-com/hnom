/**
 * Pure renderer for docs/LEGAL_REVIEW_TABLE.md (no file system access here).
 * Used by scripts/generate-legal-table.ts and by the staleness test.
 * Output is deterministic: no timestamps, stable ordering.
 */
import type { VerificationStatus } from '../types/schema';
import { LEGAL_CATEGORIES, LEGAL_CONSTANTS, type LegalCategory, type LegalConstant } from './legalConstants';

const CATEGORY_TITLES: Record<LegalCategory, string> = {
  EmergencyNumber: 'Emergency numbers',
  Helpline: 'National helplines',
  SupportService: 'Zurich support services',
  Statute: 'Statutes and ordinances',
  GeneralRight: 'General rights statements shown to users',
  Deadline: 'Deadlines and time windows',
  FinancialThreshold: 'Financial thresholds and cost rules',
  OpenLegalQuestion: 'Open legal questions for the reviewer',
  Disclaimer: 'Export and dossier disclaimers',
};

const STATUS_TEXT: Record<VerificationStatus, string> = {
  verified: '✅ verified',
  unverified: '🔍 unverified',
  'needs-lawyer': '⚖️ needs lawyer',
};

/** Escape table-breaking characters and collapse newlines. */
function cell(value: string | null | undefined): string {
  if (value === null || value === undefined || value === '') return '—';
  return value.replace(/\r?\n/g, ' ').replace(/\|/g, '\\|').trim();
}

/** What the UI actually shows for this entry: dial number and short EN / DE lines. */
function shownInUi(entry: LegalConstant): string {
  const parts: string[] = [];
  if (entry.dialNumber) parts.push(`**${cell(entry.dialNumber)}**`);
  if (entry.shortEn) parts.push(cell(entry.shortEn));
  if (entry.shortDe) parts.push(`*${cell(entry.shortDe)}*`);
  return parts.length > 0 ? parts.join('<br>') : '—';
}

function row(entry: LegalConstant, index: number): string {
  const source = entry.sourceUrl ? `${entry.sourceRef}<br>${entry.sourceUrl}` : entry.sourceRef;
  const value = entry.notes ? `${entry.valueOrRule}<br>*Note: ${entry.notes}*` : entry.valueOrRule;
  return [
    '',
    String(index),
    `\`${entry.id}\``,
    `${cell(entry.labelEn)}<br>*${cell(entry.labelDe)}*`,
    cell(value),
    shownInUi(entry),
    STATUS_TEXT[entry.status],
    entry.jurisdiction,
    cell(source),
    entry.lastVerified ?? 'to be filled',
    ' ',
    '',
  ].join(' | ').trim();
}

export function renderLegalReviewTable(constants: readonly LegalConstant[] = LEGAL_CONSTANTS): string {
  const counts: Record<VerificationStatus, number> = { verified: 0, unverified: 0, 'needs-lawyer': 0 };
  for (const c of constants) counts[c.status] += 1;

  const lines: string[] = [
    '# Legal Review Table',
    '',
    '> **Generated file. Do not edit by hand.** Source: `src/data/legalConstants.ts`. Regenerate with `npm run generate:legal-table`.',
    '',
    'This table lists every Swiss and Zurich statute, deadline, financial figure and support number that the **demo prototype** may show to users. The prototype uses fictional data only and gives general information, not legal advice. Nothing here has been checked by a lawyer yet.',
    '',
    '## How to review',
    '',
    '1. Read each row\'s **Value / rule** in plain language. Where a row has **Shown in UI** text, that is the exact number and one-line wording users see in the app: please check it as well.',
    '2. Write in **Reviewer comment** whether it is correct, needs rewording, or should be removed. Please give the correct wording, figure or statutory anchor where something is wrong, and note if the in-force date has changed.',
    '3. Where you confirm an entry, add the date you checked it. We will set its status to `verified` and record that date in `lastVerified`.',
    '',
    '**Status legend**',
    '',
    '- ✅ **verified**: marked as confirmed in force in the project research reports. Please still confirm.',
    '- 🔍 **unverified**: a contact detail or figure that needs an operational check (does the number or service still work as described?).',
    '- ⚖️ **needs lawyer**: a statute, ordinance, cantonal threshold or rights statement that needs Swiss legal review.',
    '',
    '**Sources:** "Rights Guide", "Foundational" and "Companion" refer to the project\'s internal research reports. "Product Bible" refers to `docs/PRODUCT_BIBLE.md`.',
    '',
    '## Summary',
    '',
    `- Total entries: **${constants.length}**`,
    `- ✅ verified: **${counts.verified}**`,
    `- 🔍 unverified: **${counts.unverified}**`,
    `- ⚖️ needs lawyer: **${counts['needs-lawyer']}**`,
    '',
  ];

  let index = 0;
  for (const category of LEGAL_CATEGORIES) {
    const entries = constants.filter((c) => c.category === category);
    if (entries.length === 0) continue;
    lines.push(
      `## ${CATEGORY_TITLES[category]}`,
      '',
      '| # | ID | Label (EN / *DE*) | Value / rule | Shown in UI (dial / short EN / *short DE*) | Status | Scope | Source | Last verified | Reviewer comment |',
      '| ---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |',
    );
    for (const entry of entries) {
      index += 1;
      lines.push(row(entry, index));
    }
    lines.push('');
  }

  lines.push(
    '---',
    '',
    '*German labels are drafts pending native-speaker review. "Scope" is CH (federal) or ZH (Canton of Zurich).*',
    '',
  );
  return lines.join('\n');
}
