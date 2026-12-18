import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { MobileActions } from "./MobileActions";

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-[100dvh] flex flex-col w-full relative pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
      <Navbar />
      <main className="flex-1 flex flex-col pt-16 md:pt-[72px]">
        {children}
      </main>
      <Footer />
      <MobileActions />
    </div>
  );
}
