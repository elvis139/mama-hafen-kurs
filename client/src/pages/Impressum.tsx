/**
 * /impressum – Anbieterkennzeichnung nach § 5 DDG und § 18 Abs. 2 MStV
 */

import { Box, H2, LegalPageLayout, P } from "@/components/LegalPageLayout";

// PRÜFEN: USt-IdNr. von Elvis eintragen (Format "DE123456789"). Solange leer, wird die Zeile nicht angezeigt.
const UST_ID = "";

export default function Impressum() {
  return (
    <LegalPageLayout eyebrow="Rechtliches" title="Impressum">
      <H2>Angaben gemäß § 5 DDG</H2>
      <Box>
        <strong>DARVISmedia</strong>
        <br />
        Inhaber: Elvis Besmann
        <br />
        Endingerstraße 19
        <br />
        77694 Kehl
        <br />
        Deutschland
      </Box>
      <P>
        DARVISmedia ist ein Einzelunternehmen und nicht im Handelsregister eingetragen.
      </P>

      <H2>Kontakt</H2>
      <P>
        E-Mail: <a href="mailto:info@darvismedia.de">info@darvismedia.de</a>
        <br />
        Telefon: <a href="tel:+491732844734">+49 173 2844734</a>
      </P>

      {UST_ID && (
        <>
          <H2>Umsatzsteuer</H2>
          <P>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: {UST_ID}</P>
        </>
      )}

      <H2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</H2>
      <P>
        Elvis Besmann
        <br />
        Endingerstraße 19
        <br />
        77694 Kehl
      </P>

      <H2>Kursinhalte</H2>
      <P>
        Die Kursinhalte und Texte des Online-Kurses „Mama-Hafen“ stammen von Darleen Besmann
        („Mamaleen“), Autorin des Kurses. Anbieter des Kurses und Vertragspartner beim Kauf ist
        DARVISmedia, Inhaber Elvis Besmann.
      </P>

      <H2>Verbraucherstreitbeilegung</H2>
      <P>
        Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle teilzunehmen.
      </P>

      <H2>Haftung für Inhalte</H2>
      <P>
        Wir erstellen die Inhalte dieser Website mit Sorgfalt. Als Diensteanbieter sind wir nach
        § 7 Abs. 1 DDG für eigene Inhalte nach den allgemeinen Gesetzen verantwortlich. Nach den
        §§ 8 bis 10 DDG sind wir jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde
        Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige
        Tätigkeit hinweisen. Pflichten zur Entfernung oder Sperrung von Informationen nach den
        allgemeinen Gesetzen bleiben unberührt. Eine Haftung ist erst ab dem Zeitpunkt möglich, zu
        dem wir von einer konkreten Rechtsverletzung erfahren. Dann entfernen wir die betreffenden
        Inhalte umgehend.
      </P>

      <H2>Haftung für Links</H2>
      <P>
        Unsere Website enthält Links zu Websites anderer Anbieter. Auf deren Inhalte haben wir
        keinen Einfluss, deshalb übernehmen wir dafür keine Gewähr. Für die Inhalte verlinkter Seiten
        ist immer der jeweilige Anbieter oder Betreiber verantwortlich. Zum Zeitpunkt der Verlinkung
        waren keine Rechtsverstöße erkennbar. Werden uns Rechtsverletzungen bekannt, entfernen wir
        die betreffenden Links umgehend.
      </P>

      <H2>Urheberrecht</H2>
      <P>
        Die Kursinhalte – Videos, Texte, Workbook, PDFs und Bilder – sind urheberrechtlich
        geschützt. Die Rechte liegen bei Darleen Besmann bzw. DARVISmedia. Vervielfältigung,
        Weitergabe, öffentliche Zugänglichmachung oder sonstige Verwertung außerhalb der Grenzen des
        Urheberrechts sind nur mit unserer schriftlichen Zustimmung erlaubt.
      </P>
    </LegalPageLayout>
  );
}
