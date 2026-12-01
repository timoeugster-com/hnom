import type { ContactRole, DemoReminderCode, PersonaId } from '../data/demoPersonas';
import type { DirectoryTier, MythId, PathwayId } from '../data/rightsContent';
import type { DayPart } from '../lib/patterns';
import type { AppScreen } from '../state/session';
import type {
  AgencyType,
  AuthorityContactRole,
  CaptureCategory,
  CaptureInput,
  ContactChannel,
  ContextNoteKind,
  DeadlineWatchCode,
  DecisionScope,
  MaintenanceDocCode,
  OrderKind,
  OrderTerm,
  EvidenceKind,
  EvidenceStage,
  ExportAudience,
  TimelineEntryType,
  TriageDecision,
  VerificationStatus,
} from '../types/schema';

export const CASE_HUB_SECTIONS = ['agencies', 'coParenting', 'maintenance'] as const;
export type CaseHubSection = (typeof CASE_HUB_SECTIONS)[number];

export const SAFETY_STATUS_CODES = ['safePlaceNow', 'canTalkFreely', 'childrenWithMe', 'needInterpreter'] as const;
export type SafetyStatusCode = (typeof SAFETY_STATUS_CODES)[number];
interface TitleBody {
  title: string;
  body: string;
}

/** Dial numbers passed into copy (from legalConstants.ts via dialNumberOf). */
export interface DialNumbers {
  police: string;
  helpline: string;
}

export interface ReminderParams {
  /** Already formatted for the UI language. */
  date: string;
  caseRef: string;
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
    /** Sample Leichte Sprache / Easy Read version (needs professional review). */
    easy: {
      intro: string;
      deviceTitle: string;
      deviceItems: readonly string[];
    };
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
    quickCapture: string;
    sealedStatus: string;
    activityHeading: string;
    inboxWaiting: (count: number) => string;
    openVault: string;
    remindersHeading: string;
    remindersNote: string;
    reminders: Record<DemoReminderCode, { title: string; body: (p: ReminderParams) => string }>;
    caseRefsHeading: string;
    contactsHeading: string;
    contactRoles: Record<ContactRole, string>;
    maintenanceTitle: string;
    maintenanceBody: (period: string, due: string, received: string) => string;
    maintenanceNote: string;
    privacyLink: string;
  };
  persona: {
    groupLabel: string;
    names: Record<PersonaId, string>;
    descriptions: Record<PersonaId, string>;
    switchNote: string;
  };
  capture: {
    title: string;
    intro: string;
    simulatedNote: string;
    step1: string;
    inputs: Record<CaptureInput, TitleBody>;
    step2: string;
    quickTextLabel: string;
    quickTextHint: string;
    step3: string;
    sealAndClose: string;
    change: string;
    /** Sample Leichte Sprache / Easy Read version (needs professional review). */
    easy: {
      intro: string;
      step1: string;
      inputs: Record<CaptureInput, string>;
      step2: string;
      step3: string;
    };
  };
  voiceWarning: {
    title: string;
    body: string;
    legalIntro: string;
    confirm: string;
    cancel: string;
  };
  seal: {
    title: string;
    disclaimer: string;
    fingerprint: string;
    sealedAt: string;
  };
  vault: {
    title: string;
    intro: string;
    rawInboxHeading: string;
    curatedHeading: string;
    otherHeading: string;
    inboxEmpty: string;
    curatedEmpty: string;
    startTriage: string;
    triageNote: (max: number) => string;
    open: (summary: string) => string;
    back: string;
    capturedAt: string;
    uploadedAt: string;
    voiceAck: string;
    detailHeading: string;
    fileName: string;
  };
  triage: {
    title: string;
    progress: (index: number, total: number) => string;
    stop: string;
    decisionsLabel: string;
    decisions: Record<TriageDecision, TitleBody>;
    objectiveFactsLabel: string;
    dailyLifeImpactLabel: string;
    optional: string;
    doneTitle: string;
    doneBody: string;
    backToVault: string;
  };
  media: {
    blurredNote: (days: number) => string;
    show: string;
    hide: string;
    previewLabel: (summary: string) => string;
    audioLabel: string;
  };
  translation: {
    heading: string;
    original: (language: string) => string;
    draft: (language: string) => string;
    watermark: string;
  };
  notes: {
    heading: string;
    intro: string;
    empty: string;
    addLabel: string;
    kindLabel: string;
    add: string;
    kinds: Record<ContextNoteKind, string>;
  };
  patterns: {
    title: string;
    intro: string;
    windowNote: (weeks: number) => string;
    totalLine: (total: number) => string;
    firstLastWeek: (first: number, last: number) => string;
    weeklyHeading: string;
    weeklyTotalHeading: string;
    hourHeading: string;
    dayPartHeading: string;
    dayParts: Record<DayPart, string>;
    channels: Record<ContactChannel, string>;
    weekOf: (date: string) => string;
    hourOf: (hour: string) => string;
    countHeader: string;
    periodHeader: string;
    showTable: string;
    hideTable: string;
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
  export: {
    title: string;
    intro: string;
    selectorLabel: string;
    audienceHints: Record<ExportAudience, string>;
    futurePhase: string;
    print: string;
    printNote: string;
    previewLabel: (audience: string) => string;
    sheetTitle: (audience: string) => string;
    preparedOn: (date: string) => string;
    disclaimersHeading: string;
    referencesHeading: string;
    referencesNote: string;
    curatedOnlyNote: string;
    noExhibits: string;
    sections: {
      chronology: string;
      kesbChronology: string;
      contactSummary: string;
      hashManifest: string;
      exhibitIndex: string;
      complianceLog: string;
      maintenance: string;
      authorityTable: string;
      keyDates: string;
      contacts: string;
      safetyStatus: string;
      questions: string;
      emergencyDistinction: string;
    };
    exhibit: {
      ref: string;
      capturedAt: string;
      uploadedAt: string;
      kindCategory: string;
      immutableOriginal: string;
      fileName: string;
      notes: string;
      voiceAckYes: string;
      voiceAckLabel: string;
      translationFlag: string;
      sealFingerprint: string;
    };
    contactSummary: {
      intro: (weeks: number) => string;
      total: (total: number) => string;
      firstLast: (first: number, last: number) => string;
      byChannel: string;
      byDayPart: string;
      patternOnlyNote: string;
    };
    complianceEmpty: string;
    maintenanceStubNote: string;
    maintenanceNone: string;
    authorityRef: string;
    authorityAgency: string;
    noCases: string;
    safetyStatusIntro: string;
    safetyStatus: Record<SafetyStatusCode, string>;
    safetyStatusNoneTicked: string;
    questions: readonly string[];
    emergencyIntro: string;
    complaintReminder: string;
    migration: {
      title: string;
      body: string;
      whySeparate: readonly string[];
      indicatorsHeading: string;
      contactsHeading: string;
      notPrintable: string;
    };
  };
  caseHub: {
    title: string;
    intro: string;
    sectionsLabel: string;
    sections: Record<CaseHubSection, { title: string; hint: string }>;
    stubBadge: string;
    agencies: {
      heading: string;
      intro: string;
      caseRef: string;
      contactRole: string;
      ordersHeading: string;
      noOrders: string;
      period: (start: string, end: string | null) => string;
      overlapHeading: string;
      overlapBetween: (first: string, second: string) => string;
      watchesHeading: string;
      watches: Record<DeadlineWatchCode, { title: string; body: (p: ReminderParams) => string }>;
    };
    coParenting: {
      heading: string;
      intro: string;
      emptyTitle: string;
      emptyBody: string;
      everydayHeading: string;
      everydayIntro: string;
      entriesHeading: string;
      myResponse: string;
      addedInSession: string;
      openForm: string;
      closeForm: string;
      formHeading: string;
      sessionOnly: string;
      scopeLabel: string;
      typeLabel: string;
      factsLabel: string;
      factsHint: string;
      responseLabel: string;
      save: string;
      savedStatus: string;
    };
    maintenance: {
      heading: string;
      intro: string;
      emptyTitle: string;
      emptyBody: string;
      tableCaption: string;
      month: string;
      ordered: string;
      received: string;
      notYetReceived: string;
      total: string;
      checklistHeading: (month: string) => string;
      done: string;
      notYetDone: string;
      albvHeading: string;
      albvIntro: string;
    };
  };
  a11y: {
    groupLabel: string;
    highContrast: string;
    easyLanguage: string;
    easyLanguageNote: string;
    sampleBadge: string;
  };
  rights: {
    title: string;
    intro: string;
    openDirectory: string;
    pathwaysHeading: string;
    pathwaysIntro: string;
    anchorsHeading: string;
    notTodayHeading: string;
    pathways: Record<PathwayId, { title: string; summary: (n: DialNumbers) => string; notToday: string }>;
    /** Sample Leichte Sprache / Easy Read sentences for the Immediate Safety card. */
    immediateSafetyEasy: (n: DialNumbers) => readonly string[];
    mythsHeading: string;
    mythsIntro: string;
    mythLabel: string;
    realityHeading: string;
    askLawyer: string;
    statusesLabel: string;
    myths: Record<MythId, { myth: string; reality: (n: DialNumbers) => string }>;
    directory: {
      title: string;
      intro: string;
      close: string;
      tiers: Record<DirectoryTier, { heading: string; intro: string }>;
      website: string;
      websiteNote: string;
      callPrepHeading: string;
      callPrepBody: string;
      openCallPrep: string;
    };
  };
  labels: {
    orderKind: Record<OrderKind, string>;
    orderTerm: Record<OrderTerm, string>;
    authorityContactRole: Record<AuthorityContactRole, string>;
    maintenanceDoc: Record<MaintenanceDocCode, string>;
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
    capture: 'Capture',
    timeline: 'Evidence Vault',
    patterns: 'Patterns',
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
    easy: {
      intro: 'Take your time. You do not have to decide anything today.',
      deviceTitle: 'Is this phone safe?',
      deviceItems: [
        'Does another person know your phone code? Then this person can maybe open the app.',
        'Do you share an iCloud account or a Google account? Then the other person can maybe see your photos.',
        'Some apps secretly watch a phone. They are called spy apps.',
        'If you can: use a phone that only you can open.',
      ],
    },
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
    quickCapture: 'Quick capture',
    sealedStatus: 'Sealed into your Raw Inbox. Nothing else is needed now.',
    activityHeading: 'Recently saved',
    inboxWaiting: (n) =>
      n === 0 ? 'Your Raw Inbox is empty.' : n === 1 ? '1 item is waiting in your Raw Inbox. No rush.' : `${n} items are waiting in your Raw Inbox. No rush.`,
    openVault: 'Open Evidence Vault',
    remindersHeading: 'Reminders',
    remindersNote: 'Shown in the app only. No push messages.',
    reminders: {
      complaintWindow: {
        title: 'Complaint deadlines',
        body: () =>
          'Some offences are only prosecuted if a criminal complaint (Strafantrag) is filed within a set time. Ask your lawyer or Opferhilfe how this applies to you.',
      },
      counsellingAppointment: {
        title: 'Counselling appointment (fictional)',
        body: ({ date }) => `${date}, in the morning at the counselling centre.`,
      },
      hearingPrep: {
        title: 'Court hearing (fictional)',
        body: ({ date, caseRef }) =>
          `${date}, case ${caseRef}. Your lawyer can help you decide which items to bring.`,
      },
    },
    caseRefsHeading: 'Case references (fictional)',
    contactsHeading: 'Your contacts (fictional)',
    contactRoles: { Lawyer: 'Lawyer', Counsellor: 'Counselling', TrustedPerson: 'Trusted person' },
    maintenanceTitle: 'Maintenance note (fictional)',
    maintenanceBody: (period, due, received) => `${period}: ${received} received of ${due} agreed.`,
    maintenanceNote: 'See Case Hub & Trackers → Maintenance for every month.',
    privacyLink: 'Who can see this?',
  },
  persona: {
    groupLabel: 'Demo persona',
    names: { A: 'A: Ex-partner contact', B: 'B: Co-parenting' },
    descriptions: {
      A: 'Fictional: unmarried ex-partner, no children, repeated unwanted contact.',
      B: 'Fictional: separated parents in Zurich, care and maintenance questions.',
    },
    switchNote: 'Switching loads that persona’s fictional data and clears anything captured in this session.',
  },
  capture: {
    title: 'Quick capture',
    intro: 'About 15 seconds. You can sort it later, or never.',
    simulatedNote: 'Simulated: this demo never opens your camera, microphone or files.',
    step1: 'What are you saving?',
    inputs: {
      ScreenshotOrFile: { title: 'Screenshot / File', body: 'A picture of a message, a photo or a document.' },
      VoiceMemo: { title: 'Voice memo', body: 'A voicemail you received or your own spoken note.' },
      QuickText: { title: 'Quick text', body: 'A few words about what happened.' },
    },
    step2: 'Which area fits best?',
    quickTextLabel: 'Short note (optional)',
    quickTextHint: 'You can leave this empty. The time is added automatically.',
    step3: 'Ready',
    sealAndClose: 'Seal & Close',
    change: 'Change',
    easy: {
      intro: 'This takes about 15 seconds. You can sort it later. Or never.',
      step1: 'What do you want to save?',
      inputs: {
        ScreenshotOrFile: 'A picture or a document.',
        VoiceMemo: 'A voice message you got. Or your own voice note.',
        QuickText: 'A few words.',
      },
      step2: 'Choose one topic.',
      step3: 'Save it. Then you are done.',
    },
  },
  voiceWarning: {
    title: 'Before you add a voice memo',
    body: 'Secretly recording someone else’s private conversation can itself be a criminal offence in Switzerland. A voicemail left for you, or your own spoken note, is different. If you are unsure, please talk to a lawyer or Opferhilfe before adding a recording.',
    legalIntro: 'General information, not legal advice:',
    confirm: 'I understand, continue',
    cancel: 'Go back',
  },
  seal: {
    title: 'Simulated seal (ZertES / eIDAS style)',
    disclaimer: 'Proves file existence and integrity from upload time only, not authenticity prior to upload.',
    fingerprint: 'Demo fingerprint',
    sealedAt: 'Sealed at',
  },
  vault: {
    title: 'Evidence Vault',
    intro: 'New items wait in the Raw Inbox until you decide what to do with them. Originals are never changed.',
    rawInboxHeading: 'Raw Inbox',
    curatedHeading: 'Curated Timeline',
    otherHeading: 'Pattern-only and archived',
    inboxEmpty: 'Nothing is waiting. That is fine.',
    curatedEmpty: 'Nothing here yet.',
    startTriage: 'Start a short sorting session',
    triageNote: (max) => `Up to ${max} items, then a pause. You can stop at any time.`,
    open: (summary) => `Open: ${summary}`,
    back: 'Back to the vault',
    capturedAt: 'Captured',
    uploadedAt: 'Saved in the app',
    voiceAck: 'The recording warning was acknowledged before this was added.',
    detailHeading: 'Item details',
    fileName: 'File name',
  },
  triage: {
    title: 'Sorting session',
    progress: (i, n) => `Item ${i} of ${n}`,
    stop: 'Stop for now',
    decisionsLabel: 'What should happen with this item?',
    decisions: {
      IncludeInDossier: { title: 'Include in dossier', body: 'Moves it to your Curated Timeline.' },
      PatternCountOnly: { title: 'Keep for pattern count only', body: 'Counted in Patterns, not shown in the timeline.' },
      Archive: { title: 'Archive', body: 'Kept safely out of view. Nothing is deleted.' },
    },
    objectiveFactsLabel: 'What happened (facts only)',
    dailyLifeImpactLabel: 'How it affected your day',
    optional: 'optional',
    doneTitle: 'Session finished',
    doneBody: 'That is enough for now. Nothing else needs a decision tonight.',
    backToVault: 'Back to the vault',
  },
  media: {
    blurredNote: (days) => `Preview softened because this item is older than ${days} days.`,
    show: 'Show preview',
    hide: 'Soften preview again',
    previewLabel: (summary) => `Simulated preview: ${summary}`,
    audioLabel: 'Simulated audio. There is no playback in this demo.',
  },
  translation: {
    heading: 'Original and draft translation',
    original: (language) => `Original (${language}), never changed`,
    draft: (language) => `Draft translation (${language})`,
    watermark: 'Unbeglaubigte Arbeitsübersetzung / Uncertified Draft — For Triage Only',
  },
  notes: {
    heading: 'Context notes',
    intro: 'Each note is dated and added below the original. It never changes the original.',
    empty: 'No notes yet.',
    addLabel: 'New context note',
    kindLabel: 'Type of note',
    add: 'Add dated note',
    kinds: { General: 'General note', ObjectiveFacts: 'Facts', DailyLifeImpact: 'Effect on daily life' },
  },
  patterns: {
    title: 'Patterns',
    intro: 'Counts and times only. This view does not interpret what they mean. Your lawyer or Opferhilfe can help with that.',
    windowNote: (weeks) =>
      `Last ${weeks} weeks: your contact log plus items you chose to include or count.`,
    totalLine: (n) => `${n} logged contacts in this period.`,
    firstLastWeek: (first, last) => `Oldest week: ${first}. Most recent week: ${last}.`,
    weeklyHeading: 'Contacts per week',
    weeklyTotalHeading: 'Weekly total over time',
    hourHeading: 'Time of day',
    dayPartHeading: 'By part of the day',
    dayParts: {
      Morning: 'Morning (06:00–12:00)',
      Afternoon: 'Afternoon (12:00–18:00)',
      Evening: 'Evening (18:00–22:00)',
      Night: 'Night (22:00–06:00)',
    },
    channels: { Message: 'Messages', Call: 'Calls', VoiceMessage: 'Voicemails', HandoverChange: 'Handover changes' },
    weekOf: (date) => `Week from ${date}`,
    hourOf: (hour) => `${hour}:00`,
    countHeader: 'Count',
    periodHeader: 'Period',
    showTable: 'Show the numbers as a table',
    hideTable: 'Hide the table',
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
  export: {
    title: 'Export',
    intro:
      'Choose who the print view is for. Only items you placed in your Curated Timeline are included. Nothing leaves this browser: printing is done by your own device.',
    selectorLabel: 'Who is this print view for?',
    audienceHints: {
      PoliceProsecutor: 'Chronology, contact counts, unmodified originals.',
      Kesb: 'Child-related events and observable daily-life impact only.',
      CivilCourt: 'Exhibit index, order and handover log, maintenance overview.',
      CallPrepCard: 'One page for a call with a counsellor or lawyer.',
      MigrationsamtStub: 'Future phase. Explains why this is kept separate.',
    },
    futurePhase: 'Future phase',
    print: 'Print this view',
    printNote: 'Opens your browser’s print dialog. App controls are not printed.',
    previewLabel: (a) => `Print preview: ${a}`,
    sheetTitle: (a) => `Demo dossier: ${a}`,
    preparedOn: (d) => `Prepared on ${d} from fictional demo data.`,
    disclaimersHeading: 'Please read first',
    referencesHeading: 'Legal references (general information)',
    referencesNote: 'Ask your lawyer or Opferhilfe how these apply to you.',
    curatedOnlyNote:
      'Includes Curated Timeline items only. Raw Inbox and Archived items are never included. Pattern-only items appear as counts only.',
    noExhibits: 'No items in your Curated Timeline match this view yet. That is fine: nothing needs to be added tonight.',
    sections: {
      chronology: 'Chronology of curated items',
      kesbChronology: 'Child-related events (observable events logged by user)',
      contactSummary: 'Contact frequency and timing (counts only)',
      hashManifest: 'Simulated fingerprint manifest',
      exhibitIndex: 'Exhibit index',
      complianceLog: 'Order, procedure and handover log',
      maintenance: 'Maintenance overview (stub)',
      authorityTable: 'Authorities and case references (fictional)',
      keyDates: 'Key dates',
      contacts: 'Contacts (fictional)',
      safetyStatus: 'Current situation (as I describe it)',
      questions: 'Questions I want to ask',
      emergencyDistinction: 'Which number for what',
    },
    exhibit: {
      ref: 'Exhibit',
      capturedAt: 'Event time (as stated by user)',
      uploadedAt: 'Uploaded to app',
      kindCategory: 'Type / category',
      immutableOriginal: 'Immutable original',
      fileName: 'File',
      notes: 'Dated notes',
      voiceAckLabel: 'Recording-law warning',
      voiceAckYes: 'Acknowledged before upload',
      translationFlag: 'Foreign-language exhibit: uncertified draft translation attached',
      sealFingerprint: 'Simulated fingerprint',
    },
    contactSummary: {
      intro: (w) => `Objective counts over the last ${w} weeks, from the contact log and items you chose to count.`,
      total: (n) => `${n} logged contacts in total.`,
      firstLast: (f, l) => `First week: ${f}. Most recent week: ${l}.`,
      byChannel: 'By channel',
      byDayPart: 'By time of day',
      patternOnlyNote: 'Pattern-only items are counted here but are not listed as exhibits.',
    },
    complianceEmpty: 'No order, procedure or handover items in the Curated Timeline.',
    maintenanceStubNote: 'Most recent month only. The Case Hub maintenance tracker lists every month.',
    maintenanceNone: 'No maintenance entries for this persona.',
    authorityRef: 'Reference',
    authorityAgency: 'Authority',
    noCases: 'No case references recorded.',
    safetyStatusIntro: 'Tick only what you want to share. These are your own words, not an assessment.',
    safetyStatus: {
      safePlaceNow: 'I am in a safe place right now.',
      canTalkFreely: 'I can talk freely on this phone.',
      childrenWithMe: 'My children are with me.',
      needInterpreter: 'I would like an interpreter.',
    },
    safetyStatusNoneTicked: 'Nothing ticked. I will describe this on the call if I want to.',
    questions: [
      'What support can I get without making a police report?',
      'Which documents should I bring to a first appointment?',
      'Are there deadlines I should know about for my situation?',
      'Can someone come with me to appointments?',
    ],
    emergencyIntro: 'Emergency numbers are for acute emergencies. The counselling line is for talking things through, any time.',
    complaintReminder:
      'Some offences are only prosecuted if a criminal complaint is filed within a set time. Ask your lawyer or Opferhilfe how this applies to you.',
    migration: {
      title: 'Migration office: future phase',
      body: 'This view is a preview only. Residence-law documentation is planned for a later phase and kept separate from the other exports.',
      whySeparate: [
        'Residence decisions follow their own rules and always need an individual review of your situation.',
        'The documents that matter are different (for example support-centre letters, shelter confirmations, orders and medical or police records).',
        'A wrong or incomplete submission can have lasting consequences, so specialist advice comes first.',
      ],
      indicatorsHeading: 'What the law refers to (general information)',
      contactsHeading: 'Where to get advice first',
      notPrintable: 'No print view is offered for this phase.',
    },
  },
  caseHub: {
    title: 'Case Hub & Trackers',
    intro: 'Authorities, orders, co-parenting notes and maintenance in one place. All data here is fictional.',
    sectionsLabel: 'Case Hub sections',
    sections: {
      agencies: { title: 'Case Hub (Agencies & Orders)', hint: 'Authorities, case references, logged orders and dates.' },
      coParenting: { title: 'Co-Parenting Log', hint: 'Everyday and major decisions, handovers, your calm replies.' },
      maintenance: { title: 'Maintenance / ALBV Tracker', hint: 'Ordered and received amounts per month.' },
    },
    stubBadge: 'Phase 2 Stub',
    agencies: {
      heading: 'Authorities and case references',
      intro: 'One card per authority. References are fictional demo numbers.',
      caseRef: 'Reference',
      contactRole: 'Your contact there',
      ordersHeading: 'Logged orders and procedures',
      noOrders: 'No orders logged for this case.',
      period: (start, end) => (end ? `From ${start} to ${end}` : `From ${start}, no end date logged`),
      overlapHeading: 'Note on two logged orders',
      overlapBetween: (first, second) => `Logged at: ${first} and ${second}.`,
      watchesHeading: 'Dates to keep in view',
      watches: {
        hearingDate: {
          title: 'Court hearing (fictional)',
          body: ({ date, caseRef }) => `${date}, case ${caseRef}. Your lawyer can help you decide which items to bring.`,
        },
        kesbConversation: {
          title: 'KESB conversation (fictional)',
          body: ({ date, caseRef }) => `${date}, case ${caseRef}. You could note your questions beforehand.`,
        },
        orderEndDate: {
          title: 'Logged end date of an order (fictional)',
          body: ({ date, caseRef }) =>
            `The order logged in case ${caseRef} is noted as ending on ${date}. Ask your lawyer what this means for you.`,
        },
        albvDocuments: {
          title: 'Documents for the maintenance advance',
          body: ({ caseRef }) =>
            `Case ${caseRef}. Advance-payment rules include a document cut-off. Ask the maintenance collection service which documents they need and by when.`,
        },
        complaintWindow: {
          title: 'Complaint deadlines',
          body: () =>
            'Some offences are only prosecuted if a criminal complaint (Strafantrag) is filed within a set time. Ask your lawyer or Opferhilfe how this applies to you.',
        },
      },
    },
    coParenting: {
      heading: 'Co-Parenting Log',
      intro: 'Short, factual entries about care decisions and handovers. Facts first; your calm reply beside them.',
      emptyTitle: 'Nothing to log here',
      emptyBody: 'This demo profile has no children, so the co-parenting log stays empty. That is fine.',
      everydayHeading: 'Everyday and major decisions',
      everydayIntro: 'General information on who decides everyday care matters. Ask your lawyer or Opferhilfe how this applies to you.',
      entriesHeading: 'Logged entries',
      myResponse: 'My response',
      addedInSession: 'Added in this session',
      openForm: 'Preview logging an entry',
      closeForm: 'Close the form',
      formHeading: 'New co-parenting entry',
      sessionOnly: 'Kept in this tab’s memory only. Nothing is sent anywhere.',
      scopeLabel: 'Type of decision',
      typeLabel: 'What kind of entry is this?',
      factsLabel: 'What happened (facts only)',
      factsHint: 'Who, what, when, where. No need to explain why.',
      responseLabel: 'My response (optional)',
      save: 'Save entry',
      savedStatus: 'Entry saved for this session.',
    },
    maintenance: {
      heading: 'Maintenance / ALBV Tracker',
      intro: 'Ordered and received amounts per month, as you logged them. The app does not check or calculate entitlements.',
      emptyTitle: 'No maintenance entries',
      emptyBody: 'This demo profile has no maintenance arrangement, so there is nothing to track here.',
      tableCaption: 'Maintenance per month (fictional)',
      month: 'Month',
      ordered: 'Ordered',
      received: 'Received',
      notYetReceived: 'Not yet received',
      total: 'Total',
      checklistHeading: (month) => `Documents for ${month}`,
      done: 'Collected',
      notYetDone: 'Still to collect',
      albvHeading: 'Advance payments and collection help',
      albvIntro: 'General information on cantonal advance payments. Ask the maintenance collection service or your lawyer how this applies to you.',
    },
  },
  a11y: {
    groupLabel: 'Display options',
    highContrast: 'High contrast',
    easyLanguage: 'Sample Leichte Sprache / Easy Read',
    easyLanguageNote:
      'Shown on 3 sample screens only: Safe Entry, Quick capture and the first Rights card. Needs professional Easy-Language review before any pilot.',
    sampleBadge: 'Sample Easy Read: needs professional review',
  },
  rights: {
    title: 'Know your rights & find support',
    intro: 'General information about Swiss and Zurich law, and where to find help. Take only what you need today.',
    openDirectory: 'Open support directory',
    pathwaysHeading: 'Four starting points',
    pathwaysIntro: 'Choose the one closest to your situation. You can stop at any time.',
    anchorsHeading: 'Where this comes from',
    notTodayHeading: 'What you do NOT have to decide today',
    pathways: {
      immediateSafety: {
        title: 'Immediate safety',
        summary: ({ police, helpline }) =>
          `If you are not safe right now, call ${police}: the police can order a violent partner out of your home, even if only their name is on the lease. You can also call ${helpline} for free, confidential advice, or go to a women’s shelter with a secret address without money or a police report.`,
        notToday: 'You do not have to decide today whether to divorce, press criminal charges or move permanently.',
      },
      postSeparationChildren: {
        title: 'Post-separation & children',
        summary: () =>
          'Children who see or hear violence have their own right to free victim support, and under joint parental authority you still decide everyday care alone. If handovers feel unsafe, you can ask a court or KESB for supervised handovers instead of facing your ex-partner alone.',
        notToday: 'You do not have to renegotiate custody or answer hostile co-parenting messages tonight.',
      },
      moneyHousing: {
        title: 'Money & housing',
        summary: () =>
          'Married spouses do not need permission to separate, and a judge can assign the family home to you even if the lease is only in your partner’s name. If court-ordered maintenance goes unpaid, your municipality’s Alimentenhilfe offers free collection and, for children, advance payments.',
        notToday: 'You do not have to file for divorce or settle long-term finances today.',
      },
      residenceWork: {
        title: 'Residence & work',
        summary: () =>
          'Since 1 January 2025, revised residence rules give survivors of domestic violence with B, L and F permits stronger protection, although solid documentation is needed. Your employer has no right to know your health details or that you experienced domestic violence.',
        notToday: 'You do not have to resign from your job or sign immigration papers under pressure tonight.',
      },
    },
    immediateSafetyEasy: ({ police, helpline }) => [
      `Are you afraid right now? Call the police straight away: ${police}.`,
      `Do you want free help without going to the police? Call ${helpline}. Day and night.`,
    ],
    mythsHeading: 'Common myths vs. what Swiss law generally says',
    mythsIntro: 'Things people are sometimes told. General information, not legal advice.',
    mythLabel: 'Common myth',
    realityHeading: 'What Swiss law generally says — your situation may differ',
    askLawyer: 'Ask your lawyer or Opferhilfe how this applies to you.',
    statusesLabel: 'Review status of the cited sources',
    myths: {
      deportation: {
        myth: '“If you leave me, you’ll be deported immediately.”',
        reality: () =>
          'Since 1 January 2025, revised residence rules protect survivors of domestic violence with B, L and F permits (and their children, and unmarried partners in hardship cases), regardless of how long the marriage lasted. Solid evidence is still needed, so it helps to contact FIZ or a migration lawyer early.',
      },
      jointCustodyVeto: {
        myth: '“With joint custody, I can veto every doctor visit or haircut.”',
        reality: () =>
          'The parent who is caring for the child generally decides everyday and urgent matters alone. Joint agreement is generally needed only for major decisions, such as moving abroad or changing schools.',
      },
      oneYearApart: {
        myth: '“After a year apart, the police can’t touch me anymore.”',
        reality: () =>
          'Serious offences such as coercion or sexual violence are generally prosecuted automatically. After a year apart, threats, assaults and persistent unwanted contact are still offences, but they are generally prosecuted only if a criminal complaint (Strafantrag) is filed within 3 months.',
      },
      leaseInMyName: {
        myth: '“The lease is only in my name. Leave and you’re on the street.”',
        reality: () =>
          'In Zurich, the police can order a violent partner out of the home regardless of whose name is on the lease. In separation or divorce proceedings for married couples, courts generally assign the family home based on need and the children’s stability. Unmarried partners generally do not have the same long-term lease rights.',
      },
      supportNeedsCharges: {
        myth: '“You can’t get victim support or a shelter without pressing charges.”',
        reality: ({ helpline }) =>
          `Free, anonymous counselling on ${helpline}, emergency aid from victim support (Soforthilfe) and admission to a women’s shelter generally do not require a police report (Strafanzeige).`,
      },
      noBruises: {
        myth: '“Nothing counts without bruises.”',
        reality: () =>
          'Psychological violence, threats, coercion and persistent unwanted contact are generally recognised for police orders, civil protection orders, victim support and residence questions. Written notes and medical records are important.',
      },
      kesbTakesChildren: {
        myth: '“I’ll report you to KESB and they’ll take the kids.”',
        reality: () =>
          'A report to KESB (Gefährdungsmeldung) is not proof of anything. KESB generally has to look into it objectively, hear you in person, let you see the file and act proportionately.',
      },
      maintenanceAndDebt: {
        myth: '“I’ll stop paying maintenance and ruin your credit with debt collections.”',
        reality: () =>
          'Municipalities offer free help collecting maintenance, can block pension cash-outs and can advance child maintenance. Against an unjustified debt collection (Betreibung) you can object (Rechtsvorschlag) within 10 days, and later ask that it be hidden from third parties.',
      },
    },
    directory: {
      title: 'Support directory',
      intro: 'Three different kinds of help. Each number is for something different.',
      close: 'Close',
      tiers: {
        emergency: {
          heading: 'Immediate life-threatening emergency',
          intro: 'Police and ambulance dispatch. Call if someone is hurt or you are not safe right now.',
        },
        counselling: {
          heading: 'Free, confidential 24/7 violence counselling',
          intro: 'Not emergency dispatch. Someone listens, explains your options and helps you plan.',
        },
        support: {
          heading: '24/7 emotional support & specialist services',
          intro: 'For when everything feels like too much, or for help with shelter, residence or debt.',
        },
      },
      website: 'Website',
      websiteNote: 'Websites open in a new tab and will appear in your browser history.',
      callPrepHeading: 'Preparing for a call?',
      callPrepBody:
        'The 1-page call prep card sums up your orders, dates and needs, so you do not have to tell everything again.',
      openCallPrep: 'Open 1-Page Call Prep Card',
    },
  },
  labels: {
    orderKind: {
      ContactRestriction: 'Contact restriction',
      HandoverSchedule: 'Handover schedule (unsupervised)',
      MaintenanceOrder: 'Maintenance order',
      ClarificationOngoing: 'Clarification in progress',
      CollectionRequest: 'Collection request filed',
    },
    orderTerm: { Contact: 'Contact', Handover: 'Handovers', Money: 'Money' },
    authorityContactRole: {
      CaseOfficer: 'Case officer',
      CourtClerk: 'Court clerk',
      KesbCaseworker: 'KESB caseworker',
      ProsecutorOffice: 'Prosecutor’s office',
      AlimentenhilfeCaseworker: 'Collection caseworker',
    },
    maintenanceDoc: {
      CourtDecision: 'Court decision or agreement',
      BankStatements: 'Bank statements for the month',
      ProofOfResidence: 'Proof of residence',
    },
    evidenceKind: { File: 'File', Photo: 'Photo', Voice: 'Voice', Text: 'Text' },
    captureCategory: {
      MessageOrContact: 'Message / Contact',
      ChildOrHandover: 'Child / Handover',
      MoneyOrMaintenance: 'Money / Maintenance',
      AuthorityOrOrder: 'Authority / Order',
      SafetyOrPhysical: 'Safety / Physical',
    },
    evidenceStage: {
      RawInbox: 'Raw Inbox',
      CuratedTimeline: 'Curated Timeline',
      PatternOnly: 'Pattern count only',
      Archived: 'Archived',
    },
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
