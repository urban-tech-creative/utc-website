'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import { clsx } from 'clsx';
import Button from '../Button/Button';
import Anchor from '../Anchor';
import {
  GA_MEASUREMENT_ID,
  OPEN_CONSENT_EVENT,
  clearAnalyticsCookies,
  readConsent,
  writeConsent,
  type ConsentChoice,
} from './consent';

export const COOKIE_CONSENT_DATA_TESTID = 'CookieConsent';

/**
 * UK GDPR / PECR cookie consent.
 *
 * Google Analytics is only loaded after the visitor clicks "Accept".
 * Rejecting (or withdrawing consent later) deletes any GA cookies.
 * Renders nothing when `GA_MEASUREMENT_ID` is empty.
 */
export default function CookieConsent() {
  const [choice, setChoice] = useState<ConsentChoice | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;
    const stored = readConsent();
    setChoice(stored);
    setOpen(stored === null);

    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  if (!GA_MEASUREMENT_ID) return null;

  const decide = (next: ConsentChoice) => {
    const withdrawing = choice === 'granted' && next === 'denied';
    writeConsent(next);
    setChoice(next);
    setOpen(false);
    if (next === 'denied') clearAnalyticsCookies();
    // gtag.js can't be unloaded once running — reload so it stops tracking.
    if (withdrawing) window.location.reload();
  };

  return (
    <>
      {choice === 'granted' && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });`}
          </Script>
        </>
      )}

      {open && (
        <section
          role="dialog"
          aria-labelledby="cookie-consent-title"
          aria-describedby="cookie-consent-body"
          data-testid={COOKIE_CONSENT_DATA_TESTID}
          className={clsx(
            'fixed z-50 bottom-4 left-4 right-4 sm:left-auto sm:max-w-md',
            'p-5 bg-theme-white text-theme-black',
            'border-4 border-theme-black rounded-tl-2xl',
            'shadow-[0.5rem_0.5rem_0_var(--theme-cyan)]',
          )}
        >
          <h2 id="cookie-consent-title" className="font-bold text-lg">Cookies</h2>
          <p id="cookie-consent-body" className="my-3 leading-6">
            We&rsquo;d like to use Google Analytics cookies to understand how people use this site.
            They&rsquo;re only set if you accept. See our <Anchor href="/cookies">cookie policy</Anchor>.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button variant="primary" label="Accept" onClick={() => decide('granted')} />
            <Button variant="secondary" label="Reject" onClick={() => decide('denied')} />
          </div>
        </section>
      )}
    </>
  );
}
