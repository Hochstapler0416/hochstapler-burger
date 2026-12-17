import { ExternalLink, Gift, Mail, UtensilsCrossed } from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { SEO } from "@/components/SEO";
import { voucherImageUrl, voucherShopUrl } from "@/lib/vouchers";

const steps = [
  { icon: Gift, title: "Wert auswählen", text: "Wähle im Gutscheinshop den passenden Betrag für dein Geschenk." },
  { icon: Mail, title: "Persönlich gestalten", text: "Ergänze deine Grüße und wähle den Versand per E-Mail oder Post." },
  { icon: UtensilsCrossed, title: "Freude verschenken", text: "Verschenke gemeinsame Zeit, handgemachte Burger und gute Drinks am Hafen." },
];

export default function GutscheinePage() {
  return (
    <MainLayout>
      <SEO
        title="Gutscheine"
        description="Burgerliebe verschenken: Hochstapler-Gutscheine für Burger und Drinks am Hafen in Münster. Online über unseren Gutscheinpartner Yovite bestellen."
      />

      <section className="bg-primary pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <p className="text-accent text-sm font-bold uppercase tracking-[0.2em] mb-5">Ein Geschenk. Echte Burgerliebe.</p>
            <h1 className="font-serif text-5xl md:text-6xl text-primary-foreground leading-tight mb-6">
              Burgerliebe<br /><span className="text-accent">verschenken.</span>
            </h1>
            <p className="text-primary-foreground/80 text-lg leading-relaxed max-w-xl mb-8">
              Zum Geburtstag, als Dankeschön oder einfach so: Mit einem Hochstapler-Gutschein
              verschenkst du einen guten Abend mit Burgern und Drinks am Münsteraner Hafen.
            </p>
            <a
              href={voucherShopUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-coral text-white text-base font-bold hover:bg-coral/90 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Gutschein bestellen
              <ExternalLink size={18} aria-hidden="true" />
            </a>
            <p className="text-primary-foreground/70 text-sm mt-4">
              Der Yovite-Gutscheinshop öffnet sich in einem neuen Tab.
            </p>
          </div>
          <figure className="w-full max-w-[600px] mx-auto">
            <a href={voucherShopUrl} target="_blank" rel="noopener" aria-label="Hochstapler-Gutschein bei Yovite bestellen (neuer Tab)">
              <img
                src={voucherImageUrl}
                width={600}
                height={286}
                alt="Hochstapler-Gutschein für Burger-Genuss in Münster – Beispielmotiv"
                className="w-full h-auto rounded-sm shadow-2xl"
              />
            </a>
            <figcaption className="text-sm text-primary-foreground/60 mt-3 text-center">Unser Gutscheinmotiv als Beispiel.</figcaption>
          </figure>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background" aria-labelledby="gutschein-ablauf-title">
        <div className="container mx-auto px-4 md:px-6">
          <h2 id="gutschein-ablauf-title" className="font-serif text-4xl text-primary mb-10">So einfach geht’s.</h2>
          <div className="grid md:grid-cols-3 gap-8 md:gap-10">
            {steps.map(({ icon: Icon, title, text }) => (
              <div key={title} className="border-t border-primary/20 pt-6">
                <Icon size={28} className="text-primary mb-5" aria-hidden="true" />
                <h3 className="font-serif text-2xl text-primary mb-3">{title}</h3>
                <p className="text-base text-muted-foreground leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 p-6 md:p-8 bg-accent/15 border border-accent/30 max-w-3xl">
            <h2 className="font-serif text-2xl text-primary mb-3">Unser Gutscheinpartner Yovite</h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Bestellung, Bezahlung und Versand erfolgen über Yovite. Die verfügbaren
              Gutscheinbeträge, Versandarten und Zahlungsweisen findest du direkt im Gutscheinshop.
            </p>
            <a href={voucherShopUrl} target="_blank" rel="noopener" className="inline-block mt-5 text-base font-semibold text-primary underline underline-offset-4 hover:opacity-75">
              Zum Hochstapler-Gutscheinshop (neuer Tab)
            </a>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
