import { useEffect } from "react";
import { motion } from "framer-motion";
import { MainLayout } from "@/components/layout/MainLayout";
import { SEO } from "@/components/SEO";

export default function DatenschutzPage() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <MainLayout>
      <SEO
        title="Datenschutz"
        description="Datenschutzerklärung des Hochstapler Burger — Informationen zur Verarbeitung Ihrer personenbezogenen Daten gemäß DSGVO."
      />

      <section className="bg-primary py-20 pt-28 text-center">
        <div className="container mx-auto px-4 md:px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-serif text-5xl md:text-6xl text-primary-foreground"
          >
            Datenschutzerklärung
          </motion.h1>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl prose prose-stone">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >

            <p><strong>Stand: 18. Dezember 2026</strong></p>

            <h2>1. Verantwortlicher und Kontakt</h2>
            <p>
              Hochstapler GmbH &amp; Co. KG<br />
              Egbert-Snoek-Straße 1, 48155 Münster<br />
              Vertreten durch die Hochstapler Verwaltungs-GmbH, diese vertreten durch die
              Geschäftsführer Franz-Ludwig Feldhaus und Tim Snoek.<br />
              Restaurant: Hafenweg 8, 48155 Münster<br />
              Telefon: <a href="tel:+4925128746555">0251 287 46 555</a><br />
              E-Mail: <a href="mailto:reservierung@hochstapler-burger.de">reservierung@hochstapler-burger.de</a>
            </p>
            <p>
              An diese Kontaktdaten können Sie sich auch bei Datenschutzfragen sowie zur
              Ausübung Ihrer Rechte wenden. Diese Hinweise betreffen unsere Website,
              die Kontakt- und Gruppenanfrageformulare sowie die verlinkten bzw. auf Wunsch
              geladenen Dienste.
            </p>

            <h2>2. Website, Hosting und technische Daten</h2>
            <p>
              Wir betreiben die Website und ihre Datenbank bei Render Services, Inc., USA.
              Für unseren Webserver und die Datenbank ist die Region Frankfurt gewählt.
              Beim Abruf der Website werden technisch erforderliche Verbindungsdaten,
              insbesondere Ihre IP-Adresse, die angeforderte Adresse und der Zeitpunkt
              des Zugriffs, verarbeitet. Technische Protokolle enthalten außerdem Angaben
              über erfolgreiche und fehlgeschlagene Anfragen.
            </p>
            <p>
              Zweck ist die Auslieferung der Website sowie die Gewährleistung von Stabilität,
              Sicherheit und Fehlerbehebung. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO;
              unser berechtigtes Interesse liegt im sicheren und zuverlässigen Betrieb.
              Die Anwendungsprotokolle im derzeit verwendeten Render-Workspace sind für
              sieben Tage verfügbar. Bei einem Sicherheitsvorfall können relevante Daten
              zur Aufklärung und Rechtsverfolgung länger benötigt werden.
              Nachrichteninhalte aus den Formularen werden nicht in unseren Anwendungsprotokollen gespeichert.
            </p>
            <p>
              Render ist ein US-Anbieter. Auch bei einer Serverregion in Deutschland können
              Zugriffe und Verarbeitungen durch Render oder dessen Unterauftragnehmer außerhalb
              des Europäischen Wirtschaftsraums stattfinden. Das von Render bereitgestellte
              Data Processing Addendum sieht für Drittlandübermittlungen das Data Privacy
              Framework, soweit anwendbar, bzw. EU-Standardvertragsklauseln vor. Informationen
              zu diesen Garantien und den Verarbeitungsbedingungen finden Sie im{" "}
              <a href="https://render.com/dpa" target="_blank" rel="noopener noreferrer">Data Processing Addendum</a>{" "}
              und in den <a href="https://render.com/privacy" target="_blank" rel="noopener noreferrer">Datenschutzhinweisen von Render</a>.
            </p>
            <p>
              Zum Schutz vor missbräuchlichen Formular- und Anmeldeanfragen wird die IP-Adresse
              vorübergehend mit einem Anfragezähler verarbeitet. Das jeweilige Zeitfenster
              beträgt 15 Minuten; abgelaufene Einträge werden bei folgenden Anfragen aus dem
              Arbeitsspeicher entfernt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO
              (Schutz vor Spam und unberechtigten Zugriffen).
            </p>

            <h2 id="kontakt" className="scroll-mt-28">3. Kontakt, E-Mail und Gruppenanfragen</h2>
            <p>
              Im Kontaktformular verarbeiten wir Ihren Namen, Ihre E-Mail-Adresse, den Betreff
              und Ihre Nachricht. Bei einer Gruppenanfrage kommen Telefonnummer, Personenzahl,
              gewünschtes Datum und Uhrzeit sowie freiwillige Angaben zu Anlass und Anmerkungen
              hinzu. Diese Daten werden per E-Mail an unser Restaurant übermittelt und zur
              Bearbeitung Ihrer Anfrage und gegebenenfalls für Rückfragen genutzt.
              Eine zusätzliche Speicherung der Formularnachrichten in der Website-Datenbank erfolgt nicht.
            </p>
            <p>
              Für den E-Mail-Versand und die Postfächer verwenden wir Host Europe GmbH,
              c/o Spaces, Gertrudenstraße 30–36, 50667 Köln. Host Europe verarbeitet dabei
              Nachrichten und die für den Transport benötigten Absender-, Empfänger- und
              Verbindungsdaten. Weitere Informationen: <a href="https://www.hosteurope.de/AGB/Datenschutzerklaerung/" target="_blank" rel="noopener noreferrer">Datenschutzhinweise von Host Europe</a>.
            </p>
            <p>
              Bei vertragsbezogenen Anfragen und Reservierungen ist Art. 6 Abs. 1 lit. b DSGVO
              die Rechtsgrundlage. Allgemeine Anfragen bearbeiten wir auf Grundlage von
              Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse liegt in der Beantwortung
              der an uns gerichteten Anliegen. Die im Formular als erforderlich gekennzeichneten
              Angaben benötigen wir zur Bearbeitung. Ohne diese Angaben können Sie das Formular
              nicht absenden; alternativ können Sie uns telefonisch kontaktieren.
            </p>
            <p>
              Wir speichern die Korrespondenz so lange, wie dies für die Bearbeitung und
              anschließende Klärung erforderlich ist. Anschließend wird sie gelöscht, sofern
              keine gesetzlichen Aufbewahrungspflichten bestehen oder eine weitere Aufbewahrung
              zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen erforderlich ist.
              In diesen Fällen wird die Verwendung auf den jeweiligen Aufbewahrungszweck beschränkt.
            </p>

            <h2 id="resmio" className="scroll-mt-28">4. Online-Reservierung mit resmio</h2>
            <p>
              Für die Online-Tischreservierung nutzen wir resmio GmbH, Katzwanger Straße 150,
              90461 Nürnberg. Das Reservierungsmodul wird erst geladen, wenn Sie ausdrücklich
              „Zustimmen und Reservierung laden“ wählen. Vor dieser Aktivierung wird keine
              Verbindung zu resmio durch das Modul hergestellt.
            </p>
            <p>
              Bei der Aktivierung werden technische Daten wie IP-Adresse und Browserdaten an
              resmio übertragen. Das Modul kann Cookies und ähnliche Speichertechniken verwenden.
              Das Laden des optionalen Moduls erfolgt auf Grundlage Ihrer Einwilligung nach
              Art. 6 Abs. 1 lit. a DSGVO und, soweit auf Ihrem Endgerät Informationen gespeichert
              oder ausgelesen werden, § 25 Abs. 1 TDDDG.
            </p>
            <p>
              Ihre Entscheidung wird nicht dauerhaft im Browser gespeichert. Sie können das
              Modul über „Reservierungsmodul schließen und Einwilligung widerrufen“ jederzeit
              für die Zukunft deaktivieren; dabei wird die Seite neu geladen. Die bis zum
              Widerruf erfolgte Verarbeitung bleibt rechtmäßig. Bereits beim Anbieter vorhandene
              Daten oder Cookies werden dadurch nicht automatisch gelöscht. Sie können stattdessen
              jederzeit telefonisch oder per E-Mail reservieren.
            </p>
            <p>
              Für die anschließende Buchung werden die von Ihnen eingegebenen Reservierungs- und
              Kontaktdaten verarbeitet, insbesondere Name, E-Mail-Adresse, Telefonnummer,
              Termin und Personenzahl. Die Bearbeitung der Reservierung beruht auf
              Art. 6 Abs. 1 lit. b DSGVO. Die Daten werden so lange benötigt, wie dies zur
              Abwicklung der Reservierung und etwaiger Rückfragen erforderlich ist; gesetzliche
              Aufbewahrungspflichten und die Sicherung von Rechtsansprüchen bleiben unberührt.
              Weitere Informationen zu Empfängern und Verarbeitungen durch resmio stehen in den{" "}
              <a href="https://www.resmio.com/datenschutz/" target="_blank" rel="noopener noreferrer">Datenschutzhinweisen von resmio</a>.
            </p>

            <h2>5. Gutscheine über Yovite</h2>
            <p>
              Unsere Gutscheinseite verlinkt auf den Gutscheinshop von Yovite.com Gutscheinsysteme,
              Graf e.K., Forsmannstraße 8-b, 22303 Hamburg. Das Gutscheinmotiv wird von unserem
              eigenen Webserver geladen. Ein Besuch unserer Gutscheinseite allein übermittelt
              deshalb keine Daten an Yovite.
            </p>
            <p>
              Erst beim Öffnen des Shops verlassen Sie unsere Website. Yovite verarbeitet dort
              die für Bestellung, Zahlung und Zustellung benötigten Daten. Zahlungs- oder
              Bestelldaten werden nicht über ein Formular unserer Website erfasst. Maßgeblich
              für die Verarbeitung im Shop sind die <a href="https://yovite.com/de/yovite/Datenschutz.html" target="_blank" rel="noopener noreferrer">Datenschutzhinweise von Yovite</a>.
              Soweit wir Daten für die Einlösung Ihres Gutscheins benötigen, verarbeiten wir
              diese zur Vertragserfüllung nach Art. 6 Abs. 1 lit. b DSGVO und zur Erfüllung
              gesetzlicher Pflichten nach Art. 6 Abs. 1 lit. c DSGVO.
            </p>

            <h2>6. Schriften, soziale Medien und Kartenlinks</h2>
            <p>
              Die verwendeten Schriftarten werden lokal über unseren Webserver ausgeliefert.
              Zum Laden dieser Schriften wird keine Verbindung zu Google hergestellt.
              Auf der Website selbst setzen wir keine Analyse- oder Werbe-Trackingdienste ein.
              Für das auf Wunsch aktivierte Reservierungsmodul gelten die Hinweise unter Ziffer 4.
            </p>
            <p>
              Instagram und Google Maps sind als einfache externe Links eingebunden. Wir laden
              keine Instagram-Beiträge und keine Google-Karte automatisch in unsere Seiten.
              Erst wenn Sie einen solchen Link öffnen, wird eine Verbindung zum jeweiligen
              Anbieter hergestellt; dessen Datenschutzhinweise gelten für den Besuch dort.
              Es werden keine Social-Media-Plugins automatisch geladen.
            </p>

            <h2>7. Browser-Speicher im Adminbereich</h2>
            <p>
              Nach erfolgreicher Anmeldung wird ein Zugangstoken im lokalen Speicher Ihres
              Browsers gespeichert, damit berechtigte Mitarbeitende die Speisekarte verwalten
              können. Der Token ist sieben Tage gültig und wird beim Abmelden entfernt.
              Er kann auch durch Löschen der Website-Daten im Browser entfernt werden.
              Ohne diesen Token ist die angemeldete Nutzung des Adminbereichs nicht möglich.
              Rechtsgrundlagen sind § 25 Abs. 2 Nr. 2 TDDDG für den ausdrücklich gewünschten
              Zugriff und Art. 6 Abs. 1 lit. f DSGVO für die sichere Zugangsverwaltung.
            </p>

            <h2>8. Ihre Rechte</h2>
            <p>
              Unter den jeweiligen gesetzlichen Voraussetzungen haben Sie das Recht auf Auskunft
              (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der
              Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20).
              Sie können eine erteilte Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen,
              ohne dass die Rechtmäßigkeit der vorherigen Verarbeitung berührt wird.
            </p>
            <p>
              <strong>Widerspruchsrecht:</strong> Soweit eine Verarbeitung auf Art. 6 Abs. 1 lit. f
              DSGVO beruht, können Sie aus Gründen, die sich aus Ihrer besonderen Situation ergeben,
              jederzeit widersprechen (Art. 21 DSGVO). Wir verarbeiten die betreffenden Daten dann
              nicht weiter, es sei denn, es liegen zwingende schutzwürdige Gründe vor, die Ihre
              Interessen, Rechte und Freiheiten überwiegen, oder die Verarbeitung dient der
              Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen.
            </p>
            <p>
              Für diese Anliegen genügt eine Nachricht an die unter Ziffer 1 genannten Kontaktdaten.
              Eine automatisierte Entscheidungsfindung einschließlich Profiling im Sinne von
              Art. 22 DSGVO setzen wir auf unserer Website nicht ein.
            </p>
            <p>
              Sie haben außerdem das Recht, sich bei einer Datenschutzaufsichtsbehörde zu beschweren,
              insbesondere am Ort Ihres gewöhnlichen Aufenthalts, Ihres Arbeitsplatzes oder des
              mutmaßlichen Verstoßes. Für uns ist die Landesbeauftragte für Datenschutz und
              Informationsfreiheit Nordrhein-Westfalen zuständig. Aktuelle Kontakt- und
              Beschwerdemöglichkeiten: <a href="https://www.ldi.nrw.de/kontakt" target="_blank" rel="noopener noreferrer">LDI NRW</a>.
            </p>

            <h2>9. Sicherheit und Änderungen</h2>
            <p>
              Die Verbindung zu unserer Website ist TLS-verschlüsselt. Diese Erklärung wird
              angepasst, wenn sich unsere Dienste, die Verarbeitung oder die rechtlichen Vorgaben ändern.
            </p>

          </motion.div>
        </div>
      </section>
    </MainLayout>
  );
}
