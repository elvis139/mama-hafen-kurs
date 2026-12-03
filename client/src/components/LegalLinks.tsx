/**
 * Rechtliche Links für den Seitenfuß: Impressum, Datenschutz, AGB, Cookie-Einstellungen.
 *
 * Die AGB liegen auf darvismedia.de (Vorgabe von Elvis).
 *
 * „Cookie-Einstellungen“ öffnet den Cookie-Banner erneut. Der Banner lauscht auf das
 * Fenster-Ereignis "mamahafen:open-cookie-settings" – hier wird bewusst nichts
 * importiert, nur das Ereignis ausgelöst.
 */

import type { CSSProperties } from "react";
import { Link } from "wouter";

export const OPEN_COOKIE_SETTINGS_EVENT = "mamahafen:open-cookie-settings";

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT));
}

type LegalLinksProps = {
  /** "light" = heller Hintergrund (dunkle Schrift), "dark" = dunkler Hintergrund (helle Schrift) */
  tone?: "light" | "dark";
  style?: CSSProperties;
  className?: string;
};

export default function LegalLinks({ tone = "light", style, className }: LegalLinksProps) {
  const color = tone === "dark" ? "rgba(255,255,255,0.6)" : "var(--muted-foreground)";

  const itemStyle: CSSProperties = {
    color,
    fontSize: "0.78rem",
    fontFamily: "'DM Sans', sans-serif",
    textDecoration: "none",
    lineHeight: 1.6,
  };

  return (
    <nav
      aria-label="Rechtliches"
      className={className}
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        gap: "0.35rem 1.2rem",
        ...style,
      }}
    >
      <Link href="/impressum" style={itemStyle}>
        Impressum
      </Link>
      <Link href="/datenschutz" style={itemStyle}>
        Datenschutz
      </Link>
      <a href="https://darvismedia.de/agb" target="_blank" rel="noopener noreferrer" style={itemStyle}>
        AGB
      </a>
      <button
        type="button"
        onClick={openCookieSettings}
        style={{
          ...itemStyle,
          background: "none",
          border: "none",
          padding: 0,
          cursor: "pointer",
        }}
      >
        Cookie-Einstellungen
      </button>
    </nav>
  );
}
