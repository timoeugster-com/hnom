/**
 * Quick-Exit: leave the app for a neutral Swiss weather site.
 *
 * `location.replace` swaps the current history entry instead of adding one,
 * so the Back button does not return here. It does NOT erase browser history:
 * the UI says so honestly and recommends a private/incognito window.
 *
 * Not a legal fact, so it lives here rather than in legalConstants.ts.
 */
export const QUICK_EXIT_URL = 'https://www.meteoschweiz.admin.ch';

/** `loc` is injectable only so tests can verify the call (jsdom's location cannot be spied on). */
export function quickExit(loc: Pick<Location, 'replace'> = window.location): void {
  loc.replace(QUICK_EXIT_URL);
}
