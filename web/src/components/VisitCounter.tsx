"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const ENDPOINT = "https://ecoprogress.vercel.app/api/pulse";
let firstView = true;

/**
 * Cookieless visit counter for the EcoProgress dashboard: one small request per page view with the page address
 * (and, on the first page only, the site the visitor came from). Nothing is stored on visitors' devices, so it needs
 * no cookie consent and counts everyone, whether or not they answer the cookie banner.
 * To stop counting your own visits in a browser, open any page once with ?eco-ignore=1 (?eco-ignore=0 undoes it).
 */
export function VisitCounter({ site }: { site: string }) {
  const pathname = usePathname();
  useEffect(() => {
    try {
      const flag = new URLSearchParams(window.location.search).get("eco-ignore");
      if (flag === "1") localStorage.setItem("eco-ignore", "1");
      if (flag === "0") localStorage.removeItem("eco-ignore");
      if (localStorage.getItem("eco-ignore")) return;
    } catch {
      // storage blocked: count as normal
    }
    if (navigator.webdriver) return; // automated browsers
    const body = JSON.stringify({ s: site, u: window.location.href, r: firstView ? document.referrer : "" });
    firstView = false;
    try {
      if (navigator.sendBeacon(ENDPOINT, body)) return;
    } catch {
      // fall through to fetch
    }
    fetch(ENDPOINT, { method: "POST", body, keepalive: true, mode: "no-cors" }).catch(() => {});
  }, [pathname, site]);
  return null;
}
