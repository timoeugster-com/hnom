/**
 * Writes docs/LEGAL_REVIEW_TABLE.md from src/data/legalConstants.ts.
 * Run: npm run generate:legal-table
 */
import { writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LEGAL_CONSTANTS } from '../src/data/legalConstants.ts';
import { renderLegalReviewTable } from '../src/data/legalReviewTable.ts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outPath = resolve(root, 'docs', 'LEGAL_REVIEW_TABLE.md');

writeFileSync(outPath, renderLegalReviewTable(LEGAL_CONSTANTS), 'utf8');
console.log(`Wrote ${LEGAL_CONSTANTS.length} entries to docs/LEGAL_REVIEW_TABLE.md`);
