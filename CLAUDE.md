# Project: Swiss Post-Separation Evidence & Navigation Prototype

## Scope & Architecture
- **Frontend-only demo prototype.** Never wire up a real backend, database, authentication provider, file-upload server, or live AI API. All data lives in local TypeScript fixtures (`src/data/demoPersonas.ts`).
- **Privacy & Security Hygiene:** This repository is intentionally public, and the fictional demo is published to GitHub Pages (`.github/workflows/deploy.yml`) for reviewer walkthroughs. Never commit real personal data, real case files, or API keys. Zero third-party analytics, zero external web fonts, and zero external CDN scripts—bundle everything locally.
- **Persistent Demo Framing:** Display a subtle `"Demo"` banner on every screen. Label simulated AI pattern clustering, simulated ZertES seals, pseudonymous sign-up, and recovery codes clearly as `Simulated / Demo`. Collect **no email address** anywhere.

## Non-Negotiable Safety & Legal Guardrails
- **Zero-History Navigation & Quick-Exit:** Manage all screen navigation via React state—never push entries to `window.history`. The persistent Quick-Exit button must call `window.location.replace('https://www.meteoschweiz.admin.ch')`. Display an honest notice that Quick-Exit cannot clear browser history and advise using a private/incognito window.
- **Notifications OFF by Default:** Never trigger browser push notifications by default; deadline watches are in-app only.
- **Zero Legal Conclusions or Risk Scores:** Never generate legal verdicts, clinical diagnoses, or danger/risk scores. Frame order overlaps and rights cards neutrally (e.g., *"Ask your lawyer or Opferhilfe how these apply to you"*). Never display an automatic countdown for the 3-month *Strafantrag* window—show a neutral reminder to consult a lawyer.
- **Evidentiary Integrity:** Never overwrite original exhibits. Display draft translations side-by-side with a visible `"Uncertified Draft — For Triage Only"` watermark. Require an explicit **Art. 179ter StGB** covert-recording warning modal before simulated voice uploads.
- **Single Source of Legal Facts:** Never hard-code statutes, thresholds, or phone numbers in UI components. Import them exclusively from `src/data/legalConstants.ts` and render their `status` badge (`verified`, `unverified`, or `needs-lawyer`).
- **Calm "Oasis" Tone:** No red overdue counters, no guilt-inducing streaks, and blur media previews older than 30 days by default.

## Workflow & Verification
- Check `PLAN.md` for the active pass and read `docs/PRODUCT_BIBLE.md` for screen specs.
- Before marking any pass complete, run `npm run build` and `npm test` and fix all errors.