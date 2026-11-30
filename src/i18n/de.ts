import type { Dictionary } from './en';

// German copy is a draft pending native-speaker review (PLAN.md, Step 5 Audit).
export const de: Dictionary = {
  common: {
    demoBanner: 'Demo-Prototyp: nur fiktive Daten. Keine Rechtsberatung.',
    demoBannerLabel: 'Demo',
    demoBadge: 'Simuliert / Demo',
    languageLabel: 'Sprache',
    back: 'Zurück',
    continue: 'Weiter',
  },
  chrome: {
    quickExit: 'Schnell verlassen',
    quickExitNote:
      'Öffnet eine Wetter-Seite. Der Browser-Verlauf wird dabei nicht gelöscht. Ein privates bzw. Inkognito-Fenster ist sicherer.',
    emergencyRegionLabel: 'Notruf- und Beratungsnummern',
    emergencyAcuteHeading: 'Akute Lebensgefahr',
    emergencyTalkHeading: 'Mit jemandem reden',
    callLabel: (label, number) => `${label}: ${number} anrufen`,
    mainNavLabel: 'Hauptbereiche',
  },
  tabs: {
    home: 'Start',
    capture: 'Erfassen & Tresor',
    timeline: 'Chronologie & Muster',
    export: 'Export',
    caseHub: 'Fälle & Übersichten',
    rights: 'Rechte & Hilfe',
    settings: 'Sicherheit & Einstellungen',
  },
  safeEntry: {
    title: 'Bevor Sie beginnen',
    intro: 'Nehmen Sie sich Zeit. Hier müssen Sie heute nichts entscheiden.',
    deviceTitle: 'Ist dieses Handy sicher?',
    deviceItems: [
      'Wenn jemand Ihren Handy-PIN kennt, kann diese Person die App eventuell öffnen.',
      'Wenn Sie ein iCloud- oder Google-Konto teilen, können Fotos, Backups und Ihr Surfverlauf sichtbar sein.',
      'Überwachungs-Apps (Stalkerware) können zeigen, was Sie auf dem Bildschirm tun, auch in dieser App.',
      'Nutzen Sie wenn möglich ein Gerät, auf das nur Sie Zugriff haben.',
    ],
    stalkerwareAdvice: (n) =>
      `Wenn Sie Überwachungssoftware vermuten, löschen Sie diese bitte nicht plötzlich: Das kann die Gefahr erhöhen. Besprechen Sie es zuerst mit einer Fachstelle, zum Beispiel unter ${n}.`,
    quickExitTitle: 'Schnell verlassen',
    quickExitBody:
      'Der Knopf «Schnell verlassen» oben ist immer da. Er ersetzt diese Seite durch eine Wetter-Seite. Der Browser-Verlauf wird dabei nicht gelöscht, darum ist ein privates bzw. Inkognito-Fenster sicherer.',
    start: 'Beginnen',
    wipedNotice: 'Alle Demo-Daten wurden gelöscht.',
  },
  signUp: {
    title: 'Ihr privater Name',
    body: 'Sie nutzen die App unter einem erfundenen Namen. Niemand sonst sieht ihn.',
    noPersonalData: 'Wir fragen nie nach Ihrem echten Namen, Ihrer E-Mail-Adresse oder Telefonnummer.',
    pseudonymLabel: 'Ihr privater Name',
    regenerate: 'Anderen Namen vorschlagen',
  },
  recovery: {
    title: 'Ihre Wiederherstellungs-Wörter',
    body: 'Nur mit diesen Wörtern kommen Sie auf einem neuen Gerät wieder in Ihr Konto.',
    noResetEmail:
      'Es gibt keine E-Mail zum Zurücksetzen des Passworts. Gehen die Wörter verloren, kann niemand das Konto wiederherstellen.',
    trustedPerson: 'Sie können die Wörter aufschreiben und einer Vertrauensperson geben.',
    phraseLabel: 'Wiederherstellungs-Wörter',
    acknowledge: 'Ich habe meine Wiederherstellungs-Wörter sicher aufbewahrt',
  },
  privacy: {
    title: 'Wer kann das sehen?',
    intro: 'In einfachen Worten: Das passiert mit dem, was Sie eingeben.',
    items: [
      {
        title: 'Nur dieser Browser-Tab',
        body: 'In dieser Demo bleibt alles im Speicher dieses Browser-Tabs. Es verschwindet, wenn Sie den Tab schliessen oder neu laden.',
      },
      {
        title: 'Kein Tracking',
        body: 'Es gibt keine Analyse-Tools, keine Tracker und keine Werbung. Nichts wird an einen Server gesendet.',
      },
      {
        title: 'Auch nicht die Betreiber',
        body: 'Im geplanten Design ist Ihr Tresor so verschlüsselt, dass die Betreiber ihn weder lesen noch herausgeben können.',
      },
      {
        title: 'Benachrichtigungen sind aus',
        body: 'Die App sendet nie Push-Nachrichten, SMS oder E-Mails. Erinnerungen erscheinen nur in der App, wenn Sie sie öffnen.',
      },
      {
        title: 'Was «Schnell verlassen» nicht kann',
        body: 'Der Browser-Verlauf wird nicht gelöscht. Ein privates bzw. Inkognito-Fenster ist sicherer.',
      },
    ],
    legalAnchorIntro: 'Rechtliche Grundlage, auf die sich das geplante Design bezieht:',
    finish: 'Zu meinem Bereich',
  },
  home: {
    greeting: (p) => `Hallo, ${p}`,
    pause: 'Heute Abend müssen Sie hier nichts entscheiden.',
    quietModeLabel: 'Ruhemodus',
    quietModeHint: 'Blendet gespeicherte Einträge aus. Erinnerungen bleiben sichtbar.',
    quietCard: {
      title: 'Alles ist gespeichert',
      body: 'Ihre Einträge sind sicher abgelegt. Sie können sie ansehen, wann immer Sie bereit sind.',
    },
    activityHeading: 'Zuletzt gespeichert',
    activity: {
      messageLogged: { title: 'Nachricht im Eingang gespeichert', body: 'Gestern Abend erfasst. Noch nicht sortiert.' },
      handoverNote: { title: 'Notiz zur Übergabe gespeichert', body: 'Übergabe am Samstag. Noch nicht sortiert.' },
      letterFiled: { title: 'Brief einer Behörde gespeichert', body: 'Foto eines Briefs. Noch nicht sortiert.' },
    },
    remindersHeading: 'Erinnerungen',
    remindersNote: 'Nur in der App. Keine Push-Nachrichten.',
    reminders: {
      complaintWindow: {
        title: 'Fristen für einen Strafantrag',
        body: 'Manche Delikte werden nur verfolgt, wenn innerhalb einer bestimmten Frist ein Strafantrag gestellt wird. Fragen Sie Ihre Anwältin, Ihren Anwalt oder die Opferhilfe, was für Sie gilt.',
      },
      counsellingAppointment: {
        title: 'Beratungstermin (fiktiv)',
        body: 'Donnerstagmorgen in der Beratungsstelle.',
      },
    },
    privacyLink: 'Wer kann das sehen?',
  },
  settings: {
    title: 'Sicherheit & Einstellungen',
    quietModeTitle: 'Ruhemodus',
    notificationsTitle: 'Benachrichtigungen',
    notificationsStatus: 'Aus. Erinnerungen erscheinen nur in der App.',
    privacyTitle: 'Datenschutz',
    privacyLink: 'Wer kann das sehen?',
    deleteTitle: 'Alles löschen',
    deleteBody:
      'Entfernt Ihren privaten Namen, Ihre Wiederherstellungs-Wörter und alles, was Sie in dieser Demo gespeichert haben, und führt zurück zum Anfang.',
  },
  deleteEverything: {
    button: 'Alles löschen',
    confirmTitle: 'Jetzt alles löschen?',
    confirmBody: 'Alle Demo-Daten in diesem Tab werden entfernt. Das kann nicht rückgängig gemacht werden.',
    confirm: 'Ja, alles löschen',
    cancel: 'Abbrechen',
  },
  placeholders: {
    arrivesIn: (n) => `Dieser Bereich folgt in Pass ${n}.`,
    screens: {
      capture: { title: 'Erfassen & Tresor', body: 'Nachricht, Foto, Datei oder Notiz in etwa 15 Sekunden sichern.' },
      timeline: { title: 'Chronologie & Muster', body: 'Gespeicherte Einträge ruhig und sachlich ordnen.' },
      export: { title: 'Export', body: 'Eine Druckansicht für eine bestimmte Behörde oder Beratungsstelle vorbereiten.' },
      caseHub: { title: 'Fälle & Übersichten', body: 'Behörden, Fallnummern und Notizen zur Elternschaft an einem Ort.' },
      rights: { title: 'Rechte & Hilfe', body: 'Allgemeine Informationen und wo Sie Hilfe finden. Keine Rechtsberatung.' },
    },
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
