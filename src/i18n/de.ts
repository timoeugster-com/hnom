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
    capture: 'Erfassen',
    timeline: 'Beweis-Tresor',
    patterns: 'Muster',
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
    easy: {
      intro: 'Nehmen Sie sich Zeit. Sie müssen heute nichts entscheiden.',
      deviceTitle: 'Ist Ihr Handy sicher?',
      deviceItems: [
        'Kennt eine andere Person Ihren Handy-Code? Dann kann diese Person die App vielleicht öffnen.',
        'Teilen Sie ein iCloud-Konto oder ein Google-Konto? Dann sieht die andere Person vielleicht Ihre Fotos.',
        'Manche Apps beobachten ein Handy heimlich. Das sind Spionage-Apps.',
        'Wenn es geht: Nehmen Sie ein Handy, das nur Sie öffnen können.',
      ],
    },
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
    quickCapture: 'Schnell erfassen',
    sealedStatus: 'Im Eingang versiegelt. Mehr ist jetzt nicht nötig.',
    activityHeading: 'Zuletzt gespeichert',
    inboxWaiting: (n) =>
      n === 0
        ? 'Ihr Eingang ist leer.'
        : n === 1
          ? '1 Eintrag wartet in Ihrem Eingang. Ohne Eile.'
          : `${n} Einträge warten in Ihrem Eingang. Ohne Eile.`,
    openVault: 'Beweis-Tresor öffnen',
    remindersHeading: 'Erinnerungen',
    remindersNote: 'Nur in der App. Keine Push-Nachrichten.',
    reminders: {
      complaintWindow: {
        title: 'Fristen für einen Strafantrag',
        body: () =>
          'Manche Delikte werden nur verfolgt, wenn innerhalb einer bestimmten Frist ein Strafantrag gestellt wird. Fragen Sie Ihre Anwältin, Ihren Anwalt oder die Opferhilfe, was für Sie gilt.',
      },
      counsellingAppointment: {
        title: 'Beratungstermin (fiktiv)',
        body: ({ date }) => `${date}, am Morgen in der Beratungsstelle.`,
      },
      hearingPrep: {
        title: 'Gerichtsverhandlung (fiktiv)',
        body: ({ date, caseRef }) =>
          `${date}, Verfahren ${caseRef}. Ihre Anwältin oder Ihr Anwalt kann mit Ihnen entscheiden, welche Einträge Sie mitnehmen.`,
      },
    },
    caseRefsHeading: 'Fallnummern (fiktiv)',
    contactsHeading: 'Ihre Kontakte (fiktiv)',
    contactRoles: { Lawyer: 'Anwältin / Anwalt', Counsellor: 'Beratung', TrustedPerson: 'Vertrauensperson' },
    maintenanceTitle: 'Notiz zum Unterhalt (fiktiv)',
    maintenanceBody: (period, due, received) => `${period}: ${received} erhalten von ${due} vereinbart.`,
    maintenanceNote: 'Alle Monate finden Sie unter Fälle & Übersichten → Unterhalt.',
    privacyLink: 'Wer kann das sehen?',
  },
  persona: {
    groupLabel: 'Demo-Persona',
    names: { A: 'A: Kontakt durch Ex-Partner', B: 'B: Getrennte Eltern' },
    descriptions: {
      A: 'Fiktiv: unverheiratet, keine Kinder, wiederholter unerwünschter Kontakt.',
      B: 'Fiktiv: getrennte Eltern in Zürich, Fragen zu Betreuung und Unterhalt.',
    },
    switchNote: 'Beim Wechsel werden die fiktiven Daten dieser Persona geladen und in dieser Sitzung Erfasstes entfernt.',
  },
  capture: {
    title: 'Schnell erfassen',
    intro: 'Etwa 15 Sekunden. Sortieren können Sie später oder nie.',
    simulatedNote: 'Simuliert: Diese Demo öffnet nie Ihre Kamera, Ihr Mikrofon oder Ihre Dateien.',
    step1: 'Was möchten Sie sichern?',
    inputs: {
      ScreenshotOrFile: { title: 'Screenshot / Datei', body: 'Ein Bild einer Nachricht, ein Foto oder ein Dokument.' },
      VoiceMemo: { title: 'Sprachmemo', body: 'Eine erhaltene Combox-Nachricht oder Ihre eigene gesprochene Notiz.' },
      QuickText: { title: 'Kurztext', body: 'Ein paar Worte dazu, was passiert ist.' },
    },
    step2: 'Welcher Bereich passt am besten?',
    quickTextLabel: 'Kurze Notiz (freiwillig)',
    quickTextHint: 'Sie können das Feld leer lassen. Die Zeit wird automatisch erfasst.',
    step3: 'Bereit',
    sealAndClose: 'Versiegeln & schliessen',
    change: 'Ändern',
    easy: {
      intro: 'Das dauert etwa 15 Sekunden. Sortieren können Sie später. Oder nie.',
      step1: 'Was möchten Sie speichern?',
      inputs: {
        ScreenshotOrFile: 'Ein Bild oder ein Dokument.',
        VoiceMemo: 'Eine Sprach-Nachricht für Sie. Oder Ihre eigene Sprach-Notiz.',
        QuickText: 'Ein paar Worte.',
      },
      step2: 'Wählen Sie ein Thema.',
      step3: 'Speichern. Dann sind Sie fertig.',
    },
  },
  voiceWarning: {
    title: 'Bevor Sie ein Sprachmemo hinzufügen',
    body: 'Ein privates Gespräch anderer heimlich aufzunehmen, kann in der Schweiz selbst strafbar sein. Eine Combox-Nachricht an Sie oder Ihre eigene gesprochene Notiz ist etwas anderes. Wenn Sie unsicher sind, sprechen Sie bitte vorher mit einer Anwältin, einem Anwalt oder der Opferhilfe.',
    legalIntro: 'Allgemeine Information, keine Rechtsberatung:',
    confirm: 'Verstanden, weiter',
    cancel: 'Zurück',
  },
  seal: {
    title: 'Simuliertes Siegel (nach ZertES / eIDAS)',
    disclaimer: 'Belegt Existenz und Unverändertheit der Datei nur ab dem Hochladen, nicht ihre Echtheit davor.',
    fingerprint: 'Demo-Fingerabdruck',
    sealedAt: 'Versiegelt am',
  },
  vault: {
    title: 'Beweis-Tresor',
    intro: 'Neue Einträge warten im Eingang, bis Sie entscheiden, was damit geschieht. Originale werden nie verändert.',
    rawInboxHeading: 'Eingang',
    curatedHeading: 'Geordnete Chronologie',
    otherHeading: 'Nur für Muster und archiviert',
    inboxEmpty: 'Nichts wartet. Das ist in Ordnung.',
    curatedEmpty: 'Noch nichts hier.',
    startTriage: 'Kurze Sortier-Runde starten',
    triageNote: (max) => `Höchstens ${max} Einträge, dann eine Pause. Sie können jederzeit aufhören.`,
    open: (summary) => `Öffnen: ${summary}`,
    back: 'Zurück zum Tresor',
    capturedAt: 'Erfasst',
    uploadedAt: 'In der App gespeichert',
    voiceAck: 'Der Hinweis zu Aufnahmen wurde vor dem Hinzufügen bestätigt.',
    detailHeading: 'Details zum Eintrag',
    fileName: 'Dateiname',
  },
  triage: {
    title: 'Sortier-Runde',
    progress: (i, n) => `Eintrag ${i} von ${n}`,
    stop: 'Für jetzt aufhören',
    decisionsLabel: 'Was soll mit diesem Eintrag geschehen?',
    decisions: {
      IncludeInDossier: { title: 'Ins Dossier aufnehmen', body: 'Kommt in Ihre geordnete Chronologie.' },
      PatternCountOnly: { title: 'Nur für Musterzählung behalten', body: 'Wird bei den Mustern gezählt, nicht in der Chronologie gezeigt.' },
      Archive: { title: 'Archivieren', body: 'Sicher aufbewahrt, aber ausser Sicht. Nichts wird gelöscht.' },
    },
    objectiveFactsLabel: 'Was passiert ist (nur Fakten)',
    dailyLifeImpactLabel: 'Wie es Ihren Tag beeinflusst hat',
    optional: 'freiwillig',
    doneTitle: 'Runde beendet',
    doneBody: 'Das reicht für jetzt. Heute Abend muss nichts mehr entschieden werden.',
    backToVault: 'Zurück zum Tresor',
  },
  media: {
    blurredNote: (days) => `Vorschau abgeschwächt, weil dieser Eintrag älter als ${days} Tage ist.`,
    show: 'Vorschau zeigen',
    hide: 'Vorschau wieder abschwächen',
    previewLabel: (summary) => `Simulierte Vorschau: ${summary}`,
    audioLabel: 'Simulierte Audiodatei. In dieser Demo gibt es keine Wiedergabe.',
  },
  translation: {
    heading: 'Original und Arbeitsübersetzung',
    original: (language) => `Original (${language}), nie verändert`,
    draft: (language) => `Arbeitsübersetzung (${language})`,
    watermark: 'Unbeglaubigte Arbeitsübersetzung / Uncertified Draft — For Triage Only',
  },
  notes: {
    heading: 'Kontextnotizen',
    intro: 'Jede Notiz wird datiert unter dem Original angefügt. Das Original bleibt unverändert.',
    empty: 'Noch keine Notizen.',
    addLabel: 'Neue Kontextnotiz',
    kindLabel: 'Art der Notiz',
    add: 'Datierte Notiz hinzufügen',
    kinds: { General: 'Allgemeine Notiz', ObjectiveFacts: 'Fakten', DailyLifeImpact: 'Auswirkung auf den Alltag' },
  },
  patterns: {
    title: 'Muster',
    intro: 'Nur Anzahlen und Uhrzeiten. Diese Ansicht deutet nicht, was sie bedeuten. Dabei können Ihre Anwältin, Ihr Anwalt oder die Opferhilfe helfen.',
    windowNote: (weeks) =>
      `Letzte ${weeks} Wochen: Ihr Kontakt-Protokoll und Einträge, die Sie aufgenommen oder zum Zählen behalten haben.`,
    totalLine: (n) => `${n} erfasste Kontakte in diesem Zeitraum.`,
    firstLastWeek: (first, last) => `Älteste Woche: ${first}. Jüngste Woche: ${last}.`,
    weeklyHeading: 'Kontakte pro Woche',
    weeklyTotalHeading: 'Wochensumme im Zeitverlauf',
    hourHeading: 'Tageszeit',
    dayPartHeading: 'Nach Tagesabschnitt',
    dayParts: {
      Morning: 'Morgen (06:00–12:00)',
      Afternoon: 'Nachmittag (12:00–18:00)',
      Evening: 'Abend (18:00–22:00)',
      Night: 'Nacht (22:00–06:00)',
    },
    channels: { Message: 'Nachrichten', Call: 'Anrufe', VoiceMessage: 'Combox-Nachrichten', HandoverChange: 'Übergabe-Änderungen' },
    weekOf: (date) => `Woche ab ${date}`,
    hourOf: (hour) => `${hour}:00`,
    countHeader: 'Anzahl',
    periodHeader: 'Zeitraum',
    showTable: 'Zahlen als Tabelle zeigen',
    hideTable: 'Tabelle ausblenden',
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
  export: {
    title: 'Export',
    intro:
      'Wählen Sie, für wen die Druckansicht ist. Nur Einträge aus Ihrer kuratierten Zeitleiste werden übernommen. Nichts verlässt diesen Browser: Gedruckt wird mit Ihrem eigenen Gerät.',
    selectorLabel: 'Für wen ist diese Druckansicht?',
    audienceHints: {
      PoliceProsecutor: 'Chronologie, Kontaktzahlen, unveränderte Originale.',
      Kesb: 'Nur Ereignisse rund ums Kind und beobachtbare Auswirkungen im Alltag.',
      CivilCourt: 'Beilagenverzeichnis, Verfügungs- und Übergabeprotokoll, Unterhaltsübersicht.',
      CallPrepCard: 'Eine Seite für ein Gespräch mit Beratung oder Anwältin/Anwalt.',
      MigrationsamtStub: 'Spätere Phase. Erklärt, warum dies getrennt bleibt.',
    },
    futurePhase: 'Spätere Phase',
    print: 'Diese Ansicht drucken',
    printNote: 'Öffnet den Druckdialog Ihres Browsers. App-Bedienelemente werden nicht gedruckt.',
    previewLabel: (a) => `Druckvorschau: ${a}`,
    sheetTitle: (a) => `Demo-Dossier: ${a}`,
    preparedOn: (d) => `Erstellt am ${d} aus fiktiven Demo-Daten.`,
    disclaimersHeading: 'Bitte zuerst lesen',
    referencesHeading: 'Rechtliche Hinweise (allgemeine Information)',
    referencesNote: 'Fragen Sie Ihre Anwältin, Ihren Anwalt oder die Opferhilfe, was davon für Sie gilt.',
    curatedOnlyNote:
      'Enthält nur Einträge der kuratierten Zeitleiste. Einträge aus dem Eingang und dem Archiv werden nie übernommen. Nur-Muster-Einträge erscheinen nur als Zahlen.',
    noExhibits:
      'In Ihrer kuratierten Zeitleiste passt noch nichts zu dieser Ansicht. Das ist in Ordnung: Heute Abend muss nichts ergänzt werden.',
    sections: {
      chronology: 'Chronologie der kuratierten Einträge',
      kesbChronology: 'Ereignisse rund ums Kind (von der Nutzerin bzw. dem Nutzer erfasste, beobachtbare Ereignisse)',
      contactSummary: 'Häufigkeit und Zeitpunkt von Kontakten (nur Zahlen)',
      hashManifest: 'Simuliertes Fingerabdruck-Verzeichnis',
      exhibitIndex: 'Beilagenverzeichnis',
      complianceLog: 'Protokoll zu Verfügungen, Verfahren und Übergaben',
      maintenance: 'Unterhaltsübersicht (Entwurf)',
      authorityTable: 'Behörden und Fallnummern (fiktiv)',
      keyDates: 'Wichtige Termine',
      contacts: 'Kontakte (fiktiv)',
      safetyStatus: 'Aktuelle Situation (wie ich sie beschreibe)',
      questions: 'Fragen, die ich stellen möchte',
      emergencyDistinction: 'Welche Nummer wofür',
    },
    exhibit: {
      ref: 'Beilage',
      capturedAt: 'Zeitpunkt des Ereignisses (laut Nutzer/in)',
      uploadedAt: 'In die App hochgeladen',
      kindCategory: 'Art / Kategorie',
      immutableOriginal: 'Unveränderliches Original',
      fileName: 'Datei',
      notes: 'Datierte Notizen',
      voiceAckLabel: 'Hinweis zum Aufnahmerecht',
      voiceAckYes: 'Vor dem Upload bestätigt',
      translationFlag: 'Fremdsprachige Beilage: unbeglaubigte Arbeitsübersetzung beigefügt',
      sealFingerprint: 'Simulierter Fingerabdruck',
    },
    contactSummary: {
      intro: (w) => `Objektive Zahlen der letzten ${w} Wochen, aus dem Kontaktprotokoll und den Einträgen, die Sie zählen lassen.`,
      total: (n) => `Insgesamt ${n} erfasste Kontakte.`,
      firstLast: (f, l) => `Erste Woche: ${f}. Letzte Woche: ${l}.`,
      byChannel: 'Nach Kanal',
      byDayPart: 'Nach Tageszeit',
      patternOnlyNote: 'Nur-Muster-Einträge werden hier gezählt, aber nicht als Beilagen aufgeführt.',
    },
    complianceEmpty: 'Keine Einträge zu Verfügungen, Verfahren oder Übergaben in der kuratierten Zeitleiste.',
    maintenanceStubNote: 'Nur der letzte Monat. Die Unterhaltsübersicht im Fall-Hub zeigt alle Monate.',
    maintenanceNone: 'Für diese Persona gibt es keine Unterhaltseinträge.',
    authorityRef: 'Referenz',
    authorityAgency: 'Behörde',
    noCases: 'Keine Fallnummern erfasst.',
    safetyStatusIntro: 'Kreuzen Sie nur an, was Sie teilen möchten. Das sind Ihre eigenen Angaben, keine Einschätzung.',
    safetyStatus: {
      safePlaceNow: 'Ich bin gerade an einem sicheren Ort.',
      canTalkFreely: 'Ich kann an diesem Telefon frei sprechen.',
      childrenWithMe: 'Meine Kinder sind bei mir.',
      needInterpreter: 'Ich wünsche eine Dolmetscherin oder einen Dolmetscher.',
    },
    safetyStatusNoneTicked: 'Nichts angekreuzt. Ich erzähle es im Gespräch, wenn ich möchte.',
    questions: [
      'Welche Unterstützung bekomme ich ohne Anzeige bei der Polizei?',
      'Welche Unterlagen soll ich zu einem ersten Termin mitbringen?',
      'Gibt es Fristen, die ich in meiner Situation kennen sollte?',
      'Kann mich jemand zu Terminen begleiten?',
    ],
    emergencyIntro: 'Notrufnummern sind für akute Notfälle. Die Beratungsnummer ist für Gespräche, jederzeit.',
    complaintReminder:
      'Manche Delikte werden nur verfolgt, wenn innerhalb einer bestimmten Frist ein Strafantrag gestellt wird. Fragen Sie Ihre Anwältin, Ihren Anwalt oder die Opferhilfe, was für Sie gilt.',
    migration: {
      title: 'Migrationsamt: spätere Phase',
      body: 'Diese Ansicht ist nur eine Vorschau. Unterlagen zum Aufenthaltsrecht sind für eine spätere Phase geplant und bleiben getrennt von den anderen Exporten.',
      whySeparate: [
        'Entscheide zum Aufenthalt folgen eigenen Regeln und brauchen immer eine Prüfung Ihrer persönlichen Situation.',
        'Andere Unterlagen sind wichtig (zum Beispiel Bestätigungen von Beratungsstellen oder Frauenhäusern, Verfügungen, Arzt- oder Polizeiberichte).',
        'Eine falsche oder unvollständige Eingabe kann lange nachwirken. Darum zuerst Fachberatung.',
      ],
      indicatorsHeading: 'Worauf sich das Gesetz bezieht (allgemeine Information)',
      contactsHeading: 'Wo Sie zuerst Rat bekommen',
      notPrintable: 'Für diese Phase gibt es keine Druckansicht.',
    },
  },
  caseHub: {
    title: 'Fälle & Übersichten',
    intro: 'Behörden, Verfügungen, Notizen zur Elternschaft und Unterhalt an einem Ort. Alle Daten hier sind fiktiv.',
    sectionsLabel: 'Bereiche im Fall-Hub',
    sections: {
      agencies: { title: 'Fall-Hub (Behörden & Verfügungen)', hint: 'Behörden, Referenzen, erfasste Verfügungen und Termine.' },
      coParenting: { title: 'Elternschafts-Protokoll', hint: 'Alltägliche und wichtige Entscheidungen, Übergaben, Ihre ruhigen Antworten.' },
      maintenance: { title: 'Unterhalt / ALBV', hint: 'Verfügte und erhaltene Beträge pro Monat.' },
    },
    stubBadge: 'Phase-2-Entwurf',
    agencies: {
      heading: 'Behörden und Referenzen',
      intro: 'Eine Karte pro Behörde. Die Referenzen sind fiktive Demo-Nummern.',
      caseRef: 'Referenz',
      contactRole: 'Ihre Ansprechperson',
      ordersHeading: 'Erfasste Verfügungen und Verfahren',
      noOrders: 'Für diesen Fall sind keine Verfügungen erfasst.',
      period: (start, end) => (end ? `Vom ${start} bis ${end}` : `Ab ${start}, kein Enddatum erfasst`),
      overlapHeading: 'Hinweis zu zwei erfassten Verfügungen',
      overlapBetween: (first, second) => `Erfasst bei: ${first} und ${second}.`,
      watchesHeading: 'Termine im Blick',
      watches: {
        hearingDate: {
          title: 'Gerichtsverhandlung (fiktiv)',
          body: ({ date, caseRef }) =>
            `${date}, Verfahren ${caseRef}. Ihre Anwältin oder Ihr Anwalt kann mit Ihnen klären, was Sie mitnehmen.`,
        },
        kesbConversation: {
          title: 'Gespräch bei der KESB (fiktiv)',
          body: ({ date, caseRef }) => `${date}, Verfahren ${caseRef}. Sie können Ihre Fragen vorher notieren.`,
        },
        orderEndDate: {
          title: 'Erfasstes Enddatum einer Verfügung (fiktiv)',
          body: ({ date, caseRef }) =>
            `Die im Verfahren ${caseRef} erfasste Verfügung endet laut Ihren Angaben am ${date}. Fragen Sie Ihre Anwältin oder Ihren Anwalt, was das für Sie bedeutet.`,
        },
        albvDocuments: {
          title: 'Unterlagen für die Bevorschussung',
          body: ({ caseRef }) =>
            `Verfahren ${caseRef}. Für die Bevorschussung gelten Fristen für Unterlagen. Fragen Sie die Alimentenhilfe, welche Unterlagen bis wann nötig sind.`,
        },
        complaintWindow: {
          title: 'Fristen für einen Strafantrag',
          body: () =>
            'Manche Delikte werden nur verfolgt, wenn innert einer bestimmten Frist ein Strafantrag gestellt wird. Fragen Sie Ihre Anwältin, Ihren Anwalt oder die Opferhilfe, was für Sie gilt.',
        },
      },
    },
    coParenting: {
      heading: 'Elternschafts-Protokoll',
      intro: 'Kurze, sachliche Einträge zu Betreuungsentscheidungen und Übergaben. Zuerst die Fakten, daneben Ihre ruhige Antwort.',
      emptyTitle: 'Hier gibt es nichts zu erfassen',
      emptyBody: 'Zu diesem Demo-Profil gehören keine Kinder, deshalb bleibt das Protokoll leer. Das ist in Ordnung.',
      everydayHeading: 'Alltägliche und wichtige Entscheidungen',
      everydayIntro:
        'Allgemeine Information dazu, wer im Betreuungsalltag entscheidet. Fragen Sie Ihre Anwältin, Ihren Anwalt oder die Opferhilfe, was für Sie gilt.',
      entriesHeading: 'Erfasste Einträge',
      myResponse: 'Meine Antwort',
      addedInSession: 'In dieser Sitzung hinzugefügt',
      openForm: 'Eintrag probeweise erfassen',
      closeForm: 'Formular schliessen',
      formHeading: 'Neuer Eintrag',
      sessionOnly: 'Nur im Speicher dieses Tabs. Es wird nichts versendet.',
      scopeLabel: 'Art der Entscheidung',
      typeLabel: 'Was für ein Eintrag ist das?',
      factsLabel: 'Was ist passiert (nur Fakten)',
      factsHint: 'Wer, was, wann, wo. Ein Warum ist nicht nötig.',
      responseLabel: 'Meine Antwort (freiwillig)',
      save: 'Eintrag speichern',
      savedStatus: 'Eintrag für diese Sitzung gespeichert.',
    },
    maintenance: {
      heading: 'Unterhalt / ALBV',
      intro: 'Verfügte und erhaltene Beträge pro Monat, wie Sie sie erfasst haben. Die App prüft oder berechnet keine Ansprüche.',
      emptyTitle: 'Keine Unterhaltseinträge',
      emptyBody: 'Zu diesem Demo-Profil gehört keine Unterhaltsregelung, deshalb gibt es hier nichts zu erfassen.',
      tableCaption: 'Unterhalt pro Monat (fiktiv)',
      month: 'Monat',
      ordered: 'Verfügt',
      received: 'Erhalten',
      notYetReceived: 'Noch nicht erhalten',
      total: 'Total',
      checklistHeading: (month) => `Unterlagen für ${month}`,
      done: 'Vorhanden',
      notYetDone: 'Noch zu beschaffen',
      albvHeading: 'Bevorschussung und Inkassohilfe',
      albvIntro:
        'Allgemeine Information zur kantonalen Bevorschussung. Fragen Sie die Alimentenhilfe oder Ihre Anwältin bzw. Ihren Anwalt, was für Sie gilt.',
    },
  },
  a11y: {
    groupLabel: 'Anzeige-Optionen',
    highContrast: 'Hoher Kontrast',
    easyLanguage: 'Beispiel Leichte Sprache',
    easyLanguageNote:
      'Nur auf 3 Beispiel-Seiten: Einstieg, Schnell erfassen und erste Rechte-Karte. Vor einem Pilotversuch braucht es eine Prüfung durch Fachleute für Leichte Sprache.',
    sampleBadge: 'Beispiel Leichte Sprache: muss noch geprüft werden',
  },
  rights: {
    title: 'Rechte kennen & Hilfe finden',
    intro:
      'Allgemeine Informationen zum Schweizer und Zürcher Recht und wo Sie Hilfe finden. Nehmen Sie nur, was Sie heute brauchen.',
    openDirectory: 'Hilfe-Verzeichnis öffnen',
    pathwaysHeading: 'Vier Einstiege',
    pathwaysIntro: 'Wählen Sie, was am besten passt. Sie können jederzeit aufhören.',
    anchorsHeading: 'Woher das kommt',
    notTodayHeading: 'Was Sie heute NICHT entscheiden müssen',
    pathways: {
      immediateSafety: {
        title: 'Sofortige Sicherheit',
        summary: ({ police, helpline }) =>
          `Wenn Sie jetzt nicht sicher sind, rufen Sie ${police} an: Die Polizei kann eine gewalttätige Person aus der Wohnung weisen, auch wenn nur deren Name im Mietvertrag steht. Sie können auch gratis und vertraulich ${helpline} anrufen oder ohne Geld und ohne Polizei-Anzeige in ein Frauenhaus mit geheimer Adresse gehen.`,
        notToday:
          'Sie müssen heute nicht entscheiden, ob Sie sich scheiden lassen, Strafanzeige erstatten oder für immer umziehen.',
      },
      postSeparationChildren: {
        title: 'Nach der Trennung & Kinder',
        summary: () =>
          'Kinder, die Gewalt sehen oder hören, haben ein eigenes Recht auf gratis Opferhilfe, und bei gemeinsamer elterlicher Sorge entscheiden Sie im Alltag trotzdem allein. Wenn Übergaben sich unsicher anfühlen, können Sie beim Gericht oder bei der KESB begleitete Übergaben beantragen, statt dem anderen Elternteil allein zu begegnen.',
        notToday:
          'Sie müssen heute Nacht weder die Obhut neu verhandeln noch auf feindselige Nachrichten zur Kinderbetreuung antworten.',
      },
      moneyHousing: {
        title: 'Geld & Wohnen',
        summary: () =>
          'Verheiratete brauchen keine Erlaubnis, um sich zu trennen, und ein Gericht kann Ihnen die Familienwohnung zuweisen, auch wenn nur Ihr Partner bzw. Ihre Partnerin im Mietvertrag steht. Wird gerichtlich festgelegter Unterhalt nicht bezahlt, hilft die Alimentenhilfe der Gemeinde gratis beim Inkasso und zahlt für Kinder Vorschüsse.',
        notToday: 'Sie müssen heute weder die Scheidung einreichen noch langfristige Finanzfragen regeln.',
      },
      residenceWork: {
        title: 'Aufenthalt & Arbeit',
        summary: () =>
          'Seit dem 1. Januar 2025 schützen revidierte Aufenthaltsregeln Betroffene häuslicher Gewalt mit B-, L- und F-Bewilligung besser, gute Belege sind aber nötig. Ihr Arbeitgeber hat kein Recht, Ihre Gesundheitsdaten zu kennen oder zu erfahren, dass Sie häusliche Gewalt erlebt haben.',
        notToday:
          'Sie müssen heute Nacht weder Ihre Stelle kündigen noch unter Druck Papiere zum Aufenthalt unterschreiben.',
      },
    },
    immediateSafetyEasy: ({ police, helpline }) => [
      `Haben Sie jetzt Angst? Rufen Sie sofort die Polizei ${police} an.`,
      `Für gratis Hilfe ohne Polizei-Anzeige rufen Sie Tag und Nacht ${helpline} an.`,
    ],
    mythsHeading: 'Verbreitete Irrtümer und was das Schweizer Recht grundsätzlich sagt',
    mythsIntro: 'Sätze, die Betroffene manchmal hören. Allgemeine Information, keine Rechtsberatung.',
    mythLabel: 'Verbreiteter Irrtum',
    realityHeading: 'Was das Schweizer Recht grundsätzlich sagt – Ihre Situation kann anders sein',
    askLawyer: 'Fragen Sie Ihre Anwältin, Ihren Anwalt oder die Opferhilfe, was für Sie gilt.',
    statusesLabel: 'Prüfstatus der zitierten Quellen',
    myths: {
      deportation: {
        myth: '«Wenn du mich verlässt, wirst du sofort ausgeschafft.»',
        reality: () =>
          'Seit dem 1. Januar 2025 schützen revidierte Aufenthaltsregeln Betroffene häuslicher Gewalt mit B-, L- und F-Bewilligung (auch Kinder und, in Härtefällen, Konkubinatspaare), unabhängig von der Dauer der Ehe. Gute Belege sind trotzdem nötig. Wenden Sie sich früh an FIZ oder eine Fachperson für Migrationsrecht.',
      },
      jointCustodyVeto: {
        myth: '«Mit gemeinsamer Sorge kann ich jeden Arztbesuch und jeden Haarschnitt verbieten.»',
        reality: () =>
          'Der Elternteil, der das Kind gerade betreut, entscheidet Alltägliches und Dringendes grundsätzlich allein. Gemeinsam entscheiden müssen die Eltern grundsätzlich nur bei wichtigen Fragen, zum Beispiel bei einem Umzug ins Ausland oder einem Schulwechsel.',
      },
      oneYearApart: {
        myth: '«Nach einem Jahr Trennung kann mir die Polizei nichts mehr.»',
        reality: () =>
          'Schwere Delikte wie Nötigung oder sexuelle Gewalt werden grundsätzlich von Amtes wegen verfolgt. Nach einem Jahr Trennung bleiben Drohungen, Angriffe und beharrliche unerwünschte Kontaktaufnahmen strafbar, werden aber grundsätzlich nur verfolgt, wenn innert 3 Monaten ein Strafantrag gestellt wird.',
      },
      leaseInMyName: {
        myth: '«Der Mietvertrag läuft nur auf mich. Wenn du gehst, stehst du auf der Strasse.»',
        reality: () =>
          'Im Kanton Zürich kann die Polizei eine gewalttätige Person aus der Wohnung weisen, egal wer im Mietvertrag steht. Bei Eheschutz oder Scheidung weisen Gerichte die Familienwohnung grundsätzlich nach Bedarf und nach der Stabilität der Kinder zu. Unverheiratete Paare haben grundsätzlich nicht dieselben langfristigen Rechte am Mietvertrag.',
      },
      supportNeedsCharges: {
        myth: '«Ohne Anzeige bekommst du keine Opferhilfe und keinen Platz im Frauenhaus.»',
        reality: ({ helpline }) =>
          `Gratis anonyme Beratung unter ${helpline}, Soforthilfe der Opferhilfe und die Aufnahme in ein Frauenhaus setzen grundsätzlich keine Strafanzeige voraus.`,
      },
      noBruises: {
        myth: '«Ohne blaue Flecken zählt nichts.»',
        reality: () =>
          'Psychische Gewalt, Drohungen, Nötigung und beharrliche unerwünschte Kontaktaufnahmen sind grundsätzlich anerkannt: für Polizeimassnahmen, zivilrechtliche Schutzmassnahmen, Opferhilfe und Fragen zum Aufenthalt. Schriftliche Notizen und Arztberichte sind wichtig.',
      },
      kesbTakesChildren: {
        myth: '«Ich melde dich der KESB, dann nehmen sie dir die Kinder weg.»',
        reality: () =>
          'Eine Gefährdungsmeldung an die KESB ist kein Beweis. Die KESB muss grundsätzlich sachlich abklären, Sie persönlich anhören, Ihnen Akteneinsicht geben und verhältnismässig handeln.',
      },
      maintenanceAndDebt: {
        myth: '«Ich zahle keinen Unterhalt mehr und ruiniere dich mit Betreibungen.»',
        reality: () =>
          'Gemeinden helfen gratis beim Inkasso von Unterhalt, können Auszahlungen aus der Pensionskasse sperren lassen und Kinderunterhalt bevorschussen. Gegen eine ungerechtfertigte Betreibung können Sie innert 10 Tagen Rechtsvorschlag erheben und später verlangen, dass sie Dritten nicht mehr bekannt gegeben wird.',
      },
    },
    directory: {
      title: 'Hilfe-Verzeichnis',
      intro: 'Drei verschiedene Arten von Hilfe. Jede Nummer ist für etwas anderes da.',
      close: 'Schliessen',
      tiers: {
        emergency: {
          heading: 'Akuter lebensbedrohlicher Notfall',
          intro: 'Polizei und Sanität. Rufen Sie an, wenn jemand verletzt ist oder Sie jetzt nicht sicher sind.',
        },
        counselling: {
          heading: 'Gratis, vertrauliche Beratung bei Gewalt, rund um die Uhr',
          intro: 'Kein Notruf. Jemand hört zu, erklärt Ihre Möglichkeiten und hilft beim Planen.',
        },
        support: {
          heading: 'Emotionale Unterstützung rund um die Uhr & Fachstellen',
          intro: 'Wenn Ihnen alles zu viel wird, oder bei Fragen zu Frauenhaus, Aufenthalt oder Schulden.',
        },
      },
      website: 'Website',
      websiteNote: 'Websites öffnen sich in einem neuen Tab und erscheinen im Browser-Verlauf.',
      callPrepHeading: 'Bereiten Sie einen Anruf vor?',
      callPrepBody:
        'Die 1-seitige Gesprächsvorbereitung fasst Verfügungen, Daten und Bedürfnisse zusammen, damit Sie nicht alles noch einmal erzählen müssen.',
      openCallPrep: '1-seitige Gesprächsvorbereitung öffnen',
    },
  },
  labels: {
    orderKind: {
      ContactRestriction: 'Kontaktverbot',
      HandoverSchedule: 'Übergaberegelung (unbegleitet)',
      MaintenanceOrder: 'Unterhaltsverfügung',
      ClarificationOngoing: 'Abklärung läuft',
      CollectionRequest: 'Inkassogesuch eingereicht',
    },
    orderTerm: { Contact: 'Kontakt', Handover: 'Übergaben', Money: 'Geld' },
    authorityContactRole: {
      CaseOfficer: 'Sachbearbeitung',
      CourtClerk: 'Gerichtskanzlei',
      KesbCaseworker: 'KESB-Abklärung',
      ProsecutorOffice: 'Staatsanwaltschaft',
      AlimentenhilfeCaseworker: 'Inkasso-Sachbearbeitung',
    },
    maintenanceDoc: {
      CourtDecision: 'Gerichtsentscheid oder Vereinbarung',
      BankStatements: 'Kontoauszüge des Monats',
      ProofOfResidence: 'Wohnsitzbestätigung',
    },
    evidenceKind: { File: 'Datei', Photo: 'Foto', Voice: 'Sprachaufnahme', Text: 'Text' },
    captureCategory: {
      MessageOrContact: 'Nachricht / Kontakt',
      ChildOrHandover: 'Kind / Übergabe',
      MoneyOrMaintenance: 'Geld / Unterhalt',
      AuthorityOrOrder: 'Behörde / Verfügung',
      SafetyOrPhysical: 'Sicherheit / Körperlich',
    },
    evidenceStage: {
      RawInbox: 'Eingang',
      CuratedTimeline: 'Geordnete Chronologie',
      PatternOnly: 'Nur für Musterzählung',
      Archived: 'Archiviert',
    },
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
