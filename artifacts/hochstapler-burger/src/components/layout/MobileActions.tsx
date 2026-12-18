import { Link, useLocation } from "wouter";
import { CalendarDays, Phone, UtensilsCrossed } from "lucide-react";

export function MobileActions() {
  const [location] = useLocation();
  const itemClass = "flex min-h-16 min-w-0 flex-col items-center justify-center gap-1 px-1 text-xs font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-accent";

  return (
    <nav
      aria-label="Schnellzugriff"
      className="mobile-actions fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-primary-foreground/20 bg-primary text-primary-foreground shadow-[0_-4px_16px_0_rgb(0_0_0/0.15)] pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <Link href="/speisekarte" aria-current={location === "/speisekarte" ? "page" : undefined} className={`${itemClass} hover:bg-white/10`}>
        <UtensilsCrossed size={21} aria-hidden="true" />
        Speisekarte
      </Link>
      <Link href="/reservierung" aria-current={location === "/reservierung" ? "page" : undefined} className={`${itemClass} bg-accent text-primary hover:bg-accent/90`}>
        <CalendarDays size={21} aria-hidden="true" />
        Reservieren
      </Link>
      <a href="tel:+4925128746555" aria-label="Im Restaurant anrufen: 0251 287 46 555" className={`${itemClass} hover:bg-white/10`}>
        <Phone size={21} aria-hidden="true" />
        Anrufen
      </a>
    </nav>
  );
}
