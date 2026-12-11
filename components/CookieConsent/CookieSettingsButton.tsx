'use client';

import { GA_MEASUREMENT_ID, openConsentBanner } from './consent';

/** Re-opens the cookie consent banner. Renders nothing when analytics is disabled. */
export default function CookieSettingsButton({ className }: { className?: string }) {
  if (!GA_MEASUREMENT_ID) return null;
  return (
    <button type="button" onClick={openConsentBanner} className={className}>
      Cookie settings
    </button>
  );
}
