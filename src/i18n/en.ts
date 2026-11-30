import type {
  AgencyType,
  CaptureCategory,
  DecisionScope,
  EvidenceKind,
  EvidenceStage,
  ExportAudience,
  TimelineEntryType,
  VerificationStatus,
} from '../types/schema';

/** Shape every dictionary must satisfy. Records force a label for every code. */
export interface Dictionary {
  common: {
    demoBanner: string;
    demoBadge: string;
    languageToggle: string;
    setupPlaceholderTitle: string;
    setupPlaceholderBody: string;
  };
  labels: {
    evidenceKind: Record<EvidenceKind, string>;
    captureCategory: Record<CaptureCategory, string>;
    evidenceStage: Record<EvidenceStage, string>;
    timelineEntryType: Record<TimelineEntryType, string>;
    exportAudience: Record<ExportAudience, string>;
    agencyType: Record<AgencyType, string>;
    decisionScope: Record<DecisionScope, string>;
    verificationStatus: Record<VerificationStatus, string>;
  };
}

export const en: Dictionary = {
  common: {
    demoBanner: 'Demo prototype: fictional data only. Not legal advice.',
    demoBadge: 'Simulated / Demo',
    languageToggle: 'Deutsch',
    setupPlaceholderTitle: 'Setup complete',
    setupPlaceholderBody: 'The app shell arrives in Pass 1.',
  },
  labels: {
    evidenceKind: { File: 'File', Photo: 'Photo', Voice: 'Voice', Text: 'Text' },
    captureCategory: {
      MessageOrContact: 'Message / Contact',
      ChildOrHandover: 'Child / Handover',
      MoneyOrMaintenance: 'Money / Maintenance',
      AuthorityOrOrder: 'Authority / Order',
      SafetyOrPhysical: 'Safety / Physical',
    },
    evidenceStage: { RawInbox: 'Raw Inbox', CuratedTimeline: 'Curated Timeline' },
    timelineEntryType: {
      ContactByOtherParty: 'Contact by other party',
      FilingByOtherParty: 'Filing by other party',
      MyActionTaken: 'Action I took',
      AuthorityAction: 'Authority action',
      ChildRelatedObservation: 'Child-related observation',
      ContextNote: 'Context note',
    },
    exportAudience: {
      PoliceProsecutor: 'Police / Prosecutor',
      Kesb: 'KESB / Family authority',
      CivilCourt: 'Civil court',
      CallPrepCard: '1-page call prep card',
      MigrationsamtStub: 'Migration office (preview)',
    },
    agencyType: {
      Police: 'Police',
      Prosecutor: 'Public prosecutor',
      CivilCourt: 'Civil court',
      Kesb: 'KESB',
      MigrationOffice: 'Migration office',
      Alimentenhilfe: 'Maintenance collection service',
      VictimSupport: 'Victim support (Opferhilfe)',
    },
    decisionScope: { Everyday: 'Everyday decision', Major: 'Major decision' },
    verificationStatus: {
      verified: 'Verified',
      unverified: 'Not yet verified',
      'needs-lawyer': 'Needs legal review',
    },
  },
};
