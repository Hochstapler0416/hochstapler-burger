import { useState } from "react";
import { Button } from "@/components/ui/button";

interface ResmioWidgetProps {
  facilityId: string;
  height?: string;
}

export function ResmioWidget({ facilityId, height = "600px" }: ResmioWidgetProps) {
  // Memory only: every new visit requires activation. No consent/tracking cookie.
  const [enabled, setEnabled] = useState(false);

  if (!enabled) {
    return (
      <div className="border border-border bg-card p-6 text-center sm:p-8">
        <h2 className="font-serif text-2xl mb-4">Online reservieren mit resmio</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Erst wenn Sie zustimmen, laden wir die Reservierung von resmio GmbH.
          Dabei erhält resmio Ihre IP-Adresse und Browserdaten und kann Cookies
          oder ähnliche Speichertechniken einsetzen. Für die Buchung geben Sie
          Ihre Kontaktdaten direkt im Reservierungsmodul ein.
        </p>
        <p className="text-sm text-muted-foreground mb-5">
          Ihre Einwilligung ist freiwillig und gilt nur für diesen Aufruf.
          Sie können sie anschließend über „Reservierungsmodul schließen“ widerrufen.
          Mehr dazu in unseren <a href="/datenschutz#resmio" className="underline underline-offset-4">Datenschutzhinweisen zu resmio</a>.
        </p>
        <Button type="button" className="w-full min-h-12 whitespace-normal h-auto py-3 bg-accent text-primary font-bold hover:bg-accent/90" onClick={() => setEnabled(true)}>
          Zustimmen und Reservierung laden
        </Button>
        <p className="mt-5 text-sm text-muted-foreground">
          Ohne Online-Modul: <a href="tel:+4925128746555" className="underline underline-offset-4">telefonisch reservieren</a> oder{" "}
          <a href="mailto:reservierung@hochstapler-burger.de" className="underline underline-offset-4">E-Mail schreiben</a>.
        </p>
      </div>
    );
  }

  const source = encodeURIComponent(window.location.hostname);
  // Same iframe endpoint as resmio's official widget.js, isolated from the parent.
  // No third-party resource is loaded before the visitor activates it.
  const url = `https://app.resmio.com/${encodeURIComponent(facilityId)}/widget?source=${source}&backgroundColor=%23fff`;

  return (
    <div>
      <button
        type="button"
        className="mb-4 min-h-11 w-full text-sm underline underline-offset-4"
        onClick={() => window.location.reload()}
      >
        Reservierungsmodul schließen und Einwilligung widerrufen
      </button>
      <iframe
        src={url}
        title="Tischreservierung bei Hochstapler Burger über resmio"
        className="w-full border-0 bg-white"
        style={{ height }}
        referrerPolicy="no-referrer"
      />
      <p className="mt-4 text-sm text-muted-foreground text-center">
        Falls die Buchung nicht angezeigt wird: <a href="tel:+4925128746555" className="underline underline-offset-4">0251 287 46 555 anrufen</a>.
      </p>
    </div>
  );
}
