/**
 * Kurs-Router: Magic-Link-Login + Video-Tracking + Admin-Stats
 */

import { TRPCError } from "@trpc/server";
import { nanoid } from "nanoid";
import { z } from "zod";
import {
  deleteCommunityQuestion,
  getAdminStats,
  getAllCommunityQuestions,
  getAllCourseAccess,
  getCourseAccessByEmail,
  getCourseAccessByMagicToken,
  getCourseAccessBySessionToken,
  getCheckoutTestLogs,
  grantManualAccess,
  insertCommunityQuestion,
  insertVideoEvent,
  toggleCourseAccess,
  updateCourseAccessSession,
  upsertCourseAccess,
} from "../db";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";
import { ENV } from "../_core/env";
import { sendEmail } from "../email";
import { SITE_URL, legalMailFooterText } from "../legal";

const MAGIC_TOKEN_TTL_MS = 15 * 60 * 1000; // 15 Minuten
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 Tage

// Admin-E-Mail (Owner)
const ADMIN_EMAIL = "elvis@darvismedia.de";

// Feste Adresse für den Login-Link. Nie aus der Anfrage (Origin/Host) übernehmen,
// sonst könnte jemand Login-Links auf eine fremde Seite umleiten.
const LOGIN_BASE_URL = "https://mamahafen.manus.space";

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

async function sendLoginEmail(to: string, magicToken: string) {
  const link = `${LOGIN_BASE_URL}/kurs/login?token=${encodeURIComponent(magicToken)}`;
  await sendEmail({
    to,
    subject: "Dein Login-Link für den Mama-Hafen",
    html: `<div style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto;color:#2d2d2d">
  <h2 style="color:#2a7f7f">Anmelden im Mama-Hafen</h2>
  <p>Tippe auf den Button, um dich anzumelden. Der Link ist 15 Minuten gültig und funktioniert nur einmal.</p>
  <p><a href="${escapeHtml(link)}" style="display:inline-block;background:#2a7f7f;color:#fff;padding:12px 22px;border-radius:10px;text-decoration:none;font-weight:bold">Jetzt anmelden</a></p>
  <p style="font-size:13px;color:#777">Wenn du das nicht warst, kannst du diese Mail ignorieren.</p>
  <p style="font-size:12px;color:#999">DARVISmedia · Elvis Besmann · Endingerstraße 19 · 77694 Kehl<br/><a href="${SITE_URL}/impressum" style="color:#999">Impressum</a> · <a href="${SITE_URL}/datenschutz" style="color:#999">Datenschutz</a></p>
</div>`,
    text: `Anmelden im Mama-Hafen\n\nÖffne diesen Link, um dich anzumelden (15 Minuten gültig, nur einmal nutzbar):\n${link}\n\nWenn du das nicht warst, kannst du diese Mail ignorieren.` + legalMailFooterText(),
  });
}

export const courseRouter = router({
  /**
   * Zugang anfordern: E-Mail eingeben → Login-Link per E-Mail
   * Nur für Käufer (isActive=true) oder Admin
   */
  requestAccess: publicProcedure
    .input(z.object({ email: z.string().email("Bitte eine gültige E-Mail-Adresse eingeben.") }))
    .mutation(async ({ input }) => {
      const { email } = input;
      const normalizedEmail = email.toLowerCase().trim();

      // Admin bekommt immer Zugang
      const isAdmin = normalizedEmail === ADMIN_EMAIL.toLowerCase();

      if (!isAdmin) {
        // Prüfen ob Käufer
        const { getCourseAccessByEmail } = await import("../db");
        const existing = await getCourseAccessByEmail(normalizedEmail);
        if (!existing || !existing.isActive) {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "Diese E-Mail-Adresse hat keinen Kurszugang. Bitte kaufe den Kurs zuerst.",
          });
        }
      }

      const magicToken = nanoid(48);
      const tokenExpiresAt = new Date(Date.now() + MAGIC_TOKEN_TTL_MS);

      await upsertCourseAccess({
        email: normalizedEmail,
        magicToken,
        tokenExpiresAt,
        isActive: true,
      });

      // Den Schlüssel nur per Mail verschicken, nie an den Browser zurückgeben:
      // Sonst kommt jeder, der eine Käufer- oder die Admin-Adresse kennt, in das Konto.
      try {
        await sendLoginEmail(normalizedEmail, magicToken);
      } catch (err) {
        console.error("[course.requestAccess] Login-Mail konnte nicht gesendet werden", err);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Die Login-Mail konnte gerade nicht gesendet werden. Bitte versuche es in ein paar Minuten noch einmal.",
        });
      }

      return {
        success: true,
        message: "Wir haben dir einen Login-Link geschickt.",
      };
    }),

  /**
   * Token verifizieren: Magic-Token → Session-Token
   */
  verifyToken: publicProcedure
    .input(z.object({ token: z.string().min(1) }))
    .mutation(async ({ input }) => {
      const access = await getCourseAccessByMagicToken(input.token);

      if (!access) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Ungültiger oder abgelaufener Link. Bitte fordere einen neuen an.",
        });
      }

      if (!access.tokenExpiresAt || access.tokenExpiresAt < new Date()) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Dieser Link ist abgelaufen. Bitte fordere einen neuen an.",
        });
      }

      if (!access.isActive) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Dein Zugang ist deaktiviert. Bitte kontaktiere uns.",
        });
      }

      // Session-Token erstellen
      const sessionToken = nanoid(64);
      const sessionExpiresAt = new Date(Date.now() + SESSION_TTL_MS);

      await updateCourseAccessSession(access.email, sessionToken, sessionExpiresAt);

      return {
        success: true,
        sessionToken,
        email: access.email,
      };
    }),

  /**
   * Kurs-Zugang prüfen: Session-Token → Kurs-Daten
   */
  getAccess: publicProcedure
    .input(z.object({ sessionToken: z.string().min(1) }))
    .query(async ({ input }) => {
      const access = await getCourseAccessBySessionToken(input.sessionToken);

      if (!access) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Bitte melde dich an, um auf den Kurs zuzugreifen.",
        });
      }

      if (!access.sessionExpiresAt || access.sessionExpiresAt < new Date()) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Deine Sitzung ist abgelaufen. Bitte melde dich erneut an.",
        });
      }

      if (!access.isActive) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Dein Zugang ist deaktiviert.",
        });
      }

      return {
        email: access.email,
        grantedAt: access.grantedAt,
        hasAccess: true,
      };
    }),

  /**
   * Video-Event tracken: Start, Replay, Complete
   */
  trackVideoEvent: publicProcedure
    .input(z.object({
      sessionToken: z.string().min(1),
      videoId: z.string().min(1),
      videoTitle: z.string().min(1),
      eventType: z.enum(["start", "replay", "complete"]),
    }))
    .mutation(async ({ input }) => {
      const access = await getCourseAccessBySessionToken(input.sessionToken);
      if (!access || !access.isActive) return { success: false };

      await insertVideoEvent({
        email: access.email,
        videoId: input.videoId,
        videoTitle: input.videoTitle,
        eventType: input.eventType,
      });

      return { success: true };
    }),

  /**
   * Einzelne E-Mail manuell anlegen (Admin)
   */
  addSingleAccess: publicProcedure
    .input(z.object({
      sessionToken: z.string().min(1),
      email: z.string().email("Bitte eine gültige E-Mail-Adresse eingeben."),
    }))
    .mutation(async ({ input }) => {
      const access = await getCourseAccessBySessionToken(input.sessionToken);
      if (!access || access.email.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
        throw new TRPCError({ code: "FORBIDDEN", message: "Kein Zugriff." });
      }
      const email = await grantManualAccess(input.email);
      return { success: true, email };
    }),

  /**
   * Mehrere E-Mails per CSV-Import anlegen (Admin)
   */
  addBulkAccess: publicProcedure
    .input(z.object({
      sessionToken: z.string().min(1),
      emails: z.array(z.string().email()).min(1).max(500),
    }))
    .mutation(async ({ input }) => {
      const access = await getCourseAccessBySessionToken(input.sessionToken);
      if (!access || access.email.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
        throw new TRPCError({ code: "FORBIDDEN", message: "Kein Zugriff." });
      }
      const results: { email: string; status: "added" | "error"; error?: string }[] = [];
      for (const email of input.emails) {
        try {
          await grantManualAccess(email);
          results.push({ email, status: "added" });
        } catch (err) {
          results.push({ email, status: "error", error: String(err) });
        }
      }
      const added = results.filter(r => r.status === "added").length;
      const errors = results.filter(r => r.status === "error").length;
      return { success: true, added, errors, results };
    }),

  /**
   * Zugang deaktivieren oder reaktivieren (Admin)
   */
  toggleAccess: publicProcedure
    .input(z.object({
      sessionToken: z.string().min(1),
      email: z.string().email(),
      isActive: z.boolean(),
    }))
    .mutation(async ({ input }) => {
      const access = await getCourseAccessBySessionToken(input.sessionToken);
      if (!access || access.email.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
        throw new TRPCError({ code: "FORBIDDEN", message: "Kein Zugriff." });
      }
      await toggleCourseAccess(input.email, input.isActive);
      return { success: true };
    }),

  /**
   * Alle Zugänge abrufen (Admin) – inkl. deaktivierter
   */
  getAllAccess: publicProcedure
    .input(z.object({ sessionToken: z.string().min(1) }))
    .query(async ({ input }) => {
      const access = await getCourseAccessBySessionToken(input.sessionToken);
      if (!access || access.email.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
        throw new TRPCError({ code: "FORBIDDEN", message: "Kein Zugriff." });
      }
      const all = await getAllCourseAccess();
      return all;
    }),

  /**
   * Admin-Stats: Käuferliste, Video-Stats, Traffic-Quellen
   * Nur für Admin (elvis@darvismedia.de) – via Kurs-Session-Token
   */
  getAdminStats: publicProcedure
    .input(z.object({ sessionToken: z.string().min(1) }))
    .query(async ({ input }) => {
      // Session prüfen
      const access = await getCourseAccessBySessionToken(input.sessionToken);
      if (!access) {
        throw new TRPCError({ code: "UNAUTHORIZED", message: "Bitte einloggen." });
      }
      // Nur Admin-E-Mail darf Stats sehen
      if (access.email.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
        throw new TRPCError({ code: "FORBIDDEN", message: "Kein Zugriff." });
      }

      const stats = await getAdminStats();
      return stats;
    }),

  /**
   * Community-Frage einreichen
   * Öffentlich – Session-Token wird manuell validiert
   */
  submitQuestion: publicProcedure
    .input(
      z.object({
        sessionToken: z.string().min(1),
        question: z.string().min(10, "Bitte schreibe mindestens 10 Zeichen."),
      })
    )
    .mutation(async ({ input }) => {
      const access = await getCourseAccessBySessionToken(input.sessionToken);
      if (!access) {
        throw new TRPCError({ code: "UNAUTHORIZED", message: "Bitte einloggen." });
      }
      // In DB speichern
      await insertCommunityQuestion({
        userEmail: access.email,
        userName: access.email,
        question: input.question,
      });
      // E-Mail-Benachrichtigung an info@darvismedia.de
      try {
        const { sendEmail } = await import("../email");
        await sendEmail({
          to: "info@darvismedia.de",
          subject: "Frage von Mama-Hafen",
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #f8f5f0;">
              <h2 style="color: #2d7a7a;">⚓ Neue Frage von Mama-Hafen</h2>
              <p style="color: #555;"><strong>Von:</strong> ${access.email}</p>
              <hr style="border: none; border-top: 1px solid #ddd; margin: 16px 0;" />
              <div style="background: white; border-radius: 8px; padding: 20px; border-left: 4px solid #e8734a;">
                <p style="color: #333; line-height: 1.7; white-space: pre-wrap;">${input.question}</p>
              </div>
              <p style="color: #999; font-size: 0.85rem; margin-top: 16px;">Eingegangen am ${new Date().toLocaleDateString("de-DE", { day: "2-digit", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" })} Uhr</p>
            </div>
          `,
        });
      } catch (err) {
        console.error("[submitQuestion] E-Mail-Versand fehlgeschlagen:", err);
      }
      return { success: true };
    }),

  /**
   * Alle Community-Fragen abrufen (nur Admin)
   */
  getQuestions: publicProcedure
    .input(z.object({ sessionToken: z.string().min(1) }))
    .query(async ({ input }) => {
      const access = await getCourseAccessBySessionToken(input.sessionToken);
      if (!access) {
        throw new TRPCError({ code: "UNAUTHORIZED", message: "Bitte einloggen." });
      }
      if (access.email.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
        throw new TRPCError({ code: "FORBIDDEN", message: "Kein Zugriff." });
      }
      const questions = await getAllCommunityQuestions();
      return questions;
    }),

  deleteQuestion: publicProcedure
    .input(z.object({ sessionToken: z.string().min(1), questionId: z.number().int().positive() }))
    .mutation(async ({ input }) => {
      const access = await getCourseAccessBySessionToken(input.sessionToken);
      if (!access) {
        throw new TRPCError({ code: "UNAUTHORIZED", message: "Bitte einloggen." });
      }
      if (access.email.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
        throw new TRPCError({ code: "FORBIDDEN", message: "Kein Zugriff." });
      }
      await deleteCommunityQuestion(input.questionId);
      return { success: true };
    }),

  /**
   * Checkout-Test-Logs abrufen (nur Admin)
   */
  getCheckoutTestLogs: publicProcedure
    .input(z.object({ sessionToken: z.string().min(1) }))
    .query(async ({ input }) => {
      const access = await getCourseAccessBySessionToken(input.sessionToken);
      if (!access) {
        throw new TRPCError({ code: "UNAUTHORIZED", message: "Bitte einloggen." });
      }
      if (access.email.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
        throw new TRPCError({ code: "FORBIDDEN", message: "Kein Zugriff." });
      }
      const logs = await getCheckoutTestLogs();
      return logs;
    }),

  /**
   * Checkout manuell testen (nur Admin) – läuft im Hintergrund, speichert Log
   */
  runCheckoutTest: publicProcedure
    .input(z.object({ sessionToken: z.string().min(1) }))
    .mutation(async ({ input }) => {
      const access = await getCourseAccessBySessionToken(input.sessionToken);
      if (!access) {
        throw new TRPCError({ code: "UNAUTHORIZED", message: "Bitte einloggen." });
      }
      if (access.email.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
        throw new TRPCError({ code: "FORBIDDEN", message: "Kein Zugriff." });
      }

      // Test im Hintergrund ausführen (fire & forget)
      fetch("https://mamahafen-dswbdqtv.manus.space/api/scheduled/checkout-monitor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      }).catch(err => console.error("[runCheckoutTest] Fehler:", err));

      return { success: true, message: "Test gestartet. Ergebnis erscheint in wenigen Sekunden in den Logs." };
    }),
});
