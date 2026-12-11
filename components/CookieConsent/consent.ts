/**
 * Google Analytics 4 Measurement ID (e.g. 'G-ABC123XYZ').
 * Leave empty to disable analytics entirely — no banner, no cookies.
 */
export const GA_MEASUREMENT_ID = 'G-M73WDZNL6Z';

export type ConsentChoice = 'granted' | 'denied';

const STORAGE_KEY = 'utc-cookie-consent';

/** Fired on `window` to re-open the consent banner (e.g. from the footer). */
export const OPEN_CONSENT_EVENT = 'utc:open-cookie-consent';

export function readConsent(): ConsentChoice | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
}

export function writeConsent(choice: ConsentChoice): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Storage unavailable (private mode etc.) — choice lasts for this page view only.
  }
}

/** Removes Google Analytics cookies (`_ga`, `_ga_*`) set on this domain. */
export function clearAnalyticsCookies(): void {
  const names = document.cookie
    .split(';')
    .map((c) => c.split('=')[0].trim())
    .filter((name) => name === '_ga' || name.startsWith('_ga_') || name === '_gid');

  const host = window.location.hostname;
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`];

  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ''}`;
    }
  }
}

export function openConsentBanner(): void {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}
