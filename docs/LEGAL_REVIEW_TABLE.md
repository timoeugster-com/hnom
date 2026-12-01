# Legal Review Table

> **Generated file. Do not edit by hand.** Source: `src/data/legalConstants.ts`. Regenerate with `npm run generate:legal-table`.

This table lists every Swiss and Zurich statute, deadline, financial figure and support number that the **demo prototype** may show to users. The prototype uses fictional data only and gives general information, not legal advice. Nothing here has been checked by a lawyer yet.

## How to review

1. Read each row's **Value / rule** in plain language. Where a row has **Shown in UI** text, that is the exact number and one-line wording users see in the app: please check it as well.
2. Write in **Reviewer comment** whether it is correct, needs rewording, or should be removed. Please give the correct wording, figure or statutory anchor where something is wrong, and note if the in-force date has changed.
3. Where you confirm an entry, add the date you checked it. We will set its status to `verified` and record that date in `lastVerified`.

**Status legend**

- ✅ **verified**: marked as confirmed in force in the project research reports. Please still confirm.
- 🔍 **unverified**: a contact detail or figure that needs an operational check (does the number or service still work as described?).
- ⚖️ **needs lawyer**: a statute, ordinance, cantonal threshold or rights statement that needs Swiss legal review.

**Sources:** "Rights Guide", "Foundational" and "Companion" refer to the project's internal research reports. "Product Bible" refers to `docs/PRODUCT_BIBLE.md`.

## Summary

- Total entries: **46**
- ✅ verified: **4**
- 🔍 unverified: **8**
- ⚖️ needs lawyer: **34**

## Emergency numbers

| # | ID | Label (EN / *DE*) | Value / rule | Shown in UI (dial / short EN / *short DE*) | Status | Scope | Source | Last verified | Reviewer comment |
| ---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `EMERGENCY_POLICE` | Police emergency (acute danger)<br>*Polizei-Notruf* | 117: immediate life-threatening emergency dispatch. | **117**<br>Police: immediate life-threatening danger<br>*Polizei: akute Lebensgefahr* | 🔍 unverified | CH | Rights Guide §3 | to be filled |   |
| 2 | `EMERGENCY_AMBULANCE` | Medical emergency<br>*Sanität-Notruf* | 144: immediate medical crisis dispatch. | **144**<br>Ambulance: immediate medical emergency<br>*Sanität: akuter medizinischer Notfall* | 🔍 unverified | CH | Rights Guide §3 | to be filled |   |

## National helplines

| # | ID | Label (EN / *DE*) | Value / rule | Shown in UI (dial / short EN / *short DE*) | Status | Scope | Source | Last verified | Reviewer comment |
| ---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 3 | `HELPLINE_OHG_142` | National victim support line<br>*Opferhilfe-Nummer* | 142: free, confidential, anonymous 24/7 violence counselling, launched 1 May 2026. Not emergency dispatch. | **142**<br>Free, confidential 24/7 violence counselling. Not emergency dispatch.<br>*Gratis und vertraulich, rund um die Uhr: Beratung bei Gewalt. Kein Notruf.* | ✅ verified | CH | Rights Guide §2.2; Foundational §4 | to be filled |   |
| 4 | `HELPLINE_EMOTIONAL_143` | Emotional support (Die Dargebotene Hand)<br>*Die Dargebotene Hand* | 143: free, anonymous 24/7 phone, chat and mail for emotional overwhelm. | **143** | 🔍 unverified | CH | Rights Guide §3; Companion §2.6 | to be filled |   |
| 5 | `HELPLINE_YOUTH_147` | Youth helpline (Pro Juventute)<br>*Pro Juventute Beratung* | 147: 24/7 free support for children and young people. | **147** | 🔍 unverified | CH | Rights Guide §3 | to be filled |   |

## Zurich support services

| # | ID | Label (EN / *DE*) | Value / rule | Shown in UI (dial / short EN / *short DE*) | Status | Scope | Source | Last verified | Reviewer comment |
| ---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 6 | `ZH_BIF` | BIF Zurich (women's domestic-violence counselling)<br>*BIF Zürich* | 044 278 99 99 · bif-frauenberatung.ch (OHG-recognised counselling centre). | — | 🔍 unverified | ZH | Rights Guide §3<br>https://bif-frauenberatung.ch | to be filled |   |
| 7 | `ZH_SHELTER_VIOLETTA` | Women's shelter Zurich<br>*Frauenhaus Zürich Violetta* | 044 350 04 04: 24/7; secret address; OHG-funded. | — | 🔍 unverified | ZH | Rights Guide §3 | to be filled |   |
| 8 | `ZH_FIZ` | FIZ Zurich (migrant women & residence)<br>*FIZ Zürich* | 044 436 90 00 · fiz-info.ch | — | 🔍 unverified | ZH | Rights Guide §3<br>https://fiz-info.ch | to be filled |   |
| 9 | `ZH_SCHULDEN` | Debt counselling Zurich<br>*Schuldenberatung Kanton Zürich* | 0800 708 708: free hotline, Mon–Thu 10:00–13:00. | — | 🔍 unverified | ZH | Rights Guide §3 | to be filled |   |

## Statutes and ordinances

| # | ID | Label (EN / *DE*) | Value / rule | Shown in UI (dial / short EN / *short DE*) | Status | Scope | Source | Last verified | Reviewer comment |
| ---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 10 | `STALKING_STATUTE` | Criminal stalking<br>*Nachstellung* | Art. 181b StGB: in force 1 Jan 2026; offence prosecuted on complaint (Antragsdelikt) with a 3-month complaint window; not retroactive.<br>*Note: UI shows a neutral reminder to consult a lawyer; never an automatic countdown.* | — | ✅ verified | CH | Foundational §2; Rights Guide §2.3 | to be filled |   |
| 11 | `AUDIO_BAN_179TER` | Covert recording ban<br>*Heimliche Aufnahme fremder Gespräche* | Art. 179ter StGB: secretly recording non-public conversations without consent is punishable on complaint.<br>*Note: Triggers the blocking warning modal before any simulated voice upload.* | Art. 179ter StGB: secretly recording a private conversation without everyone’s consent is generally punishable in Switzerland.<br>*Art. 179ter StGB: Ein privates Gespräch heimlich ohne Zustimmung aller aufzunehmen, ist in der Schweiz grundsätzlich strafbar.* | ⚖️ needs lawyer | CH | Foundational §3 | to be filled |   |
| 12 | `CIVIL_ORDER_28B` | Civil protection order<br>*Zivilrechtlicher Gewaltschutz* | Art. 28b ZGB & Art. 114 lit. f ZPO: CHF 0 court fees (the losing party may still owe the other side’s legal fees). | — | ⚖️ needs lawyer | CH | Rights Guide §2.4 | to be filled |   |
| 13 | `MARITAL_HOME_ASSIGNMENT` | Court assignment of the family home<br>*Zuweisung der Familienwohnung* | Art. 176 / Art. 121 ZGB: in Eheschutz or divorce, a court can assign the family home based on need and children’s stability, even if the lease is only in the other spouse’s name. Unmarried partners lack permanent lease-transfer rights. | — | ⚖️ needs lawyer | CH | Product Bible Block 5.1 Pathway 3; Block 5.2 Myth 4 | to be filled |   |
| 14 | `COPARENT_DAILY` | Everyday care decisions<br>*Alltägliche Entscheidungen* | Art. 301 Abs. 1bis ZGB: under joint parental authority, the caring parent decides everyday and urgent matters alone; joint consent applies to major decisions (e.g. moving abroad, changing schools). | — | ⚖️ needs lawyer | CH | Rights Guide §2.5; Companion §2.1 | to be filled |   |
| 15 | `KESB_GEFAEHRDUNGSMELDUNG_314C` | Child-endangerment report to KESB<br>*Gefährdungsmeldung* | Art. 314c ZGB: a Gefährdungsmeldung is not proof; KESB must investigate objectively and act proportionately. | — | ⚖️ needs lawyer | CH | Product Bible Block 5.2 Myth 7 | to be filled |   |
| 16 | `KESB_RIGHT_TO_BE_HEARD_447` | Right to be heard by KESB<br>*Persönliche Anhörung* | Art. 447 ZGB: KESB must hear the person concerned personally. | — | ⚖️ needs lawyer | CH | Product Bible Block 5.2 Myth 7 | to be filled |   |
| 17 | `KESB_FILE_ACCESS_449B` | Access to KESB files<br>*Akteneinsicht* | Art. 449b ZGB: the persons concerned have a right to inspect the KESB file. | — | ⚖️ needs lawyer | CH | Product Bible Block 5.2 Myth 7 | to be filled |   |
| 18 | `MAINTENANCE_COLLECTION_INKHV` | Free maintenance collection<br>*Inkassohilfe (Alimentenhilfe)* | InkHV: municipalities provide free collection of court-ordered maintenance, can block pension cash-outs, and advance child maintenance. | — | ⚖️ needs lawyer | CH | Product Bible Block 5.1 Pathway 3; Block 5.2 Myth 8 | to be filled |   |
| 19 | `RESIDENCE_ART50` | Residence hardship after domestic violence<br>*Härtefall häusliche Gewalt* | Art. 50 AIG: amended 1 Jan 2025; covers B, L and F permits, children and hardship Konkubinat, regardless of marriage length; solid documentation is still required.<br>*Note: The Bible’s Block 3 row combines Art. 50 AIG and Art. 77f VZAE as [verified], but Block 4 tags Art. 77f VZAE [needs-lawyer]. Split conservatively; see RESIDENCE_77F_VZAE.* | — | ✅ verified | CH | Companion §2.4; Rights Guide §2.6 | to be filled |   |
| 20 | `RESIDENCE_ART50_INDICATORS` | Statutory indicators of domestic violence for residence<br>*Hinweise auf häusliche Gewalt (Aufenthalt)* | Art. 50 Abs. 2 lit. a Ziff. 1–6 AIG: six statutory indicators: OHG support, shelter stay, protection orders, medical records, police records, criminal convictions. | — | ✅ verified | CH | Product Bible Block 4 (Migrationsamt Stub); Block 3 | to be filled |   |
| 21 | `RESIDENCE_77F_VZAE` | Ordinance detail on residence hardship<br>*Art. 77f VZAE* | Art. 77f VZAE: implementing ordinance for Art. 50 AIG (isolation / integration aspects logged in the Migrationsamt stub).<br>*Note: Split from RESIDENCE_ART50 because Block 4 tags this ordinance [needs-lawyer].* | — | ⚖️ needs lawyer | CH | Companion §2.4; Product Bible Block 4 | to be filled |   |
| 22 | `DATA_PROTECTION_NDSG` | Data protection basis for the privacy promise<br>*Datenschutz (nDSG)* | Art. 20 Abs. 3 & Art. 26 nDSG: basis referenced for the zero-knowledge Swiss hosting model described on the "Who can see this?" screen. | — | ⚖️ needs lawyer | CH | Product Bible Block 1.1 | to be filled |   |
| 23 | `TRANSLATION_ART129_ZPO` | Procedural language & exhibit translation<br>*Verfahrenssprache und Übersetzung* | Art. 129 ZPO: anchor cited for flagging foreign-language exhibits that may need translation in civil proceedings. App translations are uncertified drafts for triage only. | Art. 129 ZPO: courts work in their official language; foreign-language exhibits may need a translation.<br>*Art. 129 ZPO: Gerichte arbeiten in ihrer Amtssprache; fremdsprachige Beweisstücke brauchen eventuell eine Übersetzung.* | ⚖️ needs lawyer | CH | Product Bible Block 4 (Civil Court export) | to be filled |   |

## General rights statements shown to users

| # | ID | Label (EN / *DE*) | Value / rule | Shown in UI (dial / short EN / *short DE*) | Status | Scope | Source | Last verified | Reviewer comment |
| ---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 24 | `EX_OFFICIO_SERIOUS_OFFENCES` | Serious offences prosecuted automatically<br>*Schwere Delikte als Offizialdelikte* | Serious offences (e.g. coercion, sexual violence) are always prosecuted automatically (ex officio), also after separation. | — | ⚖️ needs lawyer | CH | Product Bible Block 5.2 Myth 3 | to be filled |   |
| 25 | `PSYCHOLOGICAL_VIOLENCE_RECOGNISED` | Non-physical violence is legally recognised<br>*Psychische Gewalt ist rechtlich anerkannt* | Psychological violence, threats, coercion and persistent stalking are recognised for police orders, civil bans (Art. 28b ZGB), OHG aid and Art. 50 AIG; written/medical records are essential.<br>*Note: Myth 6 is tagged "[verified] / [needs-lawyer]"; only the Art. 181b StGB part is verified (see STALKING_STATUTE).* | — | ⚖️ needs lawyer | CH | Product Bible Block 5.2 Myth 6 | to be filled |   |
| 26 | `ZH_GSG_EVICTION_LEASE_INDEPENDENT` | Police eviction regardless of lease<br>*Wegweisung unabhängig vom Mietvertrag* | § 3 GSG ZH: police can order an abusive partner out of the home regardless of whose name is on the lease or title. | — | ⚖️ needs lawyer | ZH | Product Bible Block 5.1 Pathway 1; Block 5.2 Myth 4 | to be filled |   |
| 27 | `SEPARATION_NO_PERMISSION` | Separation needs no permission<br>*Trennung ohne Zustimmung* | Married spouses do not need the other spouse’s permission to separate. | — | ⚖️ needs lawyer | CH | Product Bible Block 5.1 Pathway 3 | to be filled |   |
| 28 | `SUPPORT_WITHOUT_POLICE_REPORT` | Shelter and victim support without a police report<br>*Frauenhaus und Opferhilfe ohne Strafanzeige* | Admission to a women’s shelter and OHG Soforthilfe do not require a police report (Strafanzeige) or money.<br>*Note: Myth 5 is tagged "[verified] / [needs-lawyer]"; only the 142 part is verified (see HELPLINE_OHG_142).* | — | ⚖️ needs lawyer | CH | Product Bible Block 5.1 Pathway 1; Block 5.2 Myth 5 | to be filled |   |
| 29 | `OHG_CHILD_ENTITLEMENT` | Children’s own right to victim support<br>*Eigener Opferhilfe-Anspruch von Kindern* | Children who see or hear violence have their own right to free victim support (Opferhilfe). | — | ⚖️ needs lawyer | CH | Product Bible Block 5.1 Pathway 2 | to be filled |   |
| 30 | `SUPERVISED_HANDOVERS` | Supervised handovers<br>*Begleitete Übergaben* | A parent can ask a court or KESB for supervised handovers if handovers feel unsafe. | — | ⚖️ needs lawyer | CH | Product Bible Block 5.1 Pathway 2 | to be filled |   |
| 31 | `EMPLOYER_NO_DISCLOSURE` | No duty to tell your employer<br>*Keine Auskunftspflicht gegenüber Arbeitgeber* | An employer has no right to know an employee’s medical diagnosis or that they experienced domestic violence. | — | ⚖️ needs lawyer | CH | Product Bible Block 5.1 Pathway 4 | to be filled |   |

## Deadlines and time windows

| # | ID | Label (EN / *DE*) | Value / rule | Shown in UI (dial / short EN / *short DE*) | Status | Scope | Source | Last verified | Reviewer comment |
| ---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 32 | `ANTRAGSDELIKTE_3_MONTH_WINDOW` | Complaint window for other complaint-based offences<br>*Strafantragsfrist bei anderen Antragsdelikten* | Other Antragsdelikte (e.g. threats and simple/repeated assaults more than 1 year after separation) are prosecuted only if a criminal complaint (Strafantrag) is filed within 3 months.<br>*Note: UI shows a neutral reminder to consult a lawyer; never an automatic countdown.* | — | ⚖️ needs lawyer | CH | Product Bible Block 1.3; Block 5.2 Myth 3 | to be filled |   |
| 33 | `ZH_GSG_EVICTION` | Zurich police eviction & extension window<br>*Polizeiliche Wegweisung ZH* | §§ 3–15 GSG ZH: 14-day police ban; 8-day window to apply to the Zwangsmassnahmengericht (ZMG) for an extension (up to 3 months). | — | ⚖️ needs lawyer | ZH | Rights Guide §2.1 | to be filled |   |
| 34 | `RECHTSVORSCHLAG_10_DAYS` | Objecting to a debt collection<br>*Rechtsvorschlag* | For an unjustified Betreibung, file a Rechtsvorschlag within 10 days. | — | ⚖️ needs lawyer | CH | Product Bible Block 5.2 Myth 8 | to be filled |   |
| 35 | `DEBT_SHIELD_8A` | Hiding an unjustified debt-collection entry<br>*Betreibung nicht bekanntgeben* | Art. 8a Abs. 3 lit. d SchKG: after a Rechtsvorschlag, request that third parties not be told of the entry, after 3 months (within 5 years). | — | ⚖️ needs lawyer | CH | Rights Guide §2.4 | to be filled |   |

## Financial thresholds and cost rules

| # | ID | Label (EN / *DE*) | Value / rule | Shown in UI (dial / short EN / *short DE*) | Status | Scope | Source | Last verified | Reviewer comment |
| ---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 36 | `PARTEIENTSCHAEDIGUNG_FEE_RISK` | Opposing-party costs risk<br>*Parteientschädigung* | In civil proceedings the losing party may be ordered to pay the other party’s legal costs (Parteientschädigung), even where court fees are waived. | In civil proceedings the losing party may have to pay the other side’s legal costs (Parteientschädigung), even when court fees are waived.<br>*Im Zivilverfahren muss die unterliegende Partei eventuell die Anwaltskosten der Gegenseite zahlen (Parteientschädigung), auch ohne Gerichtskosten.* | ⚖️ needs lawyer | CH | Product Bible Block 4 (Civil Court export) | to be filled |   |
| 37 | `OHG_SOFORTHILFE_ZH` | OHG emergency aid (Zurich)<br>*OHG Soforthilfe ZH* | Art. 13 OHG: up to CHF 1,000 per person, not means-tested, via Zurich counselling centres; no police report required. | — | ⚖️ needs lawyer | ZH | Rights Guide §2.2 | to be filled |   |
| 38 | `ZH_ALBV_CAP` | Zurich child maintenance advance<br>*Alimentenbevorschussung ZH* | ZH AlimV: cap CHF 1,008 per month per child (as of Oct 2025); 2-month hard document cutoff; no retroactive advances. | — | ⚖️ needs lawyer | ZH | Companion §2.2 | to be filled |   |

## Open legal questions for the reviewer

| # | ID | Label (EN / *DE*) | Value / rule | Shown in UI (dial / short EN / *short DE*) | Status | Scope | Source | Last verified | Reviewer comment |
| ---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 39 | `OPEN_EDITIONSPFLICHT_TRIAGE_NOTES` | Could archived triage notes be ordered disclosed?<br>*Editionspflicht für archivierte Triage-Notizen?* | Open question: could notes a user keeps or archives in the app (Raw Inbox items, private scratchpads, triage notes not included in an export) be subject to a duty to produce documents (Editionspflicht / Herausgabepflicht) in criminal, civil or KESB proceedings, including on request of the other party? Do the per-audience export exclusions change that? Relevant provisions to be identified by the reviewing lawyer.<br>*Note: Added in Setup so the export design and the "Who can see this?" wording can be checked before survivor testing.* | — | ⚖️ needs lawyer | CH | Setup session (not from the research reports) | to be filled |   |

## Export and dossier disclaimers

| # | ID | Label (EN / *DE*) | Value / rule | Shown in UI (dial / short EN / *short DE*) | Status | Scope | Source | Last verified | Reviewer comment |
| ---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 40 | `EXPORT_SIMULATED_NOT_FOR_FILING` | Simulated demo export<br>*Simulierter Demo-Export* | Every printed page of a demo dossier carries a header and footer stating that it is a simulated export and not for filing with a court or authority. | SIMULATED DEMO EXPORT — NOT FOR COURT FILING<br>*SIMULIERTER DEMO-EXPORT — NICHT ZUR EINREICHUNG BEI GERICHT* | ⚖️ needs lawyer | CH | Pass 3 brief; Product Bible Block 4 | to be filled |   |
| 41 | `EXPORT_UPLOAD_TIME_SCOPE` | Timestamp scope (upload time only)<br>*Geltungsbereich des Zeitstempels (nur ab Upload)* | Simulated ZertES/eIDAS-style seals prove file existence and integrity from upload time onward only, not when the original was created or that it was authentic before upload. | Simulated timestamps prove integrity from upload time onward, not original creation time.<br>*Simulierte Zeitstempel belegen die Unversehrtheit erst ab dem Upload, nicht den Zeitpunkt der ursprünglichen Erstellung.* | ⚖️ needs lawyer | CH | Product Bible Block 1.3; Block 4 | to be filled |   |
| 42 | `EXPORT_NO_FACT_VERIFICATION` | No verification of facts<br>*Keine Prüfung der Fakten* | The platform records what the user logged; it does not verify the factual truth of any entry. | Observable events logged by the user. The app does not verify whether entries are true.<br>*Von der Nutzerin bzw. dem Nutzer erfasste Ereignisse. Die App prüft nicht, ob Einträge zutreffen.* | ⚖️ needs lawyer | CH | Product Bible Block 4 | to be filled |   |
| 43 | `EXPORT_GENERAL_INFO` | General information, not legal advice<br>*Allgemeine Information, keine Rechtsberatung* | Legal references in exports are general information only and are not legal advice. | General information, not legal advice. Ask your lawyer or Opferhilfe how this applies to you.<br>*Allgemeine Information, keine Rechtsberatung. Fragen Sie Ihre Anwältin, Ihren Anwalt oder die Opferhilfe, was für Sie gilt.* | ⚖️ needs lawyer | CH | Product Bible Block 1.3; Block 4 | to be filled |   |
| 44 | `MIGRATION_INDIVIDUAL_REVIEW` | Residence cases need individual review<br>*Aufenthaltsfälle brauchen Einzelfallprüfung* | Art. 50 AIG requires individual case review; consult FIZ or a migration lawyer before filing anything with the migration office. | Art. 50 AIG requires individual case review. Consult FIZ or a migration lawyer before filing.<br>*Art. 50 AIG verlangt eine Prüfung im Einzelfall. Wenden Sie sich vor einer Eingabe an FIZ oder eine Fachperson für Migrationsrecht.* | ⚖️ needs lawyer | CH | Product Bible Block 4 (Migrationsamt Stub) | to be filled |   |
| 45 | `ORDER_OVERLAP_NEUTRAL_NOTICE` | Overlapping logged orders<br>*Überschneidende erfasste Verfügungen* | Shown when two logged orders from different authorities touch the same subject in overlapping periods. The app only notices the overlap; it never decides how the orders interact or which one applies. | Two logged orders have overlapping terms or dates. Ask your lawyer or Opferhilfe how they interact.<br>*Zwei erfasste Verfügungen überschneiden sich bei Inhalt oder Zeitraum. Fragen Sie Ihre Anwältin, Ihren Anwalt oder die Opferhilfe, wie sie zusammenwirken.* | ⚖️ needs lawyer | CH | Pass 4 brief; Product Bible Pass 4 (Case Hub) | to be filled |   |
| 46 | `IN_APP_REMINDERS_ONLY` | In-app reminders only<br>*Erinnerungen nur in der App* | Deadline watches are shown inside the app only: no push notifications and no automatic countdowns. They do not replace checking dates with a lawyer or the authority. | Shown in the app only. No notifications, no countdowns. Please confirm dates with your lawyer or the authority.<br>*Nur in der App sichtbar. Keine Benachrichtigungen, kein Countdown. Bitte bestätigen Sie Daten mit Ihrer Anwältin, Ihrem Anwalt oder der Behörde.* | ⚖️ needs lawyer | CH | CLAUDE.md guardrails; Product Bible Pass 4 (Case Hub) | to be filled |   |

---

*German labels are drafts pending native-speaker review. "Scope" is CH (federal) or ZH (Canton of Zurich).*
