import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, MessageCircle, Gift } from "lucide-react";
import { BRAND } from "../../data/content";
import { useExitIntent } from "../../hooks/useExitIntent";

export function ExitIntentPopup() {
  const { showPopup, setShowPopup } = useExitIntent();

  return (
    <AnimatePresence>
      {showPopup && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setShowPopup(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-charcoal border border-gold/30 rounded-3xl p-8 md:p-10 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative">
              <div className="w-14 h-14 rounded-2xl gradient-gold flex items-center justify-center mb-6">
                <Gift className="w-7 h-7 text-matte" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Wait! Don&apos;t Leave Empty-Handed
              </h3>
              <p className="text-gray-400 mb-6">
                Book your free consultation today and receive a complimentary scalp analysis
                worth <span className="text-gold font-bold">PKR 5,000</span>. Limited slots available.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-gold text-matte px-6 py-3 rounded-full font-bold text-sm hover:bg-gold-light transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  Book Free Consultation
                </a>
                <a
                  href={BRAND.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 glass px-6 py-3 rounded-full font-bold text-sm text-white hover:bg-white/10 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Us
                </a>
              </div>
              <p className="mt-4 text-xs text-gray-500">
                ⏰ Offer valid for the next 24 hours only
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
