/**
 * Tests für den Kurs-Router (course.ts)
 * Testet: requestAccess, verifyToken, getAccess
 */

import { describe, expect, it, vi, beforeEach } from "vitest";

// Datenbank-Mocks
vi.mock("./db", () => ({
  getCourseAccessByEmail: vi.fn(),
  getCourseAccessByMagicToken: vi.fn(),
  getCourseAccessBySessionToken: vi.fn(),
  upsertCourseAccess: vi.fn(),
  updateCourseAccessSession: vi.fn(),
}));

// E-Mail-Versand mocken (kein echter Versand im Test)
vi.mock("./email", () => ({
  sendEmail: vi.fn(),
  sendWelcomeEmail: vi.fn(),
}));

import * as db from "./db";
import * as email from "./email";
import { courseRouter } from "./routers/course";
import { TRPCError } from "@trpc/server";

// Hilfsfunktion: Caller ohne Auth-Kontext erstellen
function createCaller() {
  return courseRouter.createCaller({} as any);
}

describe("course.requestAccess", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(db.upsertCourseAccess).mockResolvedValue(undefined);
    vi.mocked(email.sendEmail).mockResolvedValue(undefined);
    // Käuferin mit aktivem Zugang
    vi.mocked(db.getCourseAccessByEmail).mockResolvedValue({ email: "test@example.com", isActive: true } as any);
  });

  it("gibt das Token NICHT zurück, sondern schickt es per Mail", async () => {
    const caller = createCaller();
    const result = await caller.requestAccess({ email: "test@example.com" });

    expect(result.success).toBe(true);
    expect(JSON.stringify(result)).not.toMatch(/token/i);
    const saved = vi.mocked(db.upsertCourseAccess).mock.calls[0][0] as any;
    expect(typeof saved.magicToken).toBe("string");
    expect(saved.magicToken.length).toBeGreaterThan(10);
    expect(JSON.stringify(result)).not.toContain(saved.magicToken);

    expect(email.sendEmail).toHaveBeenCalledTimes(1);
    const mail = vi.mocked(email.sendEmail).mock.calls[0][0];
    expect(mail.to).toBe("test@example.com");
    expect(mail.html).toContain(`https://mamahafen.manus.space/kurs/login?token=${saved.magicToken}`);
  });

  it("Admin-Adresse: Link geht an das Admin-Postfach, nichts kommt in der Antwort zurück", async () => {
    const caller = createCaller();
    const result = await caller.requestAccess({ email: "elvis@darvismedia.de" });

    expect(JSON.stringify(result)).not.toMatch(/token/i);
    expect(vi.mocked(email.sendEmail).mock.calls[0][0].to).toBe("elvis@darvismedia.de");
  });

  it("der Link zeigt immer auf die feste Adresse, egal was die Anfrage als Origin schickt", async () => {
    const caller = courseRouter.createCaller({ req: { headers: { origin: "https://boese.example", host: "boese.example" } } } as any);
    await caller.requestAccess({ email: "test@example.com" });
    const mail = vi.mocked(email.sendEmail).mock.calls[0][0];
    expect(mail.html).not.toContain("boese.example");
    expect(mail.text).toContain("https://mamahafen.manus.space/kurs/login?token=");
  });

  it("ohne Kurszugang: FORBIDDEN und keine Mail", async () => {
    vi.mocked(db.getCourseAccessByEmail).mockResolvedValue(undefined);
    const caller = createCaller();
    await expect(caller.requestAccess({ email: "fremd@example.com" })).rejects.toThrow(TRPCError);
    expect(email.sendEmail).not.toHaveBeenCalled();
  });

  it("Mailversand schlägt fehl: Fehler statt stiller Erfolgsmeldung", async () => {
    vi.mocked(email.sendEmail).mockRejectedValue(new Error("SMTP down"));
    const caller = createCaller();
    await expect(caller.requestAccess({ email: "test@example.com" })).rejects.toThrow(/Login-Mail/);
  });

  it("normalisiert die E-Mail-Adresse (Kleinbuchstaben)", async () => {
    const caller = createCaller();
    await caller.requestAccess({ email: "TEST@EXAMPLE.COM" });

    expect(db.upsertCourseAccess).toHaveBeenCalledWith(
      expect.objectContaining({ email: "test@example.com" })
    );
  });

  it("wirft einen Fehler bei ungültiger E-Mail", async () => {
    const caller = createCaller();
    await expect(
      caller.requestAccess({ email: "keine-email" })
    ).rejects.toThrow();
  });
});

describe("course.verifyToken", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("erstellt eine Session bei gültigem Token", async () => {
    const futureDate = new Date(Date.now() + 10 * 60 * 1000);
    vi.mocked(db.getCourseAccessByMagicToken).mockResolvedValue({
      id: 1,
      email: "test@example.com",
      magicToken: "valid-token",
      tokenExpiresAt: futureDate,
      sessionToken: null,
      sessionExpiresAt: null,
      grantedAt: new Date(),
      isActive: true,
    });
    vi.mocked(db.updateCourseAccessSession).mockResolvedValue(undefined);

    const caller = createCaller();
    const result = await caller.verifyToken({ token: "valid-token" });

    expect(result.success).toBe(true);
    expect(result.sessionToken).toBeDefined();
    expect(result.email).toBe("test@example.com");
  });

  it("wirft NOT_FOUND bei unbekanntem Token", async () => {
    vi.mocked(db.getCourseAccessByMagicToken).mockResolvedValue(undefined);

    const caller = createCaller();
    await expect(
      caller.verifyToken({ token: "unknown-token" })
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
  });

  it("wirft UNAUTHORIZED bei abgelaufenem Token", async () => {
    const pastDate = new Date(Date.now() - 1000);
    vi.mocked(db.getCourseAccessByMagicToken).mockResolvedValue({
      id: 1,
      email: "test@example.com",
      magicToken: "expired-token",
      tokenExpiresAt: pastDate,
      sessionToken: null,
      sessionExpiresAt: null,
      grantedAt: new Date(),
      isActive: true,
    });

    const caller = createCaller();
    await expect(
      caller.verifyToken({ token: "expired-token" })
    ).rejects.toMatchObject({ code: "UNAUTHORIZED" });
  });

  it("wirft FORBIDDEN bei deaktiviertem Zugang", async () => {
    const futureDate = new Date(Date.now() + 10 * 60 * 1000);
    vi.mocked(db.getCourseAccessByMagicToken).mockResolvedValue({
      id: 1,
      email: "blocked@example.com",
      magicToken: "valid-token",
      tokenExpiresAt: futureDate,
      sessionToken: null,
      sessionExpiresAt: null,
      grantedAt: new Date(),
      isActive: false,
    });

    const caller = createCaller();
    await expect(
      caller.verifyToken({ token: "valid-token" })
    ).rejects.toMatchObject({ code: "FORBIDDEN" });
  });
});

describe("course.getAccess", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("gibt Zugangsdaten zurück bei gültiger Session", async () => {
    const futureDate = new Date(Date.now() + 24 * 60 * 60 * 1000);
    vi.mocked(db.getCourseAccessBySessionToken).mockResolvedValue({
      id: 1,
      email: "test@example.com",
      magicToken: null,
      tokenExpiresAt: null,
      sessionToken: "valid-session",
      sessionExpiresAt: futureDate,
      grantedAt: new Date(),
      isActive: true,
    });

    const caller = createCaller();
    const result = await caller.getAccess({ sessionToken: "valid-session" });

    expect(result.hasAccess).toBe(true);
    expect(result.email).toBe("test@example.com");
  });

  it("wirft UNAUTHORIZED bei unbekannter Session", async () => {
    vi.mocked(db.getCourseAccessBySessionToken).mockResolvedValue(undefined);

    const caller = createCaller();
    await expect(
      caller.getAccess({ sessionToken: "unknown-session" })
    ).rejects.toMatchObject({ code: "UNAUTHORIZED" });
  });

  it("wirft UNAUTHORIZED bei abgelaufener Session", async () => {
    const pastDate = new Date(Date.now() - 1000);
    vi.mocked(db.getCourseAccessBySessionToken).mockResolvedValue({
      id: 1,
      email: "test@example.com",
      magicToken: null,
      tokenExpiresAt: null,
      sessionToken: "expired-session",
      sessionExpiresAt: pastDate,
      grantedAt: new Date(),
      isActive: true,
    });

    const caller = createCaller();
    await expect(
      caller.getAccess({ sessionToken: "expired-session" })
    ).rejects.toMatchObject({ code: "UNAUTHORIZED" });
  });
});
