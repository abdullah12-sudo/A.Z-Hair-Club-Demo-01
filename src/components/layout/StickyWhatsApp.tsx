import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { BRAND } from "../../data/content";

export function StickyWhatsApp() {
  return (
    <motion.a
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: "spring" }}
      href={BRAND.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 right-5 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 hover:scale-110 transition-transform pulse-gold"
    >
      <MessageCircle className="w-7 h-7 text-white fill-white" />
    </motion.a>
  );
}
