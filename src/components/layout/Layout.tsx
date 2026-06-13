import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { StickyWhatsApp } from "./StickyWhatsApp";
import { BookConsultationFloat } from "./BookConsultationFloat";
import { ExitIntentPopup } from "./ExitIntentPopup";
import { MobileBottomBar } from "./MobileBottomBar";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-matte text-white">
      <Navbar />
      <main>{children}</main>
      <Footer />
      <StickyWhatsApp />
      <BookConsultationFloat />
      <ExitIntentPopup />
      <MobileBottomBar />
    </div>
  );
}
