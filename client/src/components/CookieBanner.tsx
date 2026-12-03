import { useState, useEffect } from "react";
import {
  clearTrackingCookies,
  getConsentStatus,
  loadTracking,
  setConsent,
  OPEN_SETTINGS_EVENT,
} from "@/lib/consent";

export { getConsentStatus } from "@/lib/consent";
export type { ConsentStatus } from "@/lib/consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const status = getConsentStatus();
    if (status === "accepted") loadTracking();
    // Nach Widerruf: Reste entfernen, die Dienste kurz vor dem Neuladen noch geschrieben haben.
    if (status === "declined") clearTrackingCookies();
    if (status === null) setVisible(true);

    const open = () => setVisible(true);
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  const accept = () => {
    setConsent("accepted");
    setVisible(false);
  };

  const decline = () => {
    setConsent("declined");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        background: "white",
        borderTop: "1px solid #e5e7eb",
        boxShadow: "0 -4px 24px rgba(0,0,0,0.10)",
        padding: "1.1rem 1.5rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.9rem",
      }}
    >
      <div style={{ maxWidth: 900, margin: "0 auto", width: "100%" }}>
        <p
          style={{
            margin: 0,
            fontSize: "0.88rem",
            lineHeight: 1.6,
            color: "#374151",
          }}
        >
          🍪 Dürfen wir Statistik- und Marketing-Dienste nutzen (Google Analytics,
          Google Ads, Meta-Pixel, Umami)? Sie helfen uns, die Seite und unsere Anzeigen
          zu verbessern, und setzen dafür Cookies. Daten können dabei auch in die USA
          übertragen werden. Ohne deine Zustimmung laden wir sie nicht. Du kannst deine
          Wahl jederzeit über „Cookie-Einstellungen“ im Seitenfuß ändern. Mehr in der{" "}
          <a
            href="/datenschutz"
            style={{ color: "#0d7a6e", textDecoration: "underline" }}
          >
            Datenschutzerklärung
          </a>{" "}
          ·{" "}
          <a
            href="/impressum"
            style={{ color: "#0d7a6e", textDecoration: "underline" }}
          >
            Impressum
          </a>
        </p>
        <div
          style={{
            display: "flex",
            gap: "0.7rem",
            flexWrap: "wrap",
            marginTop: "0.5rem",
          }}
        >
          <button
            onClick={accept}
            style={{
              background: "#0d7a6e",
              color: "white",
              border: "none",
              borderRadius: 8,
              padding: "0.55rem 1.4rem",
              fontWeight: 700,
              fontSize: "0.88rem",
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Akzeptieren
          </button>
          <button
            onClick={decline}
            style={{
              background: "white",
              color: "#0d7a6e",
              border: "2px solid #0d7a6e",
              borderRadius: 8,
              padding: "0.45rem 1.3rem",
              fontWeight: 700,
              fontSize: "0.88rem",
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Ablehnen
          </button>
        </div>
      </div>
    </div>
  );
}
