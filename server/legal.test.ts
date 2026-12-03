import { afterEach, describe, expect, it } from "vitest";
import type { Request } from "express";
import {
  buildReviewOptOutUrl,
  legalMailFooterHtml,
  legalMailFooterText,
  SITE_URL,
  verifyOptOutSignature,
} from "./legal";
import { isCronAuthorized } from "./reviewFollowUp";

function sigFrom(url: string) {
  return new URL(url).searchParams.get("s") ?? "";
}

describe("Abmeldelink Bewertungsanfrage", () => {
  it("baut einen Link auf die feste Domain mit Signatur", () => {
    const url = buildReviewOptOutUrl(42);
    expect(url.startsWith(`${SITE_URL}/api/review-optout?id=42&s=`)).toBe(true);
    expect(verifyOptOutSignature(42, sigFrom(url))).toBe(true);
  });

  it("lehnt fremde IDs und manipulierte Signaturen ab", () => {
    const sig = sigFrom(buildReviewOptOutUrl(42));
    expect(verifyOptOutSignature(43, sig)).toBe(false);
    expect(verifyOptOutSignature(42, sig.slice(0, -1) + (sig.endsWith("A") ? "B" : "A"))).toBe(false);
    expect(verifyOptOutSignature(42, "")).toBe(false);
  });

  it("Fußzeile enthält Impressum, Datenschutz und optional den Abmeldelink", () => {
    const url = buildReviewOptOutUrl(7);
    const html = legalMailFooterHtml(url);
    expect(html).toContain(`${SITE_URL}/impressum`);
    expect(html).toContain(`${SITE_URL}/datenschutz`);
    expect(html).toContain(url);
    expect(legalMailFooterHtml()).not.toContain("abmelden");
    expect(legalMailFooterText(url)).toContain(url);
  });
});

describe("Cron-Schutz", () => {
  const req = (headers: Record<string, string>) =>
    ({ get: (n: string) => headers[n.toLowerCase()] }) as unknown as Request;
  afterEach(() => {
    delete process.env.CRON_SECRET;
  });

  it("ohne CRON_SECRET offen (Route ist idempotent und gibt keine Daten zurück)", () => {
    expect(isCronAuthorized(req({}))).toBe(true);
  });

  it("mit CRON_SECRET nur mit passendem Header", () => {
    process.env.CRON_SECRET = "geheim-123";
    expect(isCronAuthorized(req({}))).toBe(false);
    expect(isCronAuthorized(req({ "x-cron-secret": "falsch" }))).toBe(false);
    expect(isCronAuthorized(req({ "x-cron-secret": "geheim-123" }))).toBe(true);
    expect(isCronAuthorized(req({ authorization: "Bearer geheim-123" }))).toBe(true);
  });
});
