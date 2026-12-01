/**
 * Structure of the Know Your Rights & Support Hub (Product Bible Block 5).
 * Order and cited legal constants only: all copy lives in src/i18n, and every
 * statute, number and threshold is rendered from legalConstants.ts with its
 * verification badge.
 */
import type { LegalConstantId } from './legalConstants';

export const PATHWAY_IDS = ['immediateSafety', 'postSeparationChildren', 'moneyHousing', 'residenceWork'] as const;
export type PathwayId = (typeof PATHWAY_IDS)[number];

export const PATHWAY_ANCHORS: Readonly<Record<PathwayId, readonly LegalConstantId[]>> = {
  immediateSafety: [
    'EMERGENCY_POLICE',
    'HELPLINE_OHG_142',
    'ZH_GSG_EVICTION_LEASE_INDEPENDENT',
    'ZH_GSG_EVICTION',
    'SUPPORT_WITHOUT_POLICE_REPORT',
  ],
  postSeparationChildren: ['OHG_CHILD_ENTITLEMENT', 'COPARENT_DAILY', 'SUPERVISED_HANDOVERS'],
  moneyHousing: ['SEPARATION_NO_PERMISSION', 'MARITAL_HOME_ASSIGNMENT', 'MAINTENANCE_COLLECTION_INKHV'],
  residenceWork: ['RESIDENCE_ART50', 'MIGRATION_INDIVIDUAL_REVIEW', 'EMPLOYER_NO_DISCLOSURE'],
};

/** The pathway that carries the sample Leichte Sprache / Easy Read copy. */
export const EASY_LANGUAGE_PATHWAY: PathwayId = 'immediateSafety';

export const MYTH_IDS = [
  'deportation',
  'jointCustodyVeto',
  'oneYearApart',
  'leaseInMyName',
  'supportNeedsCharges',
  'noBruises',
  'kesbTakesChildren',
  'maintenanceAndDebt',
] as const;
export type MythId = (typeof MYTH_IDS)[number];

export const MYTH_ANCHORS: Readonly<Record<MythId, readonly LegalConstantId[]>> = {
  deportation: ['RESIDENCE_ART50', 'ZH_FIZ'],
  jointCustodyVeto: ['COPARENT_DAILY'],
  oneYearApart: ['EX_OFFICIO_SERIOUS_OFFENCES', 'STALKING_STATUTE', 'ANTRAGSDELIKTE_3_MONTH_WINDOW'],
  leaseInMyName: ['ZH_GSG_EVICTION_LEASE_INDEPENDENT', 'MARITAL_HOME_ASSIGNMENT'],
  supportNeedsCharges: ['HELPLINE_OHG_142', 'OHG_SOFORTHILFE_ZH', 'SUPPORT_WITHOUT_POLICE_REPORT'],
  noBruises: ['PSYCHOLOGICAL_VIOLENCE_RECOGNISED', 'STALKING_STATUTE', 'CIVIL_ORDER_28B'],
  kesbTakesChildren: ['KESB_GEFAEHRDUNGSMELDUNG_314C', 'KESB_RIGHT_TO_BE_HEARD_447', 'KESB_FILE_ACCESS_449B'],
  maintenanceAndDebt: ['MAINTENANCE_COLLECTION_INKHV', 'RECHTSVORSCHLAG_10_DAYS', 'DEBT_SHIELD_8A'],
};

/** Support directory tiers. Kept separate so dispatch (117/144), counselling (142) and support (143+) never blur together. */
export const DIRECTORY_TIERS = ['emergency', 'counselling', 'support'] as const;
export type DirectoryTier = (typeof DIRECTORY_TIERS)[number];

export const DIRECTORY_ENTRIES: Readonly<Record<DirectoryTier, readonly LegalConstantId[]>> = {
  emergency: ['EMERGENCY_POLICE', 'EMERGENCY_AMBULANCE'],
  counselling: ['HELPLINE_OHG_142'],
  support: ['HELPLINE_EMOTIONAL_143', 'HELPLINE_YOUTH_147', 'ZH_BIF', 'ZH_SHELTER_VIOLETTA', 'ZH_FIZ', 'ZH_SCHULDEN'],
};
