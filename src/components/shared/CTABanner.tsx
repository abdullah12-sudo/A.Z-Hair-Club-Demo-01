import { motion } from "framer-motion";
import { Phone, Calendar, ArrowRight } from "lucide-react";
import { BRAND } from "../../data/content";

interface CTABannerProps {
  title?: string;
  description?: string;
  primaryText?: string;
  secondaryText?: string;
}

export function CTABanner({
  title = "Start Your Transformation Today",
  description = "Limited consultation slots available this week. Book your private appointment and take the first step toward restoring your confidence.",
  primaryText = "Book Free Consultation",
  secondaryText = "WhatsApp Now",
}: CTABannerProps) {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gold via-gold-dark to-matte" />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
        >
          {title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white/90 text-base md:text-lg max-w-2xl mx-auto mb-10"
        >
          {description}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-white text-matte px-8 py-4 rounded-full font-bold text-sm md:text-base hover:bg-gray-100 transition-all group"
          >
            <Calendar className="w-5 h-5" />
            {primaryText}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href={BRAND.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-sm md:text-base hover:bg-white/10 transition-all"
          >
            <Phone className="w-5 h-5" />
            {secondaryText}
          </a>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-white/70 text-xs"
        >
          ⏰ Only 4 consultation slots remaining this week
        </motion.p>
      </div>
    </section>
  );
}
