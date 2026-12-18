# Websiteprüfung vom 18. Dezember 2026

Geprüft wurde der Stand der Restaurantwebsite auf dem Render-Zweig `render-wiederherstellung`, ausgehend von `f5366a0817476ff07ea992a6116e7ae1c4d55998`. Dies ist eine technische und redaktionelle Prüfung mit öffentlich recherchierten Rechtsgrundlagen, keine anwaltliche Freigabe und keine Garantie gegen Abmahnungen.

## Korrigiert

- Impressum auf § 5 DDG umgestellt. Veralteten TMG-Haftungsbaustein und Hinweis auf die eingestellte EU-OS-Plattform entfernt. Die gesonderte VSBG-Erklärung bleibt erhalten.
- Registerangaben den beiden Gesellschaften zugeordnet: KG HRA 10042, Verwaltungs-GmbH HRB 15472, jeweils Amtsgericht Münster. Die KG-Nummer wurde in mehreren öffentlichen Registerverzeichnissen gefunden; ein aktueller amtlicher Registerauszug wurde nicht abgerufen. Bestehende Anschrift und Geschäftsführer wurden beibehalten, öffentlich abgeglichen und müssen vom Betreiber bestätigt werden.
- Gaststättenaufsicht Stadt Münster ergänzt. Für rechtliche Kontaktanfragen die vom Betreiber als tatsächlich genutzte Adresse bestätigte `reservierung@hochstapler-burger.de` verwendet.
- Beispiel-USt-ID entfernt. **Die echte USt-ID fehlt weiterhin und muss nachgetragen werden, wenn eine solche Nummer vorhanden ist. Das Impressum ist damit noch nicht abschließend vervollständigt.** Eine persönliche Steuernummer gehört hier nicht hinein.
- Datenschutz an die tatsächlichen Dienste angepasst: Render/Frankfurt und mögliche Drittlandverarbeitung, Host-Europe-E-Mail, Kontakt- und Gruppenanfragen, resmio, Yovite sowie Admin-Zugangstoken.
- Google-Schriftabrufe durch lokale Schriftdateien samt SIL-OFL-Lizenzen ersetzt; externes Flaggenbild durch Text ersetzt.
- Bei der vertieften Prüfung enthielt das echte resmio-Widget Google Analytics. Die zunächst vorbereitete Zustimmungslösung wurde deshalb durch einen normalen externen Buchungslink ersetzt. Im endgültigen Stand existieren weder resmio-iframe noch Drittanbieter-Script auf unserer Reservierungsseite. Telefon/E-Mail bleiben als Alternativen verfügbar. Auf der externen Buchungsseite gelten die Hinweise von resmio; deren Analytics-Nutzung wird vor dem Link und im Datenschutz genannt.
- Datenschutzhinweise unmittelbar bei beiden Formularen ergänzt. Keine Pflicht-Einwilligung für die Bearbeitung einer vertragsbezogenen Anfrage hinzugefügt.
- Instagram-Ziel durch zwei Branchenverzeichnisse zugeordnet. Facebook-Platzhalter entfernt; ein älterer Facebook-Auftritt ist öffentlich dokumentiert, sein aktueller Zustand konnte nicht verifiziert werden.
- Mobile Schnellaktionen mit Links zur Speisekarte, Reservierung und Telefon eingebaut. Platz für Leiste und Gerätesicherheitsabstand vorgesehen.

## Noch vom Betreiber bzw. rechtlich zu prüfen

1. Echte USt-ID; aktuelle Firmensitze, Vertretungsberechtigte und beide Registereinträge anhand eigener Unterlagen bestätigen. Gaststättenerlaubnis/Aufsichtsbehörde abgleichen.
2. Auftragsverarbeitung und Drittlandgarantien dokumentieren: Render-DPA, Host-Europe-AVV und insbesondere der vom Anbieter geforderte unterschriebene resmio-AVV. Das Vorhandensein der Verträge im Restaurant wurde nicht verifiziert. Es wurde kein Vertrag stellvertretend unterzeichnet.
3. Tatsächliche Löschroutine für E-Mail- und resmio-Gastdaten, Aufbewahrungspflichten und ggf. Datenschutzbeauftragten klären. Der Websitecode kann die Abläufe im Restaurant und im resmio-Konto nicht bestätigen.
4. Anwendbarkeit des BFSG für Online-Reservierungen/Gutscheingeschäft anhand des konkreten Angebots, der Unternehmensgröße und der Rollen der Anbieter prüfen. Keine Kleinstunternehmensausnahme oder Barrierefreiheit behauptet. Keine vollständige Barrierefreiheitsprüfung durchgeführt.
5. Authentizität und Nutzungsrechte der als Google-Bewertungen angezeigten statischen Zitate und der Fotos bestätigen. Diese Inhalte wurden in diesem Auftrag nicht verändert.

## Prüfungen und Grenzen

Produktionsbuild einschließlich TypeScript-Prüfungen erfolgreich. Komponentenprüfung des endgültigen Stands: kein iframe/Script, korrekter externer resmio-Buchungslink mit neuem Tab und Referrer-Schutz sowie Telefon/E-Mail-Alternativen. Keine lokale Einwilligungsspeicherung erforderlich, da das Modul nicht eingebettet wird. Datenschutzlinks von resmio und Yovite sowie Reservierungs-Endpunkt per HTTP erfolgreich geprüft. Keine Reservierung, Nachricht oder Bestellung abgesendet. Browserhilfe ist nicht verfügbar; daher keine visuelle Handyprüfung und kein echter Browser-Netzwerkmitschnitt möglich. Ein Komponenten- oder HTTP-Test ersetzt diese Prüfungen nicht.

## Quellen

- [§ 5 DDG: Pflichtangaben](https://www.gesetze-im-internet.de/ddg/__5.html)
- [§ 25 TDDDG: Endgerätespeicher und Einwilligung](https://www.gesetze-im-internet.de/ttdsg/__25.html)
- [§ 36 VSBG: Verbraucherstreitbeilegung](https://www.gesetze-im-internet.de/vsbg/__36.html)
- [EU-Kommission: Einstellung der OS-Plattform am 20. Juli 2025](https://consumer-redress.ec.europa.eu/site-relocation_en)
- [BfDI: Datenschutz-Grundverordnung und BDSG](https://www.bfdi.bund.de/SharedDocs/Downloads/DE/Broschueren/INFO1.pdf?__blob=publicationFile&v=19)
- [Render-DPA](https://render.com/dpa), [Render-Datenschutz](https://render.com/privacy), [Protokollaufbewahrung](https://render.com/docs/logging#retention-period)
- [Host Europe: Datenschutz](https://www.hosteurope.de/AGB/Datenschutzerklaerung/)
- [resmio: Datenschutz, Einbindung und AVV](https://www.resmio.com/hilfe/verarbeitung-und-schutz-daten/)
- [Yovite: Datenschutz](https://yovite.com/de/yovite/Datenschutz.html)
- [Stadt Münster: Gaststättenaufsicht](https://www.stadt-muenster.de/ordnungsamt/gaststaetten)
- [Bundesfachstelle Barrierefreiheit: Tourismus](https://www.bundesfachstelle-barrierefreiheit.de/DE/Barrierefreiheitsstaerkungsgesetz/FAQ-Tourismus/faq-tourismus_node)
- [Öffentliche Registerangabe KG](https://www.registercheck.de/companies/hochstapler-gmbh-co-kg), [Verwaltungs-GmbH](https://openregister.de/company/DE-HRB-R2713-15472)
- [Restaurantprofile: Telefonbuch](https://adresse.dastelefonbuch.de/M%C3%BCnster/2-Restaurants-sonstige-Hochstapler-M%C3%BCnster-Hafenweg.html), [Restaurantguru](https://restaurantguru.com/Hochstapler-Munster)
