import Script from "next/script";

/**
 * Google Analytics 4 (gtag.js), plus optional extra Google tags (e.g. a Google Ads "AW-…" ID).
 *
 * consent = true turns on Google Consent Mode v2: storage starts "denied" (no cookies; Google receives
 * anonymous, cookieless pings) until the visitor accepts in <CookieConsent />, whose choice is kept in
 * localStorage["cookie-consent"]. consent = false loads GA normally.
 */
export function GoogleAnalytics({ id, consent = false, extraIds = [] }: { id: string; consent?: boolean; extraIds?: string[] }) {
  const consentInit = consent
    ? "gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});" +
      "try{if(localStorage.getItem('cookie-consent')==='granted'){gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});}}catch(e){}"
    : "";
  const configs = [id, ...extraIds].map((tag) => `gtag('config','${tag}');`).join("");
  return (
    <>
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;${consentInit}gtag('js',new Date());${configs}`}
      </Script>
      <Script id="ga4-lib" src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
    </>
  );
}
