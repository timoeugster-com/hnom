# Product Bible: Swiss Domestic Abuse Evidence & Post-Separation Companion (Demo Prototype)

**Scope:** Frontend-only React + TypeScript demo prototype (`localStorage`/in-memory state; zero backend, zero real encryption/TSA calls). All legal/institutional facts are sourced strictly from the four project research reports.
**Verification Legend:** `[verified]` = confirmed in force (`142` helpline 1 May 2026; `Art. 181b StGB` 1 Jan 2026; `Art. 50 AIG` 1 Jan 2025). `[unverified]` = specific contact/figure requiring operational check. `[needs-lawyer]` = statute, ordinance, or cantonal threshold requiring Swiss legal review.

---

## Block 1: Non-Negotiable Safety, Privacy & Ethical Guardrails

### 1.1 Privacy Promise & Device-Safety Honesty
- **Pseudonymous Simulated Sign-Up:** No real name, **no email address**, and no phone number/SMS 2FA. Onboarding generates a simulated user-held recovery code (stored only in local demo state) with a prompt to keep it with a trusted person (*Vertrauensperson*).
- **"Who Can See This?" Screen:** Plain-language disclosure explaining that demo data stays in the browser, zero third-party analytics/trackers run, and the platform cannot read or disclose vault contents (modeling zero-knowledge Swiss hosting aligned with `Art. 20 Abs. 3` & `Art. 26 nDSG` `[needs-lawyer]`).
- **1-Tap "Delete Everything" Wipe:** Persistent setting and onboarding control that immediately clears all local demo state and resets to Safe Entry.
- **Device-Compromise Warning:** Upfront notice stating that if an abuser knows the phone PIN, shares an iCloud/Google account, or installed stalkerware, they can still see activity. Include explicit guidance never to delete suspected stalkerware abruptly without consulting a specialist (`142` `[verified]`), as sudden removal can trigger escalation.
- **Notifications OFF by Default:** Zero push, SMS, or email alerts. Deadline reminders appear exclusively in-app.

### 1.2 Quick-Exit & Zero-History Navigation
- **Zero-History React Routing:** All internal screen transitions use React state only (`window.history.pushState` is never called).
- **Quick-Exit Control:** Persistent top-bar button calling `window.location.replace('https://www.meteoschweiz.admin.ch')` (neutral Swiss weather site). An inline tooltip states honestly that Quick-Exit cannot erase browser history or router logs and recommends using a private/incognito window.

### 1.3 AI, Evidentiary & Legal Boundaries
- **Simulated Demo Transparency:** All simulated AI pattern clusters and cryptographic seals carry a visible `Demo` badge.
- **Zero Verdicts, Diagnoses, or Risk Scores:** Never output legal conclusions (e.g., *"This is stalking"*), clinical/perpetrator labels (e.g., *"narcissist"*), or danger/lethality scores. Use neutral terms (*"Documented Person / Other Party"*).
- **Neutral Legal Framing:** Rights and Myths cards display a general-information disclaimer (*"General information, not legal advice"*). Overlapping court/police orders show neutral wording (*"Ask your lawyer or Opferhilfe"*).
- **3-Month *Strafantrag* Reminder:** Display a calm, neutral informational reminder about the 3-month complaint window for `Art. 181b StGB` `[verified]` and other *Antragsdelikte* `[needs-lawyer]`—never an anxiety-inducing automatic countdown timer.
- **Mandatory Audio Warning (`Art. 179ter StGB` `[needs-lawyer]`):** No covert recording feature exists. Any audio upload triggers a blocking modal warning that secretly recording non-public conversations without all parties' consent is generally punishable in Switzerland and advising consultation with a lawyer or Opferhilfe before submission.
- **Immutable Originals & Draft Translations:** Never overwrite historical logs (use dated addenda). Display foreign-language or dialect items side-by-side: immutable original on the left, right column watermarked `"UNBEGLAUBIGTE ARBEITSÜBERSETZUNG / UNCERTIFIED DRAFT — FOR TRIAGE ONLY"`.
- **Upload-Only Timestamp Scope:** Every simulated ZertES/eIDAS seal carries the disclaimer: *"Proves file existence and integrity from upload time only—not authenticity prior to upload."*

---

## Block 2: Screen Architecture & 5-Pass Build Map

| Pass | Core Screens & Components | Key Operational Mechanics |
| :--- | :--- | :--- |
| **Pass 1** | **Safe Entry, Privacy Promise & Oasis Home** | Pseudonymous onboarding (no email), recovery code display, `"Who can see this?"` screen, device-safety warning, Quick-Exit bar, `117`/`142` emergency strip, 1-tap `"Delete everything"`, and **Quiet Mode** toggle (hides traumatic logs behind a neutral status card while keeping in-app deadline reminders active). |
| **Pass 2** | **15-Second Capture (`Raw Inbox`), `Curated Timeline` & Pattern View** | **3-tap Capture:** (1) File/Photo/Voice/Text + `Art. 179ter` audio gate; (2) 1 category pill (*Message/Stalking*, *Child/Handover*, *Money/Alimente*, *Authority/Order*, *Safety/Physical*); (3) *Seal & Close* into `Raw Inbox`. **Triage:** Promote items to `Curated Timeline` separating *Objective Facts* from *Daily-Life Impact*. **Pattern View (`Demo`):** Neutral frequency/escalation counts (e.g., nighttime message clusters) with zero risk scores. |
| **Pass 3** | **Role-Specific HTML Print-Preview Dossier Export** | Audience selector generating clean, print-CSS HTML previews (`window.print()`) from `Curated Timeline` for: *Police/Prosecutor*, *KESB*, *Civil Court*, *1-Page Call Prep Card*, and *Migrationsamt (Art. 50 AIG) Stub*. Includes simulated ZertES hash manifest (`Demo`), addendum trail, and audience-specific disclaimers. |
| **Pass 4** | **Post-Separation Companion Stubs** | **Case Hub:** Authority registry (Police, Prosecutor, Civil Court, KESB, Migration, Alimentenhilfe) with case numbers, active orders, and neutral overlap alert (*"Ask your lawyer or Opferhilfe"*). **Co-Parenting Log:** Tags everyday (`Art. 301 Abs. 1bis ZGB`) vs. major decisions, handover breaches, and calm user responses. **Maintenance/ALBV Tracker:** Payment shortfall ledger + Zurich 2-month document-cutoff checklist. |
| **Pass 5** | **Know Your Rights & Support Hub** | Dual-track triage (4 Pathways), Plain Language + *Leichte Sprache* toggle, 8 Myth vs. Law cards, and filterable Swiss/Zurich support directory separating `117`/`144`, `142`, and `143`. |

---

## Block 3: Centralised Legal, Financial & Support Constants Table

| Key | Display Label (EN / DE) | Value / Statutory Anchor | Verification Status | Source |
| :--- | :--- | :--- | :--- | :--- |
| `EMERGENCY_POLICE` | Police Emergency (Acute Danger) / Polizei Notruf | **117** (Immediate life-threatening emergency dispatch) | `[unverified]` | Rights Guide §3 |
| `EMERGENCY_AMBULANCE` | Medical Emergency / Sanität Notruf | **144** (Immediate medical crisis dispatch) | `[unverified]` | Rights Guide §3 |
| `HELPLINE_OHG_142` | National Victim Support / Opferhilfe-Nummer | **142** — Free, confidential, anonymous 24/7 violence counselling (launched 1 May 2026; **not** emergency dispatch) | `[verified]` | Rights Guide §2.2; Foundational §4 |
| `HELPLINE_EMOTIONAL_143` | Emotional Support / Die Dargebotene Hand | **143** — Free, anonymous 24/7 phone, chat & mail for emotional overwhelm | `[unverified]` | Rights Guide §3; Companion §2.6 |
| `HELPLINE_YOUTH_147` | Youth Helpline / Pro Juventute | **147** — 24/7 free support for children & youth | `[unverified]` | Rights Guide §3 |
| `ZH_BIF` | BIF Zurich (Women's DV Counselling) / BIF Zürich | **044 278 99 99** · bif-frauenberatung.ch (OHG) | `[unverified]` | Rights Guide §3 |
| `ZH_SHELTER_VIOLETTA` | Women's Shelter Zurich / Frauenhaus Zürich Violetta | **044 350 04 04** (24/7; secret address; OHG-funded) | `[unverified]` | Rights Guide §3 |
| `ZH_FIZ` | FIZ Zurich (Migrant Women & Residence) / FIZ Zürich | **044 436 90 00** · fiz-info.ch | `[unverified]` | Rights Guide §3 |
| `ZH_SCHULDEN` | Debt Counselling ZH / Schuldenberatung ZH | **0800 708 708** (Free hotline Mo–Thu 10–13) | `[unverified]` | Rights Guide §3 |
| `STALKING_STATUTE` | Criminal Stalking / Nachstellung | **Art. 181b StGB** — In force 1 Jan 2026; *Antragsdelikt* (3-month complaint window); non-retroactive | `[verified]` | Foundational §2; Rights Guide §2.3 |
| `RESIDENCE_ART50` | Residence Hardship (DV) / Härtefall häusliche Gewalt | **Art. 50 AIG** & **Art. 77f VZAE** — Amended 1 Jan 2025; covers B/L/F permits, children & hardship *Konkubinat*; 6 statutory indicators (Ziff. 1–6) | `[verified]` | Companion §2.4; Rights Guide §2.6 |
| `AUDIO_BAN_179TER` | Covert Recording Ban / Heimliche Aufnahme | **Art. 179ter StGB** — Secretly recording non-public conversations without consent is punishable on complaint | `[needs-lawyer]` | Foundational §3 |
| `ZH_GSG_EVICTION` | ZH Police Eviction / Polizeiliche Wegweisung ZH | **§§ 3–15 GSG ZH** — 14-day police ban; **8-day** window to apply to ZMG for extension (up to 3 mos) | `[needs-lawyer]` | Rights Guide §2.1 |
| `CIVIL_ORDER_28B` | Civil Protection Order / Zivilrechtlicher Gewaltschutz | **Art. 28b ZGB** & **Art. 114 lit. f ZPO** — CHF 0 court fees (loser may still owe opponent's legal fees) | `[needs-lawyer]` | Rights Guide §2.4 |
| `OHG_SOFORTHILFE_ZH` | OHG Emergency Aid (ZH) / OHG Soforthilfe ZH | **Art. 13 OHG** — Up to **CHF 1,000/person** non-means-tested via ZH centres; no police report required | `[needs-lawyer]` | Rights Guide §2.2 |
| `COPARENT_DAILY` | Everyday Care Authority / Alltägliche Entscheidungen | **Art. 301 Abs. 1bis ZGB** — Caring parent decides everyday & urgent matters alone under joint authority | `[needs-lawyer]` | Rights Guide §2.5; Companion §2.1 |
| `ZH_ALBV_CAP` | ZH Child Maintenance Advance / Alimentenbevorschussung | **ZH AlimV** — Cap **CHF 1,008/mo** per child (Oct 2025); **2-month** hard doc cutoff; no retroactive advances | `[needs-lawyer]` | Companion §2.2 |
| `DEBT_SHIELD_8A` | Hide Abusive Debt Entry / Betreibung nicht bekanntgeben | **Art. 8a Abs. 3 lit. d SchKG** — Request third-party hiding after 3 mos (within 5 yrs) after *Rechtsvorschlag* | `[needs-lawyer]` | Rights Guide §2.4 |

---

## Block 4: Role-Specific HTML Print-Preview Specifications

| Export Audience | Included Content | Excluded Content | Mandatory Disclaimers |
| :--- | :--- | :--- | :--- |
| **Police / Prosecutor** (*Polizei / Staatsanwaltschaft*) | 1–2 page executive chronology; recurring pattern counts (`Demo`) showing persistence (`Art. 181b StGB` `[verified]`); dated written "no contact" boundary; witness contacts; medical/police reference numbers; simulated ZertES hash manifest (`Demo`). | Private emotional scratchpads; unreviewed `Raw Inbox` items; unverified/quarantined covert audio unless explicitly cleared; AI danger scores. | Upload-only timestamp scope; platform does not verify factual truth; `Art. 179ter StGB` `[needs-lawyer]` audio caution; neutral 3-month *Strafantrag* reminder. |
| **KESB / Family Authority** | Child-welfare chronology (*Kindeswohl*); observable child impacts; handover breaches; cross-authority reference table (police/court orders); survivor's calm, child-focused responses to counter "parental conflict" framing. | Graphic adult-only injury photos (unless child-relevant); clinical labels or "parental alienation" diagnoses; low-severity routine friction. | General-information & non-verification header; neutral framing (*"Observable events logged by user"*); upload-only timestamp scope. |
| **Civil Court** (*Art. 28b ZGB / Eheschutz*) | Duration, frequency, and escalation summary; concrete daily-life impacts supporting proportionality of contact/radius bans; order-compliance timeline; flagged exhibits for `Art. 129 ZPO` `[needs-lawyer]` translation. | Uncurated raw chat dumps; private therapy notes; legal conclusions. | Non-verification header; watermarked `"Uncertified Draft"` on translations; upload-only timestamp scope; note on opposing-party fee risk (`Parteientschädigung` `[needs-lawyer]`). |
| **1-Page Call Prep Card** (*142 / BIF / Shelter*) | Active orders & case numbers; key dates; involved agencies; top 3 immediate needs; children/accessibility notes—designed to prevent repetitive trauma narration. | Full incident logs; media attachments; cryptographic manifests. | General-info framing; emergency distinction (`117` acute danger vs. `142` `[verified]` counselling). |
| **Migrationsamt Stub** (*Art. 50 AIG* `[verified]`) | Index mapped to the 6 statutory indicators (`Art. 50 Abs. 2 lit. a Ziff. 1–6 AIG` `[verified]`: OHG, shelter, orders, medical, police, convictions) + `Art. 77f VZAE` `[needs-lawyer]` isolation/integration log + side-by-side draft translations. | Unrelated civil/budget notes; unverified raw inbox noise. | *"Art. 50 AIG requires individual case review—consult FIZ or a migration lawyer before filing"*; `"Uncertified Draft"` translation watermark. |

---

## Block 5: Know Your Rights & Support Content Seed (Prototype Copy)

### 5.1 Four Triage Pathways (General-Info Framing)

1. **Immediate Safety**
   - *Plain Language:* If you are in immediate danger, call **117** `[unverified]`—police can order an abusive partner out of your home even if only their name is on the lease `[needs-lawyer]`. You can also call **142** `[verified]` or enter a secret women's shelter without money or a police report `[needs-lawyer]`.
   - *Leichte Sprache:* Haben Sie jetzt Angst? Rufen Sie sofort die Polizei **117** an. Für gratis Hilfe ohne Polizei-Anzeige rufen Sie Tag und Nacht **142** an.
   - *What you do NOT have to decide today:* You do not have to decide today whether to divorce, press criminal charges, or move permanently.

2. **Post-Separation & Children**
   - *Plain Language:* Children who see or hear violence have their own right to free Victim Support, and under joint parental authority you still decide everyday care alone (`Art. 301 Abs. 1bis ZGB` `[needs-lawyer]`). If handovers feel unsafe, you can ask a court or KESB for supervised handovers rather than facing your ex-partner alone `[needs-lawyer]`.
   - *Leichte Sprache:* Auch Kinder haben ein eigenes Recht auf gratis Hilfe. Im Alltag dürfen Sie für Ihr Kind allein entscheiden, zum Beispiel bei normalen Arzt-Besuchen.
   - *What you do NOT have to decide today:* You do not have to renegotiate custody or answer hostile co-parenting messages tonight.

3. **Money & Housing**
   - *Plain Language:* Married spouses do not need permission to separate, and a judge can assign the family home to you even if the lease is only in your partner's name `[needs-lawyer]`. If court-ordered maintenance goes unpaid, municipal *Alimentenhilfe* offers free collection and—for children—advance payments `[needs-lawyer]`.
   - *Leichte Sprache:* Sie dürfen sich trennen, auch wenn Ihr Ehemann dagegen ist. Zahlt er keinen Unterhalt, hilft Ihnen die Gemeinde gratis beim Eintreiben.
   - *What you do NOT have to decide today:* You do not have to file for divorce or settle long-term finances today.

4. **Residence & Work**
   - *Plain Language:* Since 1 January 2025, revised `Art. 50 AIG` `[verified]` strengthens residence protection for domestic-violence survivors across B, L, and F permits, though solid documentation is required. Your employer has no right to know your medical diagnosis or that you experienced domestic violence `[needs-lawyer]`.
   - *Leichte Sprache:* Seit 2025 schützt das Gesetz Ihren Aufenthalt bei Gewalt besser—sammeln Sie früh Beweise. Bei der Arbeit müssen Sie nicht sagen, dass Sie Gewalt erleben.
   - *What you do NOT have to decide today:* Do not resign from your job or sign immigration papers under pressure tonight.

### 5.2 Top 8 General-Info "Common Myths vs. What Swiss Law Generally Says"

| # | Common Myth | What Swiss Law Generally Says (General Info, Not Legal Advice) | Status |
| :--- | :--- | :--- | :--- |
| **1** | *"If you leave me, you'll be deported immediately."* | Revised **Art. 50 AIG** (in force 1 Jan 2025) protects domestic-violence survivors across B, L, and F permits (plus children and hardship *Konkubinat*), regardless of marriage length. Solid evidence is still required—consult FIZ or a migration lawyer early. | `[verified]` |
| **2** | *"With joint custody, I can veto every doctor visit or haircut."* | Under **Art. 301 Abs. 1bis ZGB**, the caring parent decides everyday and urgent matters alone; joint consent applies only to major decisions (e.g., moving abroad or changing schools). | `[needs-lawyer]` |
| **3** | *"After a year apart, police can't touch me anymore."* | Serious offences (coercion, sexual violence) are always prosecuted automatically. After 1 year, threats and simple/repeated assaults—and stalking under **Art. 181b StGB** (in force 1 Jan 2026)—remain crimes prosecuted via a *Strafantrag* within 3 months. | `[verified]` / `[needs-lawyer]` |
| **4** | *"The lease is only in my name—leave and you're on the street."* | Police can evict an abuser regardless of lease/title (**§ 3 GSG ZH**), and in *Eheschutz* or divorce, courts assign the family home based on need and children's stability (**Art. 176 / 121 ZGB**). *(Unmarried partners lack permanent lease-transfer rights.)* | `[needs-lawyer]` |
| **5** | *"You can't get Victim Support or a shelter without pressing charges."* | Free, anonymous counselling on **142**, OHG *Soforthilfe*, and women's shelter admission do not require a police report (*Strafanzeige*). | `[verified]` / `[needs-lawyer]` |
| **6** | *"Nothing counts without bruises."* | Psychological violence, threats, coercion, and persistent stalking (**Art. 181b StGB**) are legally recognized for police orders, civil bans (**Art. 28b ZGB**), OHG aid, and **Art. 50 AIG**, though written/medical records are essential. | `[verified]` / `[needs-lawyer]` |
| **7** | *"I'll report you to KESB and they'll take the kids."* | A *Gefährdungsmeldung* (**Art. 314c ZGB**) is not proof. KESB must investigate objectively, hear you personally (**Art. 447 ZGB**), grant file access (**Art. 449b ZGB**), and act proportionately. | `[needs-lawyer]` |
| **8** | *"I'll stop paying maintenance and ruin your credit with Betreibungen."* | Municipalities provide free maintenance collection (**InkHV**), can block pension cash-outs, and advance child maintenance. For unjustified *Betreibungen*, file a *Rechtsvorschlag* within 10 days; after 3 months (within 5 years), request third-party hiding (**Art. 8a Abs. 3 lit. d SchKG**). | `[needs-lawyer]` |

---

## Block 6: Visual, Accessibility & Anti-Burnout UX Rules

- **Swiss-Minimalist "Oasis" Aesthetic:** Calm neutral palette (soft slate, warm off-white, muted sage), generous whitespace, crisp typography, and zero distressing imagery (no bruised silhouettes or harsh red warning banners).
- **Zero Burnout Triggers:** Strictly ban red notification badges, overdue counters, gamified logging streaks, and scolding copy. Embed gentle pause prompts (*"Nothing here requires a decision tonight"*).
- **Trauma Content Shields:** Media previews older than 30 days render blurred by default with a calm text summary, requiring an explicit tap to unblur.
- **Accessibility (WCAG 2.1/2.2 AA & eCH-0059):** Full keyboard operability, semantic HTML/ARIA landmarks for screen readers, `>=44x44 px` touch targets, and a persistent **High-Contrast Mode** toggle.
- **Sample *Leichte Sprache* (DIN SPEC 33429:2025-03) Toggle:** Implement an interactive plain-to-*Leichte Sprache* toggle on three prototype surfaces: (1) Onboarding / Privacy Promise, (2) 15-Second Quick Capture, and (3) one Rights Triage Card.