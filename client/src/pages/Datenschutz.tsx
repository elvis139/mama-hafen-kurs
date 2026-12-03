/**
 * /datenschutz – Datenschutzerklärung für den Online-Kurs „Mama-Hafen“
 * Rechtsgrundlagen: DSGVO und TDDDG. Stand: Dezember 2026.
 *
 * Offene Punkte sind als PRÜFEN-Kommentare im JSX markiert (nicht sichtbar).
 */

import { openCookieSettings } from "@/components/LegalLinks";
import { Box, C, H2, H3, LegalPageLayout, P, Table, UL } from "@/components/LegalPageLayout";

const MAIL = "info@darvismedia.de";

const toc: { id: string; label: string }[] = [
  { id: "verantwortlicher", label: "Verantwortlicher" },
  { id: "hosting", label: "Hosting und Server-Logdateien" },
  { id: "cookies", label: "Cookies und Einwilligung" },
  { id: "analyse", label: "Statistik und Werbung (nur mit Einwilligung)" },
  { id: "schriften", label: "Schriftarten" },
  { id: "kauf", label: "Kauf und Bezahlung über Stripe" },
  { id: "kurszugang", label: "Kurszugang und Login" },
  { id: "videostatistik", label: "Video-Statistik im Kurs" },
  { id: "videos", label: "Videos (Bunny Stream)" },
  { id: "email", label: "E-Mail-Versand" },
  { id: "bewertungsanfrage", label: "Bewertungsanfrage nach dem Kauf" },
  { id: "bewertungen", label: "Bewertungen" },
  { id: "fragen", label: "Fragen an Darleen (Community)" },
  { id: "admin", label: "Admin-Bereich" },
  { id: "speicherdauer", label: "Speicherdauer im Überblick" },
  { id: "rechte", label: "Deine Rechte" },
  { id: "sonstiges", label: "Automatisierte Entscheidungen und Pflichtangaben" },
  { id: "stand", label: "Stand" },
];

function Mail() {
  return <a href={`mailto:${MAIL}`}>{MAIL}</a>;
}

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={openCookieSettings}
      style={{
        background: "var(--teal)",
        color: "white",
        border: "none",
        borderRadius: 50,
        padding: "0.55rem 1.3rem",
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 700,
        fontSize: "0.88rem",
        cursor: "pointer",
        margin: "0.2rem 0 1rem",
      }}
    >
      Cookie-Einstellungen öffnen
    </button>
  );
}

export default function Datenschutz() {
  return (
    <LegalPageLayout
      eyebrow="Rechtliches"
      title="Datenschutzerklärung"
      intro="Hier erfährst du, welche Daten wir verarbeiten, wenn du den Mama-Hafen besuchst, den Kurs kaufst und nutzt – und welche Rechte du hast."
    >
      {/* Inhaltsverzeichnis */}
      <Box>
        <strong>Inhalt</strong>
        <ol style={{ margin: "0.5rem 0 0", paddingLeft: "1.4rem", listStyle: "decimal", columns: "auto 16rem", columnGap: "2rem" }}>
          {toc.map((t) => (
            <li key={t.id} style={{ breakInside: "avoid" }}>
              <a href={`#${t.id}`}>{t.label}</a>
            </li>
          ))}
        </ol>
      </Box>

      {/* 1 ─────────────────────────────────────────────────────────── */}
      <H2 id="verantwortlicher">1. Verantwortlicher</H2>
      <P>Verantwortlich für die Datenverarbeitung auf dieser Website und im Kurs ist:</P>
      <Box>
        <strong>DARVISmedia</strong>
        <br />
        Inhaber: Elvis Besmann
        <br />
        Endingerstraße 19, 77694 Kehl, Deutschland
        <br />
        E-Mail: <Mail />
        <br />
        Telefon: <a href="tel:+491732844734">+49 173 2844734</a>
      </Box>
      <P>
        Die Kursinhalte stammen von Darleen Besmann („Mamaleen“). Anbieter des Kurses ist
        DARVISmedia.
      </P>
      <P>
        Einen Datenschutzbeauftragten haben wir nicht benannt, weil wir dazu nicht verpflichtet
        sind. Bei Fragen zum Datenschutz schreib uns einfach an <Mail />.
      </P>

      {/* 2 ─────────────────────────────────────────────────────────── */}
      <H2 id="hosting">2. Hosting und Server-Logdateien</H2>
      <P>
        Website, Datenbank und Kursdateien liegen bei <strong>Manus</strong>, einem Dienst der
        Butterfly Effect Pte. Ltd., 109 North Bridge Road, #06-W112, Singapur 179097.
      </P>
      <H3>Server-Logdateien</H3>
      <P>
        Bei jedem Seitenaufruf speichert der Server automatisch technische Daten: deine IP-Adresse,
        Datum und Uhrzeit, die aufgerufene Adresse (URL), die zuvor besuchte Seite (Referrer) und
        Angaben zu deinem Browser. Wir brauchen diese Daten, um die Website sicher und stabil
        bereitzustellen und Fehler zu finden. Rechtsgrundlage ist unser berechtigtes Interesse
        (Art. 6 Abs. 1 lit. f DSGVO). Wie lange die Logdateien gespeichert werden, legt der Hoster
        fest.
      </P>
      {/* PRÜFEN: Speicherdauer der Server-Logs bei Manus erfragen und hier konkret angeben. */}
      <H3>Datenbank und Dateien</H3>
      <P>
        In der Datenbank (MySQL) speichern wir die Daten, die in dieser Erklärung beschrieben sind,
        zum Beispiel deinen Kurszugang, Bewertungen und Fragen. Die Kursdateien (PDFs, Bilder) liegen
        im Dateispeicher von Manus. Das Startbild der Website wird über Amazon CloudFront
        ausgeliefert, ein Netzwerk zur schnellen Auslieferung von Dateien. Dabei wird deine
        IP-Adresse an den ausliefernden Server übertragen.
      </P>
      {/* PRÜFEN: Datenbank läuft vermutlich bei TiDB Cloud als Unterauftragnehmer von Manus – bewusst nicht namentlich genannt; bei Manus bestätigen lassen. */}
      <H3>Benachrichtigung über Käufe</H3>
      <P>
        Über jeden Kauf erhält Elvis Besmann eine interne Nachricht über den
        Benachrichtigungsdienst von Manus. Sie enthält deine E-Mail-Adresse, den Zeitpunkt des Kaufs
        und die Kampagnenquelle (siehe Abschnitt 6).
      </P>
      <H3>Verarbeitung außerhalb der EU</H3>
      <P>
        Die Daten werden auf Servern des Anbieters in den USA und in Singapur verarbeitet. Für
        Singapur gibt es keinen Angemessenheitsbeschluss der EU-Kommission, für die USA nur für
        Unternehmen, die nach dem EU-US Data Privacy Framework zertifiziert sind. Das
        Datenschutzniveau kann dort daher niedriger sein als in der EU. Wir nutzen für diese
        Übermittlungen die Absicherungen, die der Anbieter bereitstellt.
      </P>
      {/* PRÜFEN: AVV mit Manus (inkl. Standardvertragsklauseln) fehlt noch. Nach Abschluss den Absatz anpassen: „Mit dem Anbieter haben wir einen Auftragsverarbeitungsvertrag nach Art. 28 DSGVO mit Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO) geschlossen.“ */}

      {/* 3 ─────────────────────────────────────────────────────────── */}
      <H2 id="cookies">3. Cookies und Einwilligung</H2>
      <P>
        Beim ersten Besuch fragt dich ein Banner, ob du Statistik- und Werbedienste erlauben
        möchtest. Du kannst „Akzeptieren“ oder „Ablehnen“ wählen. <strong>Ohne deine Einwilligung
        werden keine Analyse- oder Marketingdienste geladen.</strong>
      </P>
      <P>
        Rechtsgrundlage für das Speichern und Auslesen von Informationen auf deinem Gerät zu
        Statistik- und Werbezwecken ist deine Einwilligung (§ 25 Abs. 1 TDDDG), für die anschließende
        Verarbeitung Art. 6 Abs. 1 lit. a DSGVO. Du kannst deine Einwilligung jederzeit mit Wirkung
        für die Zukunft widerrufen – über „Cookie-Einstellungen“ im Seitenfuß oder direkt hier:
      </P>
      <CookieSettingsButton />
      {/* PRÜFEN: Stimmt erst, wenn der Consent-Branch (CookieBanner, consent.ts, index.html) gemergt ist – in diesem Branch lädt index.html den GTM noch ohne Einwilligung. */}
      <H3>Technisch notwendige Speicherung</H3>
      <P>
        Einige Einträge sind nötig, damit die Seite und der Kurs funktionieren. Dafür brauchen wir
        keine Einwilligung (§ 25 Abs. 2 Nr. 2 TDDDG). Die Verarbeitung stützt sich auf die
        Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO) bzw. unser berechtigtes Interesse an einer
        funktionierenden, sicheren Website (Art. 6 Abs. 1 lit. f DSGVO).
      </P>
      <Table
        head={["Name", "Art", "Zweck", "Dauer"]}
        rows={[
          [<C>mama_hafen_cookie_consent</C>, "Browser-Speicher", "Speichert deine Auswahl im Cookie-Banner", "Bis du sie änderst oder den Browser-Speicher löschst"],
          [<C>mama_hafen_session</C>, "Browser-Speicher", "Hält dich im Kurs angemeldet", "Anmeldung 30 Tage gültig; Eintrag bleibt bis zum Abmelden oder Löschen"],
          [<C>mama_hafen_progress_&lt;E-Mail&gt;</C>, "Browser-Speicher", "Merkt sich deinen Kursfortschritt – nur auf deinem Gerät", "Bis du den Browser-Speicher löschst"],
          [<C>__stripe_mid</C>, "Cookie (Stripe)", "Betrugsprävention beim Bezahlen", "1 Jahr"],
          [<C>__stripe_sid</C>, "Cookie (Stripe)", "Betrugsprävention beim Bezahlen", "30 Minuten"],
        ]}
      />
      {/* PRÜFEN: Art der Speicherung von mama_hafen_cookie_consent (localStorage oder Cookie) mit consent.ts aus dem Consent-Branch abgleichen. */}
      <P>
        Die Stripe-Cookies werden erst gesetzt, wenn du auf „Jetzt Kurs kaufen“ klickst und das
        Bezahlfenster lädt.
      </P>

      {/* 4 ─────────────────────────────────────────────────────────── */}
      <H2 id="analyse">4. Statistik und Werbung (nur mit Einwilligung)</H2>
      <P>
        Nur wenn du im Banner auf „Akzeptieren“ klickst, laden wir den{" "}
        <strong>Google Tag Manager</strong> (ID GTM-T8H7V5D3). Er bindet die folgenden Dienste ein.
        Wir nutzen den Google Consent Mode; alle Einwilligungssignale stehen standardmäßig auf
        „abgelehnt“. Rechtsgrundlage ist jeweils deine Einwilligung (§ 25 Abs. 1 TDDDG, Art. 6 Abs. 1
        lit. a DSGVO).
      </P>

      <H3>Google Analytics 4</H3>
      <P>
        Mit Google Analytics (ID G-CF7P1QL6EZ) sehen wir, wie die Website genutzt wird, zum
        Beispiel welche Seiten aufgerufen werden und woher Besucherinnen kommen. So können wir die
        Seite verbessern.
      </P>
      <H3>Google Ads und Conversion-Tracking</H3>
      <P>
        Mit Google Ads (ID AW-417491334) messen wir, ob unsere Anzeigen zu Käufen führen. Nach einem
        Kauf meldet die Bestätigungsseite eine Conversion mit Kaufwert, Währung und Bestellnummer an
        Google. Der „Conversion Linker“ sorgt dafür, dass der Klick auf eine Anzeige dem späteren
        Kauf zugeordnet werden kann.
      </P>
      <P>
        Anbieter von Google Analytics und Google Ads ist die Google Ireland Limited, Gordon House,
        Barrow Street, Dublin 4, Irland. Mehr dazu:{" "}
        <Ext href="https://policies.google.com/privacy">Datenschutzerklärung von Google</Ext>.
      </P>

      <H3>Meta-Pixel (Facebook/Instagram)</H3>
      <P>
        Mit dem Meta-Pixel (ID 1464149581564441) messen wir den Erfolg unserer Anzeigen auf Facebook
        und Instagram. Übertragen werden Seitenaufrufe und auf der Kaufbestätigungsseite ein
        Kauf-Ereignis mit dem Wert 99 EUR. Den „erweiterten Abgleich“ nutzen wir nicht – deine
        E-Mail-Adresse wird also nicht an Meta übertragen.
      </P>
      <P>
        Anbieter ist die Meta Platforms Ireland Limited, Merrion Road, Dublin 4, D04 X2K5, Irland.
        Für die Erhebung der Daten auf unserer Website und ihre Übermittlung an Meta sind wir und
        Meta gemeinsam verantwortlich (Art. 26 DSGVO). Die Einzelheiten regelt der{" "}
        <Ext href="https://www.facebook.com/legal/controller_addendum">Zusatz für Verantwortliche von Meta</Ext>.
        Für die weitere Verarbeitung bei Meta ist Meta allein verantwortlich. Deine Rechte kannst du
        auch direkt gegenüber Meta geltend machen. Mehr dazu:{" "}
        <Ext href="https://www.facebook.com/privacy/policy/">Datenschutzrichtlinie von Meta</Ext>.
      </P>

      <H3>Umami-Statistik</H3>
      <P>
        Über die Hosting-Plattform Manus ist zusätzlich eine einfache Besucherstatistik von Umami
        eingebunden (Server <C>manus-analytics.com</C>). Sie arbeitet ohne Cookies und wird
        ebenfalls nur nach deiner Einwilligung geladen.
      </P>

      <H3>Cookies dieser Dienste</H3>
      <Table
        head={["Name", "Dienst", "Zweck", "Dauer"]}
        rows={[
          [<C>_ga</C>, "Google Analytics", "Unterscheidet Besucherinnen", "Bis zu 2 Jahre (viele Browser begrenzen auf 400 Tage)"],
          [<C>_ga_CF7P1QL6EZ</C>, "Google Analytics", "Speichert den Sitzungsstatus", "Bis zu 2 Jahre (viele Browser begrenzen auf 400 Tage)"],
          [<C>_gcl_au</C>, "Google Ads", "Ordnet Anzeigenklicks Käufen zu", "90 Tage"],
          [<C>_gcl_ls</C>, "Google Ads", "Ordnet Anzeigenklicks Käufen zu (Browser-Speicher)", "Bis du den Browser-Speicher löschst"],
          [<C>_fbp</C>, "Meta-Pixel", "Erkennt den Browser für die Anzeigenmessung", "90 Tage"],
        ]}
      />
      {/* PRÜFEN: Dauer von _gcl_ls im Browser nachmessen. */}

      <H3>Übermittlung in die USA</H3>
      <P>
        Bei Google und Meta können Daten auch in die USA übermittelt werden. Die Google LLC und die
        Meta Platforms, Inc. sind nach dem EU-US Data Privacy Framework zertifiziert. Für diese
        Übermittlungen gilt der Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO).
      </P>

      <H3>Reichweitenmessung ohne Cookies (Plausible)</H3>
      <P>
        Für eine einfache, cookielose Reichweitenmessung kann zusätzlich Plausible Analytics zum
        Einsatz kommen. Anbieter ist die Plausible Insights OÜ, Västriku tn 2, 50403 Tartu, Estland;
        die Server stehen in Deutschland. Plausible setzt keine Cookies. Rechtsgrundlage ist unser berechtigtes Interesse an einer datensparsamen
        Reichweitenmessung (Art. 6 Abs. 1 lit. f DSGVO).
      </P>
      {/* PRÜFEN: Herkunft von Plausible klären (Einstellung der Hosting-Plattform Manus?). Wird es nicht eingesetzt, diesen Absatz entfernen; wird es eingesetzt, „kann … zum Einsatz kommen“ durch „nutzen wir“ ersetzen. */}

      {/* 5 ─────────────────────────────────────────────────────────── */}
      <H2 id="schriften">5. Schriftarten</H2>
      <P>
        Die Schriftarten dieser Website sind lokal eingebunden. Beim Laden der Seite wird keine
        Verbindung zu Google Fonts aufgebaut.
      </P>
      {/* PRÜFEN: Stimmt erst nach Merge des Consent-Branches – index.html lädt in diesem Branch noch fonts.googleapis.com. */}

      {/* 6 ─────────────────────────────────────────────────────────── */}
      <H2 id="kauf">6. Kauf und Bezahlung über Stripe</H2>
      <P>
        Den Kurs kaufst du über den Zahlungsdienst <strong>Stripe</strong>. Anbieter ist die Stripe
        Payments Europe, Limited, 1 Grand Canal Street Lower, Grand Canal Dock, Dublin, D02 H210,
        Irland. Wir nutzen dafür ein eigenes Stripe-Konto von DARVISmedia.
      </P>
      {/* PRÜFEN: Adresse von Stripe im Stripe Privacy Center bestätigen. */}
      <P>Dabei werden verarbeitet:</P>
      <UL>
        <li>deine E-Mail-Adresse,</li>
        <li>Zahlungs- und Rechnungsdaten – deine Kartendaten gibst du nur bei Stripe ein, wir sehen sie nicht,</li>
        <li>der Betrag,</li>
        <li>die Kampagnenquelle, also über welche Anzeige oder welchen Link du gekommen bist (UTM-Parameter).</li>
      </UL>
      <P>
        Zweck ist die Abwicklung des Kaufs (Art. 6 Abs. 1 lit. b DSGVO). Die Kampagnenquelle
        speichern wir, weil wir wissen möchten, welche Werbung funktioniert (berechtigtes Interesse,
        Art. 6 Abs. 1 lit. f DSGVO). Rechnungs- und Buchungsdaten müssen wir 10 Jahre aufbewahren
        (Art. 6 Abs. 1 lit. c DSGVO in Verbindung mit § 147 AO und § 257 HGB).
      </P>
      <P>
        Für einen Teil der Verarbeitung, insbesondere die Betrugsprävention, ist Stripe selbst
        verantwortlich. Stripe kann Daten in die USA übermitteln; die Stripe, Inc. ist nach dem
        EU-US Data Privacy Framework zertifiziert (Art. 45 DSGVO). Mehr dazu:{" "}
        <Ext href="https://stripe.com/de/privacy">Datenschutzerklärung von Stripe</Ext>.
      </P>

      {/* 7 ─────────────────────────────────────────────────────────── */}
      <H2 id="kurszugang">7. Kurszugang und Login</H2>
      <P>
        Nach dem Kauf schalten wir deinen Kurszugang frei. Zum Einloggen schicken wir dir einen
        Login-Link per E-Mail. Er ist 15 Minuten gültig und nur einmal nutzbar. Danach bleibst du
        30 Tage angemeldet.
      </P>
      <P>
        Wir speichern dafür deine E-Mail-Adresse, das Datum der Freischaltung und deinen letzten
        Login. Rechtsgrundlage ist die Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO).
      </P>
      <P>
        Der Kurszugang ist dauerhaft. Deshalb speichern wir diese Daten, solange dein Zugang
        besteht. Auf Wunsch löschen wir sie – dann endet allerdings auch dein Zugang zum Kurs.
      </P>
      <P>
        Hast du früher schon einmal etwas in unserem Shop bei DARVISmedia gekauft, haben wir deine
        E-Mail-Adresse aus diesem Kauf übernommen und nutzen sie genauso für deinen Kurszugang (Quelle
        im Sinne von Art. 14 DSGVO: dein früherer Kauf bei DARVISmedia).
      </P>

      {/* 8 ─────────────────────────────────────────────────────────── */}
      <H2 id="videostatistik">8. Video-Statistik im Kurs</H2>
      <P>
        Wenn du ein Kursvideo öffnest, speichern wir deine E-Mail-Adresse, welches Video du
        geöffnet hast, ob es der erste Start oder eine Wiederholung war, und den Zeitpunkt. So sehen
        wir, welche Lektionen gut ankommen, und können den Kurs verbessern. Rechtsgrundlage ist unser
        berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO); du kannst jederzeit widersprechen
        (siehe Abschnitt 16). Wir löschen diese Daten nach 12 Monaten.
      </P>
      {/* PRÜFEN: Automatische Löschung der Video-Statistik nach 12 Monaten technisch umsetzen bzw. bestätigen. */}

      {/* 9 ─────────────────────────────────────────────────────────── */}
      <H2 id="videos">9. Videos (Bunny Stream)</H2>
      <P>
        Unsere Videos – im Kurs und die Vorschauvideos auf der Startseite – liegen bei Bunny Stream.
        Anbieter ist die BunnyWay d.o.o., Dunajska cesta 165, 1000 Ljubljana, Slowenien. Mit Bunny
        haben wir einen Auftragsverarbeitungsvertrag geschlossen (Art. 28 DSGVO).
      </P>
      <P>
        Beim Abspielen wird deine IP-Adresse an Bunny übertragen. Der Player setzt laut Anbieter
        keine Cookies. Die Vorschauvideos auf der Startseite laden den Player direkt beim
        Seitenaufruf. Rechtsgrundlage ist unser berechtigtes Interesse an einer schnellen,
        zuverlässigen Videoauslieferung (Art. 6 Abs. 1 lit. f DSGVO), im Kurs die Vertragserfüllung
        (Art. 6 Abs. 1 lit. b DSGVO).
      </P>

      {/* 10 ────────────────────────────────────────────────────────── */}
      <H2 id="email">10. E-Mail-Versand</H2>
      <P>
        Unsere E-Mails versenden wir über Google Workspace (Google Ireland Limited, Gordon House,
        Barrow Street, Dublin 4, Irland) vom Konto <Mail />. Google verarbeitet die Daten in unserem
        Auftrag (Art. 28 DSGVO, Datenverarbeitungszusatz für Google Workspace). Eine Übermittlung
        in die USA ist möglich; die Google LLC ist nach dem EU-US Data Privacy Framework
        zertifiziert (Art. 45 DSGVO).
      </P>
      <P>Wir schicken dir:</P>
      <UL>
        <li>eine Willkommensmail nach dem Kauf und Login-Links (Vertragserfüllung, Art. 6 Abs. 1 lit. b DSGVO),</li>
        <li>einmalig eine Bewertungsanfrage (siehe Abschnitt 11).</li>
      </UL>

      {/* 11 ────────────────────────────────────────────────────────── */}
      <H2 id="bewertungsanfrage">11. Bewertungsanfrage nach dem Kauf</H2>
      <P>
        Etwa 14 Tage nach deinem Kauf schicken wir dir einmal eine E-Mail und fragen nach deiner
        Erfahrung mit dem Kurs. Darauf weisen wir schon beim Kauf hin. Rechtsgrundlage ist § 7
        Abs. 3 UWG in Verbindung mit unserem berechtigten Interesse (Art. 6 Abs. 1 lit. f DSGVO).
      </P>
      <P>
        Du kannst jederzeit widersprechen – über den Abmeldelink in jeder Mail oder per Mail an{" "}
        <Mail />. Dafür entstehen dir keine anderen als die Übermittlungskosten nach den
        Basistarifen.
      </P>
      <P>
        Die dafür gespeicherten Daten (E-Mail-Adresse, Kaufdatum) löschen wir, sobald die Mail
        verschickt ist oder du widersprichst.
      </P>

      {/* 12 ────────────────────────────────────────────────────────── */}
      <H2 id="bewertungen">12. Bewertungen</H2>
      <P>
        Über unser Bewertungsformular kannst du deine Erfahrung teilen. Abgefragt werden:
        Sternebewertung, Alter deines Kindes, die Situation vor dem Kurs und danach, das
        hilfreichste Modul, ob du den Kurs empfiehlst, was dir gefehlt hat, dein Name (Vorname und
        Anfangsbuchstabe des Nachnamens) und deine E-Mail-Adresse.
      </P>
      <P>
        Veröffentlicht wird deine Bewertung nur mit deiner Einwilligung (Art. 6 Abs. 1 lit. a DSGVO)
        und erst, nachdem wir sie geprüft und freigegeben haben. <strong>Deine E-Mail-Adresse und
        deine Antwort auf „Was hat dir gefehlt?“ werden nie veröffentlicht.</strong> Die E-Mail-Adresse
        nutzen wir nur für Rückfragen zu deiner Bewertung.
      </P>
      <P>
        Wir speichern die Bewertung, bis du deine Einwilligung widerrufst. Ein formloser Widerruf
        per Mail an <Mail /> genügt; dann nehmen wir die Bewertung von der Website und löschen sie.
      </P>

      {/* 13 ────────────────────────────────────────────────────────── */}
      <H2 id="fragen">13. Fragen an Darleen (Community)</H2>
      <P>
        Im Kursbereich kannst du eine Frage an Darleen stellen. Wir speichern deinen Text zusammen
        mit deiner E-Mail-Adresse in der Datenbank und leiten ihn per Mail an <Mail /> weiter.
        Gelesen werden die Fragen von Elvis Besmann und von Darleen Besmann, der Kursautorin, die für
        DARVISmedia tätig ist.
      </P>
      {/* PRÜFEN: Vertraulichkeits-/AV-Vereinbarung mit Darleen bis 31.12. (freiberuflich) abschließen, ab 1.1. angestellt. Erst danach ggf. ergänzen, dass sie zur Vertraulichkeit verpflichtet ist. */}
      <P>
        Darleen beantwortet ausgewählte Fragen im Community-Video – ohne deinen Namen und ohne deine
        E-Mail-Adresse. Rechtsgrundlage ist die Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO), denn
        die Community-Videos sind Teil des Kurses.
      </P>
      <P>
        <strong>Bitte schreib keine Namen von Kindern und keine Gesundheitsangaben in deine Frage.</strong>{" "}
        Wenn du trotzdem Angaben zur Gesundheit machst, verarbeiten wir sie nur, um deine Frage zu
        beantworten, und nur auf Grundlage deiner ausdrücklichen Einwilligung (Art. 9 Abs. 2 lit. a
        DSGVO), die du durch das Absenden erteilst. Du kannst sie jederzeit per Mail an <Mail />{" "}
        widerrufen.
      </P>
      <P>Wir löschen die Fragen 12 Monate nach Eingang.</P>
      {/* PRÜFEN: Automatische Löschung der Fragen nach 12 Monaten technisch umsetzen bzw. bestätigen. Ebenso: Mails im Postfach info@darvismedia.de nach 12 Monaten löschen. */}

      {/* 14 ────────────────────────────────────────────────────────── */}
      <H2 id="admin">14. Admin-Bereich</H2>
      <P>
        Der Admin-Bereich ist nur für DARVISmedia zugänglich. Der Login über Manus (Cookie{" "}
        <C>app_session_id</C>) ist nur für den Betreiber gedacht, nicht für Kundinnen.
      </P>

      {/* 15 ────────────────────────────────────────────────────────── */}
      <H2 id="speicherdauer">15. Speicherdauer im Überblick</H2>
      <Table
        head={["Daten", "Speicherdauer"]}
        rows={[
          ["Kurszugang (E-Mail, Freischaltung, letzter Login)", "Dauerhaft, bis du die Löschung verlangst"],
          ["Video-Statistik", "12 Monate"],
          ["Daten für die Bewertungsanfrage", "Bis die Mail verschickt ist oder du widersprichst"],
          ["Fragen an Darleen", "12 Monate nach Eingang"],
          ["Bewertungen", "Bis zu deinem Widerruf"],
          ["Rechnungs- und Buchungsdaten", "10 Jahre (gesetzliche Aufbewahrungspflicht)"],
          ["Server-Logdateien", "Nach den Vorgaben des Hosters"],
        ]}
      />

      {/* 16 ────────────────────────────────────────────────────────── */}
      <H2 id="rechte">16. Deine Rechte</H2>
      <P>Du hast das Recht auf:</P>
      <UL>
        <li>Auskunft über deine gespeicherten Daten (Art. 15 DSGVO),</li>
        <li>Berichtigung falscher Daten (Art. 16 DSGVO),</li>
        <li>Löschung (Art. 17 DSGVO),</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO),</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO),</li>
        <li>Widerruf einer Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO).</li>
      </UL>
      <Box accent>
        <strong>Dein Widerspruchsrecht (Art. 21 DSGVO)</strong>
        <br />
        Verarbeiten wir Daten auf Grundlage unseres berechtigten Interesses (Art. 6 Abs. 1 lit. f
        DSGVO), kannst du aus Gründen, die sich aus deiner besonderen Situation ergeben, jederzeit
        widersprechen. Gegen die Verarbeitung für Direktwerbung – dazu zählt die Bewertungsanfrage –
        kannst du jederzeit ohne Angabe von Gründen widersprechen. Eine Mail an <Mail /> genügt.
      </Box>
      <P>
        Für alle Anliegen reicht eine formlose Nachricht an <Mail />.
      </P>
      <P>
        Du kannst dich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel bei
        der für uns zuständigen Behörde:
      </P>
      <Box>
        Der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Baden-Württemberg
        <br />
        Lautenschlagerstraße 20, 70173 Stuttgart
      </Box>

      {/* 17 ────────────────────────────────────────────────────────── */}
      <H2 id="sonstiges">17. Automatisierte Entscheidungen und Pflichtangaben</H2>
      <P>
        Wir treffen keine automatisierten Entscheidungen im Sinne von Art. 22 DSGVO.
      </P>
      <P>
        Du bist nicht verpflichtet, uns Daten zu geben. Für den Kauf und den Kurszugang brauchen wir
        aber deine E-Mail-Adresse – ohne sie können wir dir den Kurs nicht bereitstellen.
      </P>

      {/* 18 ────────────────────────────────────────────────────────── */}
      <H2 id="stand">18. Stand</H2>
      <P>Dezember 2026</P>
    </LegalPageLayout>
  );
}
