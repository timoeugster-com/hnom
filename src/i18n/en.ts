import type { DemoActivityCode, DemoReminderCode } from '../data/demoHome';
import type { AppScreen } from '../state/session';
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

type PlaceholderScreen = Exclude<AppScreen, 'home' | 'settings'>;
interface TitleBody {
  title: string;
  body: string;
}

/**
 * Shape every dictionary must satisfy. Records force a label for every code.
 * Never put statutes, thresholds or phone numbers here: they come from
 * src/data/legalConstants.ts and are passed in as arguments where needed.
 */
export interface Dictionary {
  common: {
    demoBanner: string;
    demoBannerLabel: string;
    demoBadge: string;
    languageLabel: string;
    back: string;
    continue: string;
  };
  chrome: {
    quickExit: string;
    quickExitNote: string;
    emergencyRegionLabel: string;
    emergencyAcuteHeading: string;
    emergencyTalkHeading: string;
    callLabel: (label: string, number: string) => string;
    mainNavLabel: string;
  };
  tabs: Record<AppScreen, string>;
  safeEntry: {
    title: string;
    intro: string;
    deviceTitle: string;
    deviceItems: readonly string[];
    stalkerwareAdvice: (helplineNumber: string) => string;
    quickExitTitle: string;
    quickExitBody: string;
    start: string;
    wipedNotice: string;
  };
  signUp: {
    title: string;
    body: string;
    noPersonalData: string;
    pseudonymLabel: string;
    regenerate: string;
  };
  recovery: {
    title: string;
    body: string;
    noResetEmail: string;
    trustedPerson: string;
    phraseLabel: string;
    acknowledge: string;
  };
  privacy: {
    title: string;
    intro: string;
    items: readonly TitleBody[];
    legalAnchorIntro: string;
    finish: string;
  };
  home: {
    greeting: (pseudonym: string) => string;
    pause: string;
    quietModeLabel: string;
    quietModeHint: string;
    quietCard: TitleBody;
    activityHeading: string;
    activity: Record<DemoActivityCode, TitleBody>;
    remindersHeading: string;
    remindersNote: string;
    reminders: Record<DemoReminderCode, TitleBody>;
    privacyLink: string;
  };
  settings: {
    title: string;
    quietModeTitle: string;
    notificationsTitle: string;
    notificationsStatus: string;
    privacyTitle: string;
    privacyLink: string;
    deleteTitle: string;
    deleteBody: string;
  };
  deleteEverything: {
    button: string;
    confirmTitle: string;
    confirmBody: string;
    confirm: string;
    cancel: string;
  };
  placeholders: {
    arrivesIn: (pass: number) => string;
    screens: Record<PlaceholderScreen, TitleBody>;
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
    demoBannerLabel: 'Demo',
    demoBadge: 'Simulated / Demo',
    languageLabel: 'Language',
    back: 'Back',
    continue: 'Continue',
  },
  chrome: {
    quickExit: 'Quick exit',
    quickExitNote:
      'Quick exit opens a weather site. It cannot erase your browser history. A private or incognito window is safer.',
    emergencyRegionLabel: 'Emergency and support numbers',
    emergencyAcuteHeading: 'Immediate life-threatening danger',
    emergencyTalkHeading: 'Talk to someone',
    callLabel: (label, number) => `${label}: call ${number}`,
    mainNavLabel: 'Main sections',
  },
  tabs: {
    home: 'Home',
    capture: 'Capture & Vault',
    timeline: 'Timeline & Patterns',
    export: 'Export',
    caseHub: 'Case Hub & Trackers',
    rights: 'Rights & Support',
    settings: 'Safety & Settings',
  },
  safeEntry: {
    title: 'Before you start',
    intro: 'Take your time. Nothing here requires a decision today.',
    deviceTitle: 'Is this phone safe to use?',
    deviceItems: [
      'If someone else knows your phone PIN, they may be able to open this app.',
      'If you share an iCloud or Google account, photos, backups and browsing may be visible to them.',
      'Monitoring apps (stalkerware) can show your screen activity, even in this app.',
      'If you can, use a phone or computer that only you can access.',
    ],
    stalkerwareAdvice: (n) =>
      `If you suspect monitoring software, please do not delete it suddenly: that can make things more dangerous. Talk it through first with a specialist, for example on ${n}.`,
    quickExitTitle: 'Leaving quickly',
    quickExitBody:
      'The Quick exit button at the top is always there. It replaces this page with a weather site. It cannot erase your browser history, so a private or incognito window is the safer choice.',
    start: 'Start',
    wipedNotice: 'All demo data has been deleted.',
  },
  signUp: {
    title: 'Your private name',
    body: 'You use the app under a made-up name. Nobody else sees it.',
    noPersonalData: 'We never ask for your real name, email address or phone number.',
    pseudonymLabel: 'Your private name',
    regenerate: 'Give me another name',
  },
  recovery: {
    title: 'Your recovery words',
    body: 'These words are the only way back into your account on a new device.',
    noResetEmail: 'There is no password-reset email. If these words are lost, nobody can recover the account.',
    trustedPerson: 'You could write them down and give them to a person you trust (Vertrauensperson).',
    phraseLabel: 'Recovery words',
    acknowledge: 'I have stored my recovery words somewhere safe',
  },
  privacy: {
    title: 'Who can see this?',
    intro: 'In plain words, here is what happens with what you enter.',
    items: [
      {
        title: 'Only this browser tab',
        body: 'In this demo, everything stays in this browser tab’s memory. It disappears when you close or reload the tab.',
      },
      {
        title: 'No tracking',
        body: 'There are no analytics, no trackers and no advertising. Nothing is sent to any server.',
      },
      {
        title: 'Not even the operator',
        body: 'In the planned design, your vault is encrypted so that the people running the service cannot read it or hand it over.',
      },
      {
        title: 'Notifications are off',
        body: 'The app never sends push messages, texts or emails. Reminders only appear inside the app when you open it.',
      },
      {
        title: 'What Quick exit cannot do',
        body: 'Quick exit cannot erase your browser history. A private or incognito window is safer.',
      },
    ],
    legalAnchorIntro: 'Legal basis referenced for the planned design:',
    finish: 'Go to my space',
  },
  home: {
    greeting: (p) => `Hello, ${p}`,
    pause: 'Nothing here requires a decision tonight.',
    quietModeLabel: 'Quiet mode',
    quietModeHint: 'Hides logged items. Your reminders stay visible.',
    quietCard: {
      title: 'Everything is saved',
      body: 'Your items are stored and waiting. You can look at them whenever you feel ready.',
    },
    activityHeading: 'Recently saved',
    activity: {
      messageLogged: { title: 'Message saved to Raw Inbox', body: 'Captured yesterday evening. Not yet sorted.' },
      handoverNote: { title: 'Handover note saved', body: 'Saturday handover. Not yet sorted.' },
      letterFiled: { title: 'Letter from an authority saved', body: 'Photo of a letter. Not yet sorted.' },
    },
    remindersHeading: 'Reminders',
    remindersNote: 'Shown in the app only. No push messages.',
    reminders: {
      complaintWindow: {
        title: 'Complaint deadlines',
        body: 'Some offences are only prosecuted if a criminal complaint (Strafantrag) is filed within a set time. Ask your lawyer or Opferhilfe how this applies to you.',
      },
      counsellingAppointment: {
        title: 'Counselling appointment (fictional)',
        body: 'Thursday morning at the counselling centre.',
      },
    },
    privacyLink: 'Who can see this?',
  },
  settings: {
    title: 'Safety & Settings',
    quietModeTitle: 'Quiet mode',
    notificationsTitle: 'Notifications',
    notificationsStatus: 'Off. Reminders appear only inside the app.',
    privacyTitle: 'Privacy',
    privacyLink: 'Who can see this?',
    deleteTitle: 'Delete everything',
    deleteBody: 'Removes your private name, recovery words and everything you saved in this demo, then returns to the start.',
  },
  deleteEverything: {
    button: 'Delete everything',
    confirmTitle: 'Delete everything now?',
    confirmBody: 'All demo data in this tab will be removed. This cannot be undone.',
    confirm: 'Yes, delete everything',
    cancel: 'Cancel',
  },
  placeholders: {
    arrivesIn: (n) => `This section arrives in Pass ${n}.`,
    screens: {
      capture: { title: 'Capture & Vault', body: 'Save a message, photo, file or note in about 15 seconds.' },
      timeline: { title: 'Timeline & Patterns', body: 'Sort saved items into a calm, factual timeline.' },
      export: { title: 'Export', body: 'Prepare a print view for a specific authority or support service.' },
      caseHub: { title: 'Case Hub & Trackers', body: 'Keep authorities, case numbers and co-parenting notes in one place.' },
      rights: { title: 'Rights & Support', body: 'General information and where to find help. Not legal advice.' },
    },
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
