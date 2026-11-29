"use client";

import { useSyncExternalStore } from "react";

const KEY = "cookie-consent";
const EVENT = "cookie-consent-change";

type Gtag = (...args: unknown[]) => void;

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

function readChoice() {
  try {
    return localStorage.getItem(KEY) ?? "unset";
  } catch {
    return "unset";
  }
}

/** Shows the banner again (e.g. from a footer "Cookie settings" link) so the visitor can change their choice. */
export function openCookieSettings() {
  try {
    localStorage.removeItem(KEY);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

/**
 * Cookie consent bar for Google Consent Mode v2 (pairs with <GoogleAnalytics consent />).
 * Accept and Decline are equally easy; the choice is remembered in localStorage.
 */
export function CookieConsent({ privacyHref }: { privacyHref?: string }) {
  // "server" during SSR/hydration, so nothing renders until the browser knows the stored choice.
  const choice = useSyncExternalStore(subscribe, readChoice, () => "server");
  if (choice !== "unset") return null;

  const decide = (granted: boolean) => {
    const value = granted ? "granted" : "denied";
    try {
      localStorage.setItem(KEY, value);
    } catch {}
    const gtag = (window as unknown as { gtag?: Gtag }).gtag;
    gtag?.("consent", "update", { ad_storage: value, ad_user_data: value, ad_personalization: value, analytics_storage: value });
    window.dispatchEvent(new Event(EVENT));
  };

  const button: React.CSSProperties = {
    font: "inherit",
    fontWeight: 600,
    fontSize: 14,
    padding: "8px 16px",
    borderRadius: 8,
    cursor: "pointer",
    minWidth: 96,
  };

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      style={{
        position: "fixed",
        left: 16,
        right: 16,
        bottom: 16,
        zIndex: 2147483000,
        maxWidth: 720,
        margin: "0 auto",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 12,
        padding: "14px 16px",
        borderRadius: 12,
        background: "#111827",
        color: "#f9fafb",
        boxShadow: "0 10px 30px rgba(0,0,0,.35)",
        fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
        fontSize: 14,
        lineHeight: 1.45,
      }}
    >
      <p style={{ margin: 0, flex: "1 1 320px" }}>
        We use cookies to measure site traffic and improve this site. You can accept or decline analytics cookies.
        {privacyHref && (
          <>
            {" "}
            <a href={privacyHref} style={{ color: "#93c5fd", textDecoration: "underline" }}>
              Privacy policy
            </a>
          </>
        )}
      </p>
      <div style={{ display: "flex", gap: 8 }}>
        <button type="button" onClick={() => decide(false)} style={{ ...button, background: "transparent", color: "#f9fafb", border: "1px solid #6b7280" }}>
          Decline
        </button>
        <button type="button" onClick={() => decide(true)} style={{ ...button, background: "#f9fafb", color: "#111827", border: "1px solid #f9fafb" }}>
          Accept
        </button>
      </div>
    </div>
  );
}
