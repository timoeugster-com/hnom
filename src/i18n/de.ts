import type { Dictionary } from './en';

// German copy is a draft pending native-speaker review (PLAN.md, Step 5 Audit).
export const de: Dictionary = {
  common: {
    demoBanner: 'Demo-Prototyp: nur fiktive Daten. Keine Rechtsberatung.',
    demoBadge: 'Simuliert / Demo',
    languageToggle: 'English',
    setupPlaceholderTitle: 'Einrichtung abgeschlossen',
    setupPlaceholderBody: 'Die App-Oberfläche folgt in Pass 1.',
  },
  labels: {
    evidenceKind: { File: 'Datei', Photo: 'Foto', Voice: 'Sprachaufnahme', Text: 'Text' },
    captureCategory: {
      MessageOrContact: 'Nachricht / Kontakt',
      ChildOrHandover: 'Kind / Übergabe',
      MoneyOrMaintenance: 'Geld / Unterhalt',
      AuthorityOrOrder: 'Behörde / Verfügung',
      SafetyOrPhysical: 'Sicherheit / Körperlich',
    },
    evidenceStage: { RawInbox: 'Eingang', CuratedTimeline: 'Geordnete Chronologie' },
    timelineEntryType: {
      ContactByOtherParty: 'Kontakt durch andere Partei',
      FilingByOtherParty: 'Eingabe der anderen Partei',
      MyActionTaken: 'Mein Schritt',
      AuthorityAction: 'Handlung einer Behörde',
      ChildRelatedObservation: 'Beobachtung zum Kind',
      ContextNote: 'Kontextnotiz',
    },
    exportAudience: {
      PoliceProsecutor: 'Polizei / Staatsanwaltschaft',
      Kesb: 'KESB',
      CivilCourt: 'Zivilgericht',
      CallPrepCard: '1-seitige Gesprächsvorbereitung',
      MigrationsamtStub: 'Migrationsamt (Vorschau)',
    },
    agencyType: {
      Police: 'Polizei',
      Prosecutor: 'Staatsanwaltschaft',
      CivilCourt: 'Zivilgericht',
      Kesb: 'KESB',
      MigrationOffice: 'Migrationsamt',
      Alimentenhilfe: 'Alimentenhilfe',
      VictimSupport: 'Opferhilfe',
    },
    decisionScope: { Everyday: 'Alltägliche Entscheidung', Major: 'Wichtige Entscheidung' },
    verificationStatus: {
      verified: 'Geprüft',
      unverified: 'Noch nicht geprüft',
      'needs-lawyer': 'Rechtliche Prüfung nötig',
    },
  },
};
