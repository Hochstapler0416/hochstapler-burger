import { motion } from "framer-motion";
import { MainLayout } from "@/components/layout/MainLayout";
import { SEO } from "@/components/SEO";

export default function ImpressumPage() {
  return (
    <MainLayout>
      <SEO
        title="Impressum"
        description="Impressum des Hochstapler Burger — Hochstapler GmbH & Co. KG, Hafenweg 8, 48155 Münster."
      />

      <section className="bg-primary py-20 pt-28 text-center">
        <div className="container mx-auto px-4 md:px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-serif text-5xl md:text-6xl text-primary-foreground"
          >
            Impressum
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

            <h2>Angaben gemäß § 5 DDG</h2>
            <p>
              Hochstapler GmbH &amp; Co. KG<br />
              Egbert-Snoek-Straße 1<br />
              48155 Münster
            </p>
            <p>
              <strong>Betriebsadresse / Restaurant:</strong><br />
              Hafenweg 8<br />
              48155 Münster
            </p>

            <h2>Vertreten durch</h2>
            <p>
              Persönlich haftende Gesellschafterin der Hochstapler GmbH &amp; Co. KG:<br />
              <strong>Hochstapler Verwaltungs-GmbH</strong><br />
              Geschäftsführer: Franz-Ludwig Feldhaus, Tim Snoek
            </p>

            <h2>Handelsregister</h2>
            <p>
              Registergericht: Amtsgericht Münster<br />
              Hochstapler GmbH &amp; Co. KG: HRA 10042<br />
              Hochstapler Verwaltungs-GmbH: HRB 15472
            </p>

            <h2>Kontakt</h2>
            <p>
              Telefon: <a href="tel:+4925128746555">+49 251 – 287 46 555</a><br />
              E-Mail: <a href="mailto:reservierung@hochstapler-burger.de">reservierung@hochstapler-burger.de</a><br />
              Website: <a href="https://hochstapler-burger.de" target="_blank" rel="noopener noreferrer">www.hochstapler-burger.de</a>
            </p>

            {/* USt-IdNr.: vom Betreiber noch zu bestätigen; keine Beispielnummer veröffentlichen. */}

            <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
            <p>
              Franz-Ludwig Feldhaus<br />
              Egbert-Snoek-Straße 1<br />
              48155 Münster
            </p>

            <h2>Zuständige Aufsichtsbehörde für den Gaststättenbetrieb</h2>
            <p>
              Stadt Münster — Ordnungsamt, Gaststättenangelegenheiten<br />
              Klemensstraße 10<br />
              48143 Münster<br />
              <a href="https://www.stadt-muenster.de/ordnungsamt/gaststaetten" target="_blank" rel="noopener noreferrer">Kontakt zum Ordnungsamt Münster</a>
            </p>

            <h2>Verbraucherstreitbeilegung / Universalschlichtungsstelle</h2>
            <p>
              Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>

            <h2>Externe Links</h2>
            <p>
              Verlinkte Angebote werden von ihren jeweiligen Anbietern betrieben.
              Wenn Sie uns auf eine mögliche Rechtsverletzung in einem verlinkten Angebot
              hinweisen, prüfen wir den Hinweis und entfernen den Link gegebenenfalls.
              Unsere gesetzlichen Pflichten bleiben unberührt.
            </p>

            <h3>Urheberrecht</h3>
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem
              deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
              Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des
              jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten,
              nicht kommerziellen Gebrauch gestattet. Soweit die Inhalte auf dieser Seite nicht vom Betreiber
              erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter
              als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden,
              bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir
              derartige Inhalte umgehend entfernen.
            </p>

          </motion.div>
        </div>
      </section>
    </MainLayout>
  );
}
