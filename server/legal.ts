/**
 * Gemeinsame Rechts-Bausteine für Kundinnen-Mails und den Abmeldelink.
 */
import { createHmac, timingSafeEqual } from "node:crypto";
import { ENV } from "./_core/env";

// Feste Basis-URL, nie aus Request-Headern ableiten.
// Bei eigener Domain hier (und LOGIN_BASE_URL in routers/course.ts) anpassen.
export const SITE_URL = "https://mamahafen.manus.space";

// ── Abmeldung von der Bewertungsanfrage (§ 7 Abs. 3 UWG, Art. 21 DSGVO) ──

function optOutSignature(id: number): string {
  return createHmac("sha256", ENV.cookieSecret || "mama-hafen-optout")
    .update(`review-optout:${id}`)
    .digest("base64url")
    .slice(0, 32);
}

/** Link, mit dem sich eine Käuferin von der Bewertungsanfrage abmeldet. */
export function buildReviewOptOutUrl(followUpId: number): string {
  return `${SITE_URL}/api/review-optout?id=${followUpId}&s=${optOutSignature(followUpId)}`;
}

export function verifyOptOutSignature(id: number, signature: string): boolean {
  const expected = Buffer.from(optOutSignature(id));
  const given = Buffer.from(signature);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

/** HTML-Fußzeile für alle Kundinnen-Mails: Impressum, Datenschutz, optional Abmeldung. */
export function legalMailFooterHtml(optOutUrl?: string): string {
  const link = "color:rgba(255,255,255,0.9);text-decoration:underline;";
  const optOut = optOutUrl
    ? `<br/>Keine Feedback-Anfrage gewünscht? <a href="${optOutUrl}" style="${link}">Hier abmelden</a>`
    : "";
  return `<p style="margin:10px 0 0;font-size:12px;color:rgba(255,255,255,0.7);line-height:1.6;">
                DARVISmedia · Elvis Besmann · Endingerstraße 19 · 77694 Kehl<br/>
                <a href="${SITE_URL}/impressum" style="${link}">Impressum</a> ·
                <a href="${SITE_URL}/datenschutz" style="${link}">Datenschutz</a>${optOut}
              </p>`;
}

export function legalMailFooterText(optOutUrl?: string): string {
  return (
    `\n\n--\nDARVISmedia · Elvis Besmann · Endingerstraße 19 · 77694 Kehl\n` +
    `Impressum: ${SITE_URL}/impressum\nDatenschutz: ${SITE_URL}/datenschutz` +
    (optOutUrl ? `\nKeine Feedback-Anfrage gewünscht? Abmelden: ${optOutUrl}` : "")
  );
}
