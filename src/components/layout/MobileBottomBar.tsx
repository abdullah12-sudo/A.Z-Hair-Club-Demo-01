import { Phone, Calendar, MessageCircle } from "lucide-react";
import { BRAND } from "../../data/content";
import { Link } from "react-router-dom";

export function MobileBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-charcoal/95 backdrop-blur-xl border-t border-white/10 md:hidden">
      <div className="grid grid-cols-3 divide-x divide-white/10">
        <a
          href={`tel:${BRAND.phone}`}
          className="flex flex-col items-center justify-center py-3 text-white hover:bg-white/5 transition-colors"
        >
          <Phone className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-medium">Call</span>
        </a>
        <Link
          to="/contact"
          className="flex flex-col items-center justify-center py-3 text-gold hover:bg-white/5 transition-colors"
        >
          <Calendar className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-medium">Book</span>
        </Link>
        <a
          href={BRAND.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-3 text-green-400 hover:bg-white/5 transition-colors"
        >
          <MessageCircle className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-medium">WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
