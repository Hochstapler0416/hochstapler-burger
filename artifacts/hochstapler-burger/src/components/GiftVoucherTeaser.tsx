import { Gift } from "lucide-react";
import { Link } from "wouter";

export function GiftVoucherTeaser() {
  return (
    <section className="bg-accent/15 border-y border-accent/25 py-10 md:py-12" aria-labelledby="gutschein-teaser-title">
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="flex items-start gap-4">
          <Gift className="text-primary shrink-0 mt-1" size={28} aria-hidden="true" />
          <div>
            <h2 id="gutschein-teaser-title" className="font-serif text-3xl text-primary mb-2">
              Burgerliebe zum Verschenken.
            </h2>
            <p className="text-base text-muted-foreground max-w-xl">
              Ein Abend mit guten Burgern und Drinks: Verschenke einen Hochstapler-Gutschein.
            </p>
          </div>
        </div>
        <Link
          href="/gutscheine"
          className="inline-flex items-center justify-center self-start md:self-auto shrink-0 px-6 py-4 bg-primary text-primary-foreground font-bold text-base hover:bg-primary/90 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          Gutschein verschenken
        </Link>
      </div>
    </section>
  );
}
