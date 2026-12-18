import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ResmioWidgetProps {
  facilityId: string;
}

// Use a plain link: the provider's widget includes analytics and must not run
// automatically in our page. No iframe, third-party script or consent storage.
export function ResmioWidget({ facilityId }: ResmioWidgetProps) {
  const url = `https://app.resmio.com/${encodeURIComponent(facilityId)}/widget?source=www.hochstapler-burger.de`;

  return (
    <div className="border border-border bg-card p-6 text-center sm:p-8">
      <h2 className="font-serif text-2xl mb-4">Tisch online reservieren</h2>
      <p className="text-sm text-muted-foreground mb-5">
        Wählen Sie Ihren Wunschtermin direkt bei unserem Reservierungspartner resmio.
        Die Buchung öffnet sich in einem neuen Tab.
      </p>
      <Button asChild className="w-full min-h-12 whitespace-normal h-auto py-3 bg-accent text-primary font-bold hover:bg-accent/90">
        <a href={url} target="_blank" rel="noopener noreferrer">
          Reservierung bei resmio öffnen
          <ExternalLink size={17} className="ml-2 shrink-0" aria-hidden="true" />
        </a>
      </Button>
      <p className="mt-5 text-sm text-muted-foreground">
        Erst beim Öffnen stellen Sie eine Verbindung zu resmio her. Dort gelten die
        Datenschutzhinweise des Anbieters; resmio setzt auch Google Analytics zur
        Nutzungsmessung ein. Mehr dazu in unseren{" "}
        <a href="/datenschutz#resmio" className="underline underline-offset-4">Datenschutzhinweisen</a>.
      </p>
      <p className="mt-4 text-sm text-muted-foreground">
        Alternativ <a href="tel:+4925128746555" className="underline underline-offset-4">telefonisch reservieren</a> oder{" "}
        <a href="mailto:reservierung@hochstapler-burger.de" className="underline underline-offset-4">E-Mail schreiben</a>.
      </p>
    </div>
  );
}
