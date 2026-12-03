/**
 * Gemeinsames Layout und Text-Bausteine für Impressum und Datenschutzerklärung.
 * Optik wie die übrigen Unterseiten (Faq, Tipps …): Sand-Navigation, Teal-Hero,
 * Inhalt auf Cream, Teal-Footer.
 */

import { useEffect, type CSSProperties, type ReactNode } from "react";
import { Link } from "wouter";
import LegalLinks from "./LegalLinks";

export function LegalPageLayout({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "var(--cream)", color: "var(--foreground)", minHeight: "100vh" }}>
      {/* NAV */}
      <nav style={{ background: "var(--cream)", borderBottom: "1px solid var(--border)", padding: "0.85rem 0", position: "sticky", top: 0, zIndex: 100 }}>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
          <Link href="/" style={{ fontFamily: "'DM Serif Display', serif", fontWeight: 700, fontSize: "1.2rem", color: "var(--teal)", textDecoration: "none" }}>
            ⚓ Mama-Hafen
          </Link>
          <Link href="/" style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--teal)", textDecoration: "none" }}>
            ← Zur Startseite
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ background: "var(--teal)", padding: "3.5rem 0 2.75rem", textAlign: "center" }}>
        <div className="container" style={{ maxWidth: 680 }}>
          <p style={{ fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.7)", marginBottom: "0.6rem" }}>
            {eyebrow}
          </p>
          <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(1.8rem, 5vw, 2.6rem)", color: "white", lineHeight: 1.2, marginBottom: intro ? "1rem" : 0 }}>
            {title}
          </h1>
          {intro && (
            <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.85)", lineHeight: 1.75, margin: 0 }}>
              {intro}
            </p>
          )}
        </div>
      </section>

      {/* INHALT */}
      <main style={{ padding: "3rem 0 4rem" }}>
        <div className="container legal-text" style={{ maxWidth: 760 }}>
          {children}
        </div>
      </main>

      {/* FOOTER */}
      <footer style={{ background: "var(--teal)", padding: "2rem 0", textAlign: "center" }}>
        <div className="container">
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.82rem", margin: "0 0 0.4rem" }}>
            © {new Date().getFullYear()} Mama-Hafen · ein Kurs von DARVISmedia
          </p>
          <LegalLinks tone="dark" />
        </div>
      </footer>

      <style>{`
        .legal-text a { color: var(--teal); text-decoration: underline; text-underline-offset: 2px; word-break: break-word; }
        .legal-text strong { color: var(--foreground); }
      `}</style>
    </div>
  );
}

export function H2({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      style={{
        fontFamily: "'DM Serif Display', serif",
        fontSize: "clamp(1.3rem, 3.5vw, 1.6rem)",
        color: "var(--teal)",
        lineHeight: 1.3,
        margin: "2.75rem 0 0.9rem",
        scrollMarginTop: "5rem",
      }}
    >
      {children}
    </h2>
  );
}

export function H3({ children }: { children: ReactNode }) {
  return (
    <h3 style={{ fontWeight: 700, fontSize: "1.02rem", color: "var(--foreground)", margin: "1.6rem 0 0.5rem", lineHeight: 1.4 }}>
      {children}
    </h3>
  );
}

export function P({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <p style={{ fontSize: "0.95rem", color: "var(--muted-foreground)", lineHeight: 1.75, margin: "0 0 0.9rem", ...style }}>
      {children}
    </p>
  );
}

export function UL({ children }: { children: ReactNode }) {
  return (
    <ul style={{ fontSize: "0.95rem", color: "var(--muted-foreground)", lineHeight: 1.75, margin: "0 0 0.9rem", paddingLeft: "1.25rem", listStyle: "disc" }}>
      {children}
    </ul>
  );
}

/** Hervorgehobener Kasten, z. B. für Adressen oder das Widerspruchsrecht */
export function Box({ children, accent = false }: { children: ReactNode; accent?: boolean }) {
  return (
    <div
      style={{
        background: accent ? "var(--sand)" : "white",
        border: accent ? "2px solid var(--teal)" : "1px solid var(--border)",
        borderRadius: 16,
        padding: "1.2rem 1.4rem",
        margin: "0 0 1.1rem",
        fontSize: "0.95rem",
        color: "var(--muted-foreground)",
        lineHeight: 1.75,
      }}
    >
      {children}
    </div>
  );
}

/** Einfache, auf Mobilgeräten horizontal scrollbare Tabelle */
export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  const cell: CSSProperties = {
    padding: "0.65rem 0.8rem",
    borderBottom: "1px solid var(--border)",
    textAlign: "left",
    verticalAlign: "top",
    lineHeight: 1.55,
  };
  return (
    <div style={{ overflowX: "auto", margin: "0 0 1.1rem", background: "white", border: "1px solid var(--border)", borderRadius: 14 }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem", color: "var(--muted-foreground)", minWidth: 520 }}>
        <thead>
          <tr style={{ background: "var(--sand)" }}>
            {head.map((h) => (
              <th key={h} style={{ ...cell, color: "var(--foreground)", fontWeight: 700 }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} style={{ ...cell, borderBottom: i === rows.length - 1 ? "none" : cell.borderBottom }}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Code-Schrift für Cookie-Namen */
export function C({ children }: { children: ReactNode }) {
  return (
    <code style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: "0.82em", background: "var(--sand)", padding: "0.05rem 0.3rem", borderRadius: 4, color: "var(--foreground)", wordBreak: "break-all" }}>
      {children}
    </code>
  );
}
