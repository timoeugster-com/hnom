/**
 * SINGLE SOURCE OF LEGAL FACTS for the demo prototype.
 *
 * Every Swiss / Zurich statute, deadline, financial threshold, and support
 * number shown anywhere in the UI must be imported from here and rendered with
 * its `status` badge. Never hard-code these values in components.
 *
 * Source: docs/PRODUCT_BIBLE.md (which cites four project research reports).
 * Status rules:
 *   - 'verified'      only where the Product Bible explicitly marks `[verified]`
 *   - 'unverified'    contact details / figures needing an operational check
 *   - 'needs-lawyer'  statutes, ordinances, cantonal thresholds needing Swiss legal review
 * Where the Bible marks a combined statement "[verified] / [needs-lawyer]",
 * the parts are split into separate entries so the verified part never lends
 * its status to the rest.
 *
 * `lastVerified` is null everywhere: the Bible records no verification dates.
 * `sourceUrl` is null unless the Bible names a website.
 * `sourceRef` cites the research report section named in the Bible.
 *
 * Review: `npm run generate:legal-table` writes docs/LEGAL_REVIEW_TABLE.md.
 */
import type { VerificationStatus } from '../types/schema';

export const LEGAL_CATEGORIES = [
  'EmergencyNumber',
  'Helpline',
  'SupportService',
  'Statute',
  'GeneralRight',
  'Deadline',
  'FinancialThreshold',
  'OpenLegalQuestion',
  'Disclaimer',
] as const;
export type LegalCategory = (typeof LEGAL_CATEGORIES)[number];

export type Jurisdiction = 'CH' | 'ZH';

export interface LegalConstant {
  /** Internal key. Never rendered directly. */
  readonly id: string;
  readonly category: LegalCategory;
  readonly jurisdiction: Jurisdiction;
  readonly labelEn: string;
  /** Draft German label; pending native-speaker review. */
  readonly labelDe: string;
  /** The number, statutory anchor, figure, or rule as stated in the Product Bible. */
  readonly valueOrRule: string;
  readonly status: VerificationStatus;
  /** ISO date of the last check, or null if never recorded. */
  readonly lastVerified: string | null;
  readonly sourceUrl: string | null;
  /** Research-report section cited in the Product Bible. */
  readonly sourceRef: string;
  readonly notes?: string;
  /** Number to dial. EmergencyNumber / Helpline entries only. */
  readonly dialNumber?: string;
  /** One-line plain-language description for compact UI (EN). */
  readonly shortEn?: string;
  /** Draft German one-line description; pending native-speaker review. */
  readonly shortDe?: string;
}

export const LEGAL_CONSTANTS = [
  // -------------------------------------------------------------------------
  // Emergency numbers & helplines (Product Bible Block 3)
  // -------------------------------------------------------------------------
  {
    id: 'EMERGENCY_POLICE',
    category: 'EmergencyNumber',
    jurisdiction: 'CH',
    labelEn: 'Police emergency (acute danger)',
    labelDe: 'Polizei-Notruf',
    valueOrRule: '117: immediate life-threatening emergency dispatch.',
    status: 'unverified',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Rights Guide §3',
    dialNumber: '117',
    shortEn: 'Police: immediate life-threatening danger',
    shortDe: 'Polizei: akute Lebensgefahr',
  },
  {
    id: 'EMERGENCY_AMBULANCE',
    category: 'EmergencyNumber',
    jurisdiction: 'CH',
    labelEn: 'Medical emergency',
    labelDe: 'Sanität-Notruf',
    valueOrRule: '144: immediate medical crisis dispatch.',
    status: 'unverified',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Rights Guide §3',
    dialNumber: '144',
    shortEn: 'Ambulance: immediate medical emergency',
    shortDe: 'Sanität: akuter medizinischer Notfall',
  },
  {
    id: 'HELPLINE_OHG_142',
    category: 'Helpline',
    jurisdiction: 'CH',
    labelEn: 'National victim support line',
    labelDe: 'Opferhilfe-Nummer',
    valueOrRule:
      '142: free, confidential, anonymous 24/7 violence counselling, launched 1 May 2026. Not emergency dispatch.',
    status: 'verified',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Rights Guide §2.2; Foundational §4',
    dialNumber: '142',
    shortEn: 'Free, confidential 24/7 violence counselling. Not emergency dispatch.',
    shortDe: 'Gratis und vertraulich, rund um die Uhr: Beratung bei Gewalt. Kein Notruf.',
  },
  {
    id: 'HELPLINE_EMOTIONAL_143',
    category: 'Helpline',
    jurisdiction: 'CH',
    labelEn: 'Emotional support (Die Dargebotene Hand)',
    labelDe: 'Die Dargebotene Hand',
    valueOrRule: '143: free, anonymous 24/7 phone, chat and mail for emotional overwhelm.',
    status: 'unverified',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Rights Guide §3; Companion §2.6',
    dialNumber: '143',
  },
  {
    id: 'HELPLINE_YOUTH_147',
    category: 'Helpline',
    jurisdiction: 'CH',
    labelEn: 'Youth helpline (Pro Juventute)',
    labelDe: 'Pro Juventute Beratung',
    valueOrRule: '147: 24/7 free support for children and young people.',
    status: 'unverified',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Rights Guide §3',
    dialNumber: '147',
  },

  // -------------------------------------------------------------------------
  // Zurich support services (Product Bible Block 3)
  // -------------------------------------------------------------------------
  {
    id: 'ZH_BIF',
    category: 'SupportService',
    jurisdiction: 'ZH',
    labelEn: "BIF Zurich (women's domestic-violence counselling)",
    labelDe: 'BIF Zürich',
    valueOrRule: '044 278 99 99 · bif-frauenberatung.ch (OHG-recognised counselling centre).',
    status: 'unverified',
    lastVerified: null,
    sourceUrl: 'https://bif-frauenberatung.ch',
    sourceRef: 'Rights Guide §3',
  },
  {
    id: 'ZH_SHELTER_VIOLETTA',
    category: 'SupportService',
    jurisdiction: 'ZH',
    labelEn: "Women's shelter Zurich",
    labelDe: 'Frauenhaus Zürich Violetta',
    valueOrRule: '044 350 04 04: 24/7; secret address; OHG-funded.',
    status: 'unverified',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Rights Guide §3',
  },
  {
    id: 'ZH_FIZ',
    category: 'SupportService',
    jurisdiction: 'ZH',
    labelEn: 'FIZ Zurich (migrant women & residence)',
    labelDe: 'FIZ Zürich',
    valueOrRule: '044 436 90 00 · fiz-info.ch',
    status: 'unverified',
    lastVerified: null,
    sourceUrl: 'https://fiz-info.ch',
    sourceRef: 'Rights Guide §3',
  },
  {
    id: 'ZH_SCHULDEN',
    category: 'SupportService',
    jurisdiction: 'ZH',
    labelEn: 'Debt counselling Zurich',
    labelDe: 'Schuldenberatung Kanton Zürich',
    valueOrRule: '0800 708 708: free hotline, Mon–Thu 10:00–13:00.',
    status: 'unverified',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Rights Guide §3',
  },

  // -------------------------------------------------------------------------
  // Criminal law
  // -------------------------------------------------------------------------
  {
    id: 'STALKING_STATUTE',
    category: 'Statute',
    jurisdiction: 'CH',
    labelEn: 'Criminal stalking',
    labelDe: 'Nachstellung',
    valueOrRule:
      'Art. 181b StGB: in force 1 Jan 2026; offence prosecuted on complaint (Antragsdelikt) with a 3-month complaint window; not retroactive.',
    status: 'verified',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Foundational §2; Rights Guide §2.3',
    notes: 'UI shows a neutral reminder to consult a lawyer; never an automatic countdown.',
  },
  {
    id: 'ANTRAGSDELIKTE_3_MONTH_WINDOW',
    category: 'Deadline',
    jurisdiction: 'CH',
    labelEn: 'Complaint window for other complaint-based offences',
    labelDe: 'Strafantragsfrist bei anderen Antragsdelikten',
    valueOrRule:
      'Other Antragsdelikte (e.g. threats and simple/repeated assaults more than 1 year after separation) are prosecuted only if a criminal complaint (Strafantrag) is filed within 3 months.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Product Bible Block 1.3; Block 5.2 Myth 3',
    notes: 'UI shows a neutral reminder to consult a lawyer; never an automatic countdown.',
  },
  {
    id: 'EX_OFFICIO_SERIOUS_OFFENCES',
    category: 'GeneralRight',
    jurisdiction: 'CH',
    labelEn: 'Serious offences prosecuted automatically',
    labelDe: 'Schwere Delikte als Offizialdelikte',
    valueOrRule:
      'Serious offences (e.g. coercion, sexual violence) are always prosecuted automatically (ex officio), also after separation.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Product Bible Block 5.2 Myth 3',
  },
  {
    id: 'AUDIO_BAN_179TER',
    category: 'Statute',
    jurisdiction: 'CH',
    labelEn: 'Covert recording ban',
    labelDe: 'Heimliche Aufnahme fremder Gespräche',
    valueOrRule:
      'Art. 179ter StGB: secretly recording non-public conversations without consent is punishable on complaint.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Foundational §3',
    notes: 'Triggers the blocking warning modal before any simulated voice upload.',
    shortEn:
      'Art. 179ter StGB: secretly recording a private conversation without everyone’s consent is generally punishable in Switzerland.',
    shortDe:
      'Art. 179ter StGB: Ein privates Gespräch heimlich ohne Zustimmung aller aufzunehmen, ist in der Schweiz grundsätzlich strafbar.',
  },
  {
    id: 'PSYCHOLOGICAL_VIOLENCE_RECOGNISED',
    category: 'GeneralRight',
    jurisdiction: 'CH',
    labelEn: 'Non-physical violence is legally recognised',
    labelDe: 'Psychische Gewalt ist rechtlich anerkannt',
    valueOrRule:
      'Psychological violence, threats, coercion and persistent stalking are recognised for police orders, civil bans (Art. 28b ZGB), OHG aid and Art. 50 AIG; written/medical records are essential.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Product Bible Block 5.2 Myth 6',
    notes: 'Myth 6 is tagged "[verified] / [needs-lawyer]"; only the Art. 181b StGB part is verified (see STALKING_STATUTE).',
  },

  // -------------------------------------------------------------------------
  // Protection orders & housing
  // -------------------------------------------------------------------------
  {
    id: 'ZH_GSG_EVICTION',
    category: 'Deadline',
    jurisdiction: 'ZH',
    labelEn: 'Zurich police eviction & extension window',
    labelDe: 'Polizeiliche Wegweisung ZH',
    valueOrRule:
      '§§ 3–15 GSG ZH: 14-day police ban; 8-day window to apply to the Zwangsmassnahmengericht (ZMG) for an extension (up to 3 months).',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Rights Guide §2.1',
  },
  {
    id: 'ZH_GSG_EVICTION_LEASE_INDEPENDENT',
    category: 'GeneralRight',
    jurisdiction: 'ZH',
    labelEn: 'Police eviction regardless of lease',
    labelDe: 'Wegweisung unabhängig vom Mietvertrag',
    valueOrRule:
      '§ 3 GSG ZH: police can order an abusive partner out of the home regardless of whose name is on the lease or title.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Product Bible Block 5.1 Pathway 1; Block 5.2 Myth 4',
  },
  {
    id: 'CIVIL_ORDER_28B',
    category: 'Statute',
    jurisdiction: 'CH',
    labelEn: 'Civil protection order',
    labelDe: 'Zivilrechtlicher Gewaltschutz',
    valueOrRule:
      'Art. 28b ZGB & Art. 114 lit. f ZPO: CHF 0 court fees (the losing party may still owe the other side’s legal fees).',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Rights Guide §2.4',
  },
  {
    id: 'PARTEIENTSCHAEDIGUNG_FEE_RISK',
    category: 'FinancialThreshold',
    jurisdiction: 'CH',
    labelEn: 'Opposing-party costs risk',
    labelDe: 'Parteientschädigung',
    valueOrRule:
      'In civil proceedings the losing party may be ordered to pay the other party’s legal costs (Parteientschädigung), even where court fees are waived.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Product Bible Block 4 (Civil Court export)',
    shortEn:
      'In civil proceedings the losing party may have to pay the other side’s legal costs (Parteientschädigung), even when court fees are waived.',
    shortDe:
      'Im Zivilverfahren muss die unterliegende Partei eventuell die Anwaltskosten der Gegenseite zahlen (Parteientschädigung), auch ohne Gerichtskosten.',
  },
  {
    id: 'MARITAL_HOME_ASSIGNMENT',
    category: 'Statute',
    jurisdiction: 'CH',
    labelEn: 'Court assignment of the family home',
    labelDe: 'Zuweisung der Familienwohnung',
    valueOrRule:
      'Art. 176 / Art. 121 ZGB: in Eheschutz or divorce, a court can assign the family home based on need and children’s stability, even if the lease is only in the other spouse’s name. Unmarried partners lack permanent lease-transfer rights.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Product Bible Block 5.1 Pathway 3; Block 5.2 Myth 4',
  },
  {
    id: 'SEPARATION_NO_PERMISSION',
    category: 'GeneralRight',
    jurisdiction: 'CH',
    labelEn: 'Separation needs no permission',
    labelDe: 'Trennung ohne Zustimmung',
    valueOrRule: 'Married spouses do not need the other spouse’s permission to separate.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Product Bible Block 5.1 Pathway 3',
  },

  // -------------------------------------------------------------------------
  // Victim support (OHG)
  // -------------------------------------------------------------------------
  {
    id: 'OHG_SOFORTHILFE_ZH',
    category: 'FinancialThreshold',
    jurisdiction: 'ZH',
    labelEn: 'OHG emergency aid (Zurich)',
    labelDe: 'OHG Soforthilfe ZH',
    valueOrRule:
      'Art. 13 OHG: up to CHF 1,000 per person, not means-tested, via Zurich counselling centres; no police report required.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Rights Guide §2.2',
  },
  {
    id: 'SUPPORT_WITHOUT_POLICE_REPORT',
    category: 'GeneralRight',
    jurisdiction: 'CH',
    labelEn: 'Shelter and victim support without a police report',
    labelDe: 'Frauenhaus und Opferhilfe ohne Strafanzeige',
    valueOrRule:
      'Admission to a women’s shelter and OHG Soforthilfe do not require a police report (Strafanzeige) or money.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Product Bible Block 5.1 Pathway 1; Block 5.2 Myth 5',
    notes: 'Myth 5 is tagged "[verified] / [needs-lawyer]"; only the 142 part is verified (see HELPLINE_OHG_142).',
  },
  {
    id: 'OHG_CHILD_ENTITLEMENT',
    category: 'GeneralRight',
    jurisdiction: 'CH',
    labelEn: 'Children’s own right to victim support',
    labelDe: 'Eigener Opferhilfe-Anspruch von Kindern',
    valueOrRule: 'Children who see or hear violence have their own right to free victim support (Opferhilfe).',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Product Bible Block 5.1 Pathway 2',
  },

  // -------------------------------------------------------------------------
  // Children & KESB
  // -------------------------------------------------------------------------
  {
    id: 'COPARENT_DAILY',
    category: 'Statute',
    jurisdiction: 'CH',
    labelEn: 'Everyday care decisions',
    labelDe: 'Alltägliche Entscheidungen',
    valueOrRule:
      'Art. 301 Abs. 1bis ZGB: under joint parental authority, the caring parent decides everyday and urgent matters alone; joint consent applies to major decisions (e.g. moving abroad, changing schools).',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Rights Guide §2.5; Companion §2.1',
  },
  {
    id: 'SUPERVISED_HANDOVERS',
    category: 'GeneralRight',
    jurisdiction: 'CH',
    labelEn: 'Supervised handovers',
    labelDe: 'Begleitete Übergaben',
    valueOrRule: 'A parent can ask a court or KESB for supervised handovers if handovers feel unsafe.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Product Bible Block 5.1 Pathway 2',
  },
  {
    id: 'KESB_GEFAEHRDUNGSMELDUNG_314C',
    category: 'Statute',
    jurisdiction: 'CH',
    labelEn: 'Child-endangerment report to KESB',
    labelDe: 'Gefährdungsmeldung',
    valueOrRule:
      'Art. 314c ZGB: a Gefährdungsmeldung is not proof; KESB must investigate objectively and act proportionately.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Product Bible Block 5.2 Myth 7',
  },
  {
    id: 'KESB_RIGHT_TO_BE_HEARD_447',
    category: 'Statute',
    jurisdiction: 'CH',
    labelEn: 'Right to be heard by KESB',
    labelDe: 'Persönliche Anhörung',
    valueOrRule: 'Art. 447 ZGB: KESB must hear the person concerned personally.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Product Bible Block 5.2 Myth 7',
  },
  {
    id: 'KESB_FILE_ACCESS_449B',
    category: 'Statute',
    jurisdiction: 'CH',
    labelEn: 'Access to KESB files',
    labelDe: 'Akteneinsicht',
    valueOrRule: 'Art. 449b ZGB: the persons concerned have a right to inspect the KESB file.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Product Bible Block 5.2 Myth 7',
  },

  // -------------------------------------------------------------------------
  // Money & debt
  // -------------------------------------------------------------------------
  {
    id: 'ZH_ALBV_CAP',
    category: 'FinancialThreshold',
    jurisdiction: 'ZH',
    labelEn: 'Zurich child maintenance advance',
    labelDe: 'Alimentenbevorschussung ZH',
    valueOrRule:
      'ZH AlimV: cap CHF 1,008 per month per child (as of Oct 2025); 2-month hard document cutoff; no retroactive advances.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Companion §2.2',
  },
  {
    id: 'MAINTENANCE_COLLECTION_INKHV',
    category: 'Statute',
    jurisdiction: 'CH',
    labelEn: 'Free maintenance collection',
    labelDe: 'Inkassohilfe (Alimentenhilfe)',
    valueOrRule:
      'InkHV: municipalities provide free collection of court-ordered maintenance, can block pension cash-outs, and advance child maintenance.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Product Bible Block 5.1 Pathway 3; Block 5.2 Myth 8',
  },
  {
    id: 'RECHTSVORSCHLAG_10_DAYS',
    category: 'Deadline',
    jurisdiction: 'CH',
    labelEn: 'Objecting to a debt collection',
    labelDe: 'Rechtsvorschlag',
    valueOrRule: 'For an unjustified Betreibung, file a Rechtsvorschlag within 10 days.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Product Bible Block 5.2 Myth 8',
  },
  {
    id: 'DEBT_SHIELD_8A',
    category: 'Deadline',
    jurisdiction: 'CH',
    labelEn: 'Hiding an unjustified debt-collection entry',
    labelDe: 'Betreibung nicht bekanntgeben',
    valueOrRule:
      'Art. 8a Abs. 3 lit. d SchKG: after a Rechtsvorschlag, request that third parties not be told of the entry, after 3 months (within 5 years).',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Rights Guide §2.4',
  },

  // -------------------------------------------------------------------------
  // Residence & work
  // -------------------------------------------------------------------------
  {
    id: 'RESIDENCE_ART50',
    category: 'Statute',
    jurisdiction: 'CH',
    labelEn: 'Residence hardship after domestic violence',
    labelDe: 'Härtefall häusliche Gewalt',
    valueOrRule:
      'Art. 50 AIG: amended 1 Jan 2025; covers B, L and F permits, children and hardship Konkubinat, regardless of marriage length; solid documentation is still required.',
    status: 'verified',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Companion §2.4; Rights Guide §2.6',
    notes:
      'The Bible’s Block 3 row combines Art. 50 AIG and Art. 77f VZAE as [verified], but Block 4 tags Art. 77f VZAE [needs-lawyer]. Split conservatively; see RESIDENCE_77F_VZAE.',
  },
  {
    id: 'RESIDENCE_ART50_INDICATORS',
    category: 'Statute',
    jurisdiction: 'CH',
    labelEn: 'Statutory indicators of domestic violence for residence',
    labelDe: 'Hinweise auf häusliche Gewalt (Aufenthalt)',
    valueOrRule:
      'Art. 50 Abs. 2 lit. a Ziff. 1–6 AIG: six statutory indicators: OHG support, shelter stay, protection orders, medical records, police records, criminal convictions.',
    status: 'verified',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Product Bible Block 4 (Migrationsamt Stub); Block 3',
  },
  {
    id: 'RESIDENCE_77F_VZAE',
    category: 'Statute',
    jurisdiction: 'CH',
    labelEn: 'Ordinance detail on residence hardship',
    labelDe: 'Art. 77f VZAE',
    valueOrRule:
      'Art. 77f VZAE: implementing ordinance for Art. 50 AIG (isolation / integration aspects logged in the Migrationsamt stub).',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Companion §2.4; Product Bible Block 4',
    notes: 'Split from RESIDENCE_ART50 because Block 4 tags this ordinance [needs-lawyer].',
  },
  {
    id: 'EMPLOYER_NO_DISCLOSURE',
    category: 'GeneralRight',
    jurisdiction: 'CH',
    labelEn: 'No duty to tell your employer',
    labelDe: 'Keine Auskunftspflicht gegenüber Arbeitgeber',
    valueOrRule:
      'An employer has no right to know an employee’s medical diagnosis or that they experienced domestic violence.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Product Bible Block 5.1 Pathway 4',
  },

  // -------------------------------------------------------------------------
  // Data protection, evidence & procedure
  // -------------------------------------------------------------------------
  {
    id: 'DATA_PROTECTION_NDSG',
    category: 'Statute',
    jurisdiction: 'CH',
    labelEn: 'Data protection basis for the privacy promise',
    labelDe: 'Datenschutz (nDSG)',
    valueOrRule:
      'Art. 20 Abs. 3 & Art. 26 nDSG: basis referenced for the zero-knowledge Swiss hosting model described on the "Who can see this?" screen.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Product Bible Block 1.1',
  },
  {
    id: 'TRANSLATION_ART129_ZPO',
    category: 'Statute',
    jurisdiction: 'CH',
    labelEn: 'Procedural language & exhibit translation',
    labelDe: 'Verfahrenssprache und Übersetzung',
    valueOrRule:
      'Art. 129 ZPO: anchor cited for flagging foreign-language exhibits that may need translation in civil proceedings. App translations are uncertified drafts for triage only.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Product Bible Block 4 (Civil Court export)',
    shortEn: 'Art. 129 ZPO: courts work in their official language; foreign-language exhibits may need a translation.',
    shortDe:
      'Art. 129 ZPO: Gerichte arbeiten in ihrer Amtssprache; fremdsprachige Beweisstücke brauchen eventuell eine Übersetzung.',
  },
  {
    id: 'OPEN_EDITIONSPFLICHT_TRIAGE_NOTES',
    category: 'OpenLegalQuestion',
    jurisdiction: 'CH',
    labelEn: 'Could archived triage notes be ordered disclosed?',
    labelDe: 'Editionspflicht für archivierte Triage-Notizen?',
    valueOrRule:
      'Open question: could notes a user keeps or archives in the app (Raw Inbox items, private scratchpads, triage notes not included in an export) be subject to a duty to produce documents (Editionspflicht / Herausgabepflicht) in criminal, civil or KESB proceedings, including on request of the other party? Do the per-audience export exclusions change that? Relevant provisions to be identified by the reviewing lawyer.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Setup session (not from the research reports)',
    notes:
      'Added in Setup so the export design and the "Who can see this?" wording can be checked before survivor testing.',
  },

  // -------------------------------------------------------------------------
  // Export / dossier disclaimers (Product Bible Block 4)
  // -------------------------------------------------------------------------
  {
    id: 'EXPORT_SIMULATED_NOT_FOR_FILING',
    category: 'Disclaimer',
    jurisdiction: 'CH',
    labelEn: 'Simulated demo export',
    labelDe: 'Simulierter Demo-Export',
    valueOrRule:
      'Every printed page of a demo dossier carries a header and footer stating that it is a simulated export and not for filing with a court or authority.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Pass 3 brief; Product Bible Block 4',
    shortEn: 'SIMULATED DEMO EXPORT — NOT FOR COURT FILING',
    shortDe: 'SIMULIERTER DEMO-EXPORT — NICHT ZUR EINREICHUNG BEI GERICHT',
  },
  {
    id: 'EXPORT_UPLOAD_TIME_SCOPE',
    category: 'Disclaimer',
    jurisdiction: 'CH',
    labelEn: 'Timestamp scope (upload time only)',
    labelDe: 'Geltungsbereich des Zeitstempels (nur ab Upload)',
    valueOrRule:
      'Simulated ZertES/eIDAS-style seals prove file existence and integrity from upload time onward only, not when the original was created or that it was authentic before upload.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Product Bible Block 1.3; Block 4',
    shortEn:
      'Simulated timestamps prove integrity from upload time onward, not original creation time.',
    shortDe:
      'Simulierte Zeitstempel belegen die Unversehrtheit erst ab dem Upload, nicht den Zeitpunkt der ursprünglichen Erstellung.',
  },
  {
    id: 'EXPORT_NO_FACT_VERIFICATION',
    category: 'Disclaimer',
    jurisdiction: 'CH',
    labelEn: 'No verification of facts',
    labelDe: 'Keine Prüfung der Fakten',
    valueOrRule:
      'The platform records what the user logged; it does not verify the factual truth of any entry.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Product Bible Block 4',
    shortEn: 'Observable events logged by the user. The app does not verify whether entries are true.',
    shortDe: 'Von der Nutzerin bzw. dem Nutzer erfasste Ereignisse. Die App prüft nicht, ob Einträge zutreffen.',
  },
  {
    id: 'EXPORT_GENERAL_INFO',
    category: 'Disclaimer',
    jurisdiction: 'CH',
    labelEn: 'General information, not legal advice',
    labelDe: 'Allgemeine Information, keine Rechtsberatung',
    valueOrRule: 'Legal references in exports are general information only and are not legal advice.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Product Bible Block 1.3; Block 4',
    shortEn: 'General information, not legal advice. Ask your lawyer or Opferhilfe how this applies to you.',
    shortDe: 'Allgemeine Information, keine Rechtsberatung. Fragen Sie Ihre Anwältin, Ihren Anwalt oder die Opferhilfe, was für Sie gilt.',
  },
  {
    id: 'MIGRATION_INDIVIDUAL_REVIEW',
    category: 'Disclaimer',
    jurisdiction: 'CH',
    labelEn: 'Residence cases need individual review',
    labelDe: 'Aufenthaltsfälle brauchen Einzelfallprüfung',
    valueOrRule:
      'Art. 50 AIG requires individual case review; consult FIZ or a migration lawyer before filing anything with the migration office.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Product Bible Block 4 (Migrationsamt Stub)',
    shortEn: 'Art. 50 AIG requires individual case review. Consult FIZ or a migration lawyer before filing.',
    shortDe:
      'Art. 50 AIG verlangt eine Prüfung im Einzelfall. Wenden Sie sich vor einer Eingabe an FIZ oder eine Fachperson für Migrationsrecht.',
  },

  // -------------------------------------------------------------------------
  // Case Hub notices (Pass 4)
  // -------------------------------------------------------------------------
  {
    id: 'ORDER_OVERLAP_NEUTRAL_NOTICE',
    category: 'Disclaimer',
    jurisdiction: 'CH',
    labelEn: 'Overlapping logged orders',
    labelDe: 'Überschneidende erfasste Verfügungen',
    valueOrRule:
      'Shown when two logged orders from different authorities touch the same subject in overlapping periods. The app only notices the overlap; it never decides how the orders interact or which one applies.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'Pass 4 brief; Product Bible Pass 4 (Case Hub)',
    shortEn: 'Two logged orders have overlapping terms or dates. Ask your lawyer or Opferhilfe how they interact.',
    shortDe:
      'Zwei erfasste Verfügungen überschneiden sich bei Inhalt oder Zeitraum. Fragen Sie Ihre Anwältin, Ihren Anwalt oder die Opferhilfe, wie sie zusammenwirken.',
  },
  {
    id: 'IN_APP_REMINDERS_ONLY',
    category: 'Disclaimer',
    jurisdiction: 'CH',
    labelEn: 'In-app reminders only',
    labelDe: 'Erinnerungen nur in der App',
    valueOrRule:
      'Deadline watches are shown inside the app only: no push notifications and no automatic countdowns. They do not replace checking dates with a lawyer or the authority.',
    status: 'needs-lawyer',
    lastVerified: null,
    sourceUrl: null,
    sourceRef: 'CLAUDE.md guardrails; Product Bible Pass 4 (Case Hub)',
    shortEn: 'Shown in the app only. No notifications, no countdowns. Please confirm dates with your lawyer or the authority.',
    shortDe:
      'Nur in der App sichtbar. Keine Benachrichtigungen, kein Countdown. Bitte bestätigen Sie Daten mit Ihrer Anwältin, Ihrem Anwalt oder der Behörde.',
  },
] as const satisfies readonly LegalConstant[];

export type LegalConstantId = (typeof LEGAL_CONSTANTS)[number]['id'];

const BY_ID: ReadonlyMap<string, LegalConstant> = new Map(LEGAL_CONSTANTS.map((c) => [c.id, c]));

/** Typed lookup. Throws on unknown ids so typos fail loudly in dev and tests. */
export function getLegalConstant(id: LegalConstantId): LegalConstant {
  const entry = BY_ID.get(id);
  if (!entry) throw new Error(`Unknown legal constant: ${id}`);
  return entry;
}
