/**
 * Einwilligung für Statistik und Marketing (§ 25 TDDDG, Art. 6 Abs. 1 lit. a DSGVO).
 *
 * Ohne "Akzeptieren" wird nichts davon geladen: kein Google Tag Manager
 * (GA4, Google Ads, Meta-Pixel) und keine Umami-Statistik.
 * Die Auswahl liegt im localStorage unter `mama_hafen_cookie_consent`.
 * Über das Event `mamahafen:open-cookie-settings` (z. B. Link
 * "Cookie-Einstellungen" im Seitenfuß) öffnet sich der Banner erneut.
 */

export const CONSENT_KEY = "mama_hafen_cookie_consent";
export const OPEN_SETTINGS_EVENT = "mamahafen:open-cookie-settings";

const GTM_ID = "GTM-T8H7V5D3";

export type ConsentStatus = "accepted" | "declined" | null;

type GtagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  __mamaHafenTrackingLoaded?: boolean;
};

export function getConsentStatus(): ConsentStatus {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "accepted" || v === "declined" ? v : null;
  } catch {
    return null;
  }
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}

/** Lädt GTM und Umami. Nur aufrufen, wenn die Einwilligung vorliegt. */
export function loadTracking() {
  const w = window as GtagWindow;
  if (w.__mamaHafenTrackingLoaded) return;
  w.__mamaHafenTrackingLoaded = true;

  // Google Consent Mode v2: Standard "abgelehnt", dann Freigabe nach Einwilligung.
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
  });
  w.gtag("consent", "update", {
    ad_storage: "granted",
    ad_user_data: "granted",
    ad_personalization: "granted",
    analytics_storage: "granted",
  });

  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const gtm = document.createElement("script");
  gtm.async = true;
  gtm.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(gtm);

  const umamiEndpoint = import.meta.env.VITE_ANALYTICS_ENDPOINT as string | undefined;
  const umamiId = import.meta.env.VITE_ANALYTICS_WEBSITE_ID as string | undefined;
  if (umamiEndpoint && umamiId) {
    const umami = document.createElement("script");
    umami.defer = true;
    umami.src = `${umamiEndpoint}/umami`;
    umami.dataset.websiteId = umamiId;
    document.body.appendChild(umami);
  }
}

/** Entfernt Tracking-Cookies (auf dieser Domain und der Elterndomain). */
export function clearTrackingCookies() {
  const names = document.cookie
    .split(";")
    .map(c => c.split("=")[0].trim())
    .filter(n => /^(_ga|_gid|_gat|_gcl_|_fbp|_fbc)/.test(n));
  const host = location.hostname;
  const parts = host.split(".");
  const domains = new Set<string>(["", host, `.${host}`]);
  for (let i = 1; i < parts.length - 1; i++) domains.add(`.${parts.slice(i).join(".")}`);
  for (const name of names) {
    for (const d of Array.from(domains)) {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    }
  }
  try {
    for (const key of ["_gcl_ls", "lastExternalReferrer", "lastExternalReferrerTime"]) {
      localStorage.removeItem(key);
    }
  } catch {
    // ignorieren
  }
}

export function setConsent(status: "accepted" | "declined") {
  const before = getConsentStatus();
  try {
    localStorage.setItem(CONSENT_KEY, status);
  } catch {
    // ignorieren
  }
  if (status === "accepted") {
    loadTracking();
    return;
  }
  clearTrackingCookies();
  // Wurde Tracking in dieser Sitzung schon geladen, hilft nur ein Neuladen.
  if (before === "accepted" || (window as GtagWindow).__mamaHafenTrackingLoaded) {
    location.reload();
  }
}
