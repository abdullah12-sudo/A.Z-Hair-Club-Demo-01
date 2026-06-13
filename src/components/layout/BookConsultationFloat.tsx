import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { Link } from "react-router-dom";

export function BookConsultationFloat() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      className="fixed bottom-24 left-5 z-40 hidden md:block"
    >
      <Link
        to="/contact"
        className="group flex items-center gap-3 glass-gold px-5 py-3 rounded-full hover:bg-gold/20 transition-all"
      >
        <Calendar className="w-5 h-5 text-gold" />
        <span className="text-white text-sm font-semibold group-hover:text-gold transition-colors">
          Book Consultation
        </span>
      </Link>
    </motion.div>
  );
}
