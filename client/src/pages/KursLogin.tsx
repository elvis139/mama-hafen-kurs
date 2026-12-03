/**
 * Mama-Hafen Kurs-Login – Magic-Link-Seite
 * Design: Coastal Calm – DM Serif Display + DM Sans, Teal + Sand + Coral
 *
 * Ablauf: E-Mail eingeben → der Server schickt einen Login-Link (…/kurs/login?token=…)
 * per Mail → beim Öffnen des Links wird das Token hier gegen eine Sitzung getauscht.
 * Das Token kommt nie in der API-Antwort zurück.
 */

import { trpc } from "@/lib/trpc";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import LegalLinks from "@/components/LegalLinks";

export default function KursLogin() {
  const [email, setEmail] = useState("");
  const [step, setStep] = useState<"input" | "sent" | "verifying" | "error">("input");
  const [errorMsg, setErrorMsg] = useState("");
  const [, navigate] = useLocation();

  const requestAccess = trpc.course.requestAccess.useMutation({
    onSuccess: () => {
      setStep("sent");
    },
    onError: (err) => {
      setErrorMsg(err.message);
      setStep("error");
    },
  });

  const verifyToken = trpc.course.verifyToken.useMutation({
    onSuccess: (data) => {
      localStorage.setItem("mama_hafen_session", data.sessionToken);
      navigate("/kurs");
    },
    onError: (err) => {
      setErrorMsg(err.message);
      setStep("error");
    },
  });

  // Beim Laden: Login-Link aus der Mail einlösen, sonst bestehende Sitzung nutzen
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    if (token) {
      // Token sofort aus der Adresszeile entfernen (Verlauf, Weitergabe)
      window.history.replaceState(null, "", window.location.pathname);
      setStep("verifying");
      verifyToken.mutate({ token });
      return;
    }
    if (localStorage.getItem("mama_hafen_session")) {
      navigate("/kurs");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    requestAccess.mutate({ email: email.trim() });
  };

  return (
    <div
      style={{
        minHeight: "100svh",
        background: "var(--cream)",
        fontFamily: "'DM Sans', sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem 1rem",
      }}
    >
      {/* Logo / Header */}
      <a
        href="/"
        style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: "1.3rem",
          fontWeight: 700,
          color: "var(--teal)",
          textDecoration: "none",
          marginBottom: "2.5rem",
          display: "flex",
          alignItems: "center",
          gap: "0.4rem",
        }}
      >
        ⚓ Mama-Hafen
      </a>

      {/* Karte */}
      <div
        style={{
          background: "white",
          borderRadius: 24,
          padding: "2.5rem 2rem",
          boxShadow: "0 8px 40px rgba(0,0,0,0.09)",
          border: "1px solid var(--border)",
          width: "100%",
          maxWidth: 440,
        }}
      >
        {step === "input" && (
          <>
            <div style={{ textAlign: "center", marginBottom: "1.8rem" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "0.8rem" }}>🔑</div>
              <h1
                style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: "1.6rem",
                  color: "var(--foreground)",
                  marginBottom: "0.5rem",
                }}
              >
                Zum Kurs anmelden
              </h1>
              <p style={{ color: "var(--muted-foreground)", fontSize: "0.92rem", lineHeight: 1.6 }}>
                Gib die E-Mail-Adresse ein, mit der du den Kurs gekauft hast. Wir schicken dir einen Login-Link.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "1rem" }}>
                <label
                  htmlFor="email"
                  style={{
                    display: "block",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    marginBottom: "0.4rem",
                    color: "var(--foreground)",
                  }}
                >
                  E-Mail-Adresse
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="deine@email.de"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "0.85rem 1rem",
                    border: "1.5px solid var(--border)",
                    borderRadius: 12,
                    fontSize: "0.97rem",
                    fontFamily: "'DM Sans', sans-serif",
                    outline: "none",
                    background: "var(--cream)",
                    color: "var(--foreground)",
                    boxSizing: "border-box",
                    transition: "border-color 0.2s",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--teal)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                />
              </div>

              <button
                type="submit"
                disabled={requestAccess.isPending}
                style={{
                  width: "100%",
                  background: requestAccess.isPending ? "var(--muted)" : "var(--teal)",
                  color: "white",
                  border: "none",
                  borderRadius: 12,
                  padding: "0.95rem",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 800,
                  fontSize: "1rem",
                  cursor: requestAccess.isPending ? "not-allowed" : "pointer",
                  transition: "background 0.2s",
                }}
              >
                {requestAccess.isPending ? "Wird verarbeitet…" : "🚀 Zugang anfordern"}
              </button>
            </form>

            <p
              style={{
                textAlign: "center",
                color: "var(--muted-foreground)",
                fontSize: "0.78rem",
                marginTop: "1.2rem",
                lineHeight: 1.5,
              }}
            >
              Kein Passwort nötig · Kein Spam · Jederzeit kündbar
            </p>
          </>
        )}

        {step === "sent" && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "2.5rem", marginBottom: "0.8rem" }}>📬</div>
            <h2
              style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: "1.4rem",
                marginBottom: "0.6rem",
                color: "var(--foreground)",
              }}
            >
              Schau in dein Postfach
            </h2>
            <p style={{ color: "var(--muted-foreground)", fontSize: "0.92rem", lineHeight: 1.6, marginBottom: "1.5rem" }}>
              Wir haben dir einen Login-Link an <strong>{email}</strong> geschickt. Er ist 15 Minuten gültig.
              Falls nichts ankommt, schau bitte auch im Spam-Ordner nach.
            </p>

            <button
              onClick={() => setStep("input")}
              style={{
                background: "none",
                border: "none",
                color: "var(--teal)",
                fontSize: "0.85rem",
                cursor: "pointer",
                textDecoration: "underline",
              }}
            >
              Andere E-Mail verwenden
            </button>
          </div>
        )}

        {step === "verifying" && (
          <div style={{ textAlign: "center", padding: "2rem 0" }}>
            <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>⏳</div>
            <p style={{ color: "var(--muted-foreground)" }}>Wird angemeldet…</p>
          </div>
        )}

        {step === "error" && (
          <div style={{ textAlign: "center" }}>
            {/* Kein Kurszugang: spezifische Meldung */}
            {errorMsg.includes("keinen Kurszugang") ? (
              <>
                <div style={{ fontSize: "2.5rem", marginBottom: "0.8rem" }}>🔒</div>
                <h2
                  style={{
                    fontFamily: "'DM Serif Display', serif",
                    fontSize: "1.35rem",
                    marginBottom: "0.7rem",
                    color: "var(--foreground)",
                  }}
                >
                  Kein Zugang gefunden
                </h2>
                <p
                  style={{
                    color: "var(--muted-foreground)",
                    fontSize: "0.92rem",
                    lineHeight: 1.7,
                    marginBottom: "0.8rem",
                  }}
                >
                  Für <strong style={{ color: "var(--foreground)" }}>{email}</strong> wurde kein Kurszugang gefunden.
                </p>
                <div
                  style={{
                    background: "#fff8f0",
                    border: "1.5px solid var(--coral)",
                    borderRadius: 14,
                    padding: "1rem 1.2rem",
                    marginBottom: "1.5rem",
                    textAlign: "left",
                  }}
                >
                  <p style={{ fontWeight: 700, fontSize: "0.88rem", color: "var(--foreground)", marginBottom: "0.5rem" }}>
                    Mögliche Ursachen:
                  </p>
                  <ul style={{ margin: 0, paddingLeft: "1.2rem", color: "var(--muted-foreground)", fontSize: "0.87rem", lineHeight: 1.7 }}>
                    <li>Du hast eine andere E-Mail-Adresse beim Kauf verwendet</li>
                    <li>Du hast den Kurs noch nicht gekauft</li>
                    <li>Dein Zugang wurde deaktiviert</li>
                  </ul>
                </div>
                <a
                  href="/"
                  style={{
                    display: "block",
                    background: "var(--coral)",
                    color: "white",
                    border: "none",
                    borderRadius: 12,
                    padding: "0.9rem 1.5rem",
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 800,
                    fontSize: "0.97rem",
                    textDecoration: "none",
                    marginBottom: "0.8rem",
                  }}
                >
                  ⚓ Kurs jetzt kaufen
                </a>
                <a
                  href="mailto:info@darvismedia.de"
                  style={{
                    display: "block",
                    background: "none",
                    border: "1.5px solid var(--teal)",
                    color: "var(--teal)",
                    borderRadius: 12,
                    padding: "0.8rem 1.5rem",
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    textDecoration: "none",
                    marginBottom: "1rem",
                  }}
                >
                  ✉️ Hilfe anfragen – info@darvismedia.de
                </a>
                <button
                  onClick={() => { setStep("input"); setErrorMsg(""); }}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--muted-foreground)",
                    fontSize: "0.85rem",
                    cursor: "pointer",
                    textDecoration: "underline",
                  }}
                >
                  Andere E-Mail versuchen
                </button>
              </>
            ) : (
              /* Allgemeiner Fehler */
              <>
                <div style={{ fontSize: "2.5rem", marginBottom: "0.8rem" }}>❌</div>
                <h2
                  style={{
                    fontFamily: "'DM Serif Display', serif",
                    fontSize: "1.3rem",
                    marginBottom: "0.6rem",
                    color: "var(--foreground)",
                  }}
                >
                  Etwas ist schiefgelaufen
                </h2>
                <p
                  style={{
                    color: "var(--muted-foreground)",
                    fontSize: "0.9rem",
                    lineHeight: 1.6,
                    marginBottom: "1.5rem",
                  }}
                >
                  {errorMsg}
                </p>
                <button
                  onClick={() => { setStep("input"); setErrorMsg(""); }}
                  style={{
                    background: "var(--teal)",
                    color: "white",
                    border: "none",
                    borderRadius: 10,
                    padding: "0.8rem 1.5rem",
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.95rem",
                    cursor: "pointer",
                  }}
                >
                  Erneut versuchen
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <p
        style={{
          marginTop: "2rem",
          color: "var(--muted-foreground)",
          fontSize: "0.78rem",
          textAlign: "center",
        }}
      >
        © {new Date().getFullYear()} Mama-Hafen · Ein Kurs von Darleen ·{" "}
        <a href="https://www.darvismedia.de" target="_blank" rel="noopener noreferrer" style={{ color: "var(--teal)" }}>
          darvismedia.de
        </a>
      </p>
      <LegalLinks style={{ marginTop: "0.5rem" }} />
    </div>
  );
}
