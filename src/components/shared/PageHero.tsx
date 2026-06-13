import { motion } from "framer-motion";
import { ArrowRight, Calendar, MessageCircle } from "lucide-react";
import { BRAND } from "../../data/content";
import { Link } from "react-router-dom";

interface PageHeroProps {
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  primaryCTA?: string;
  secondaryCTA?: string;
}

export function PageHero({
  title,
  subtitle,
  description,
  image = "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1920&q=80",
  primaryCTA = "Book Free Consultation",
  secondaryCTA = "WhatsApp Now",
}: PageHeroProps) {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-24">
      <div className="absolute inset-0 bg-matte">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url('${image}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-matte via-matte/70 to-matte" />
        <div className="absolute inset-0 bg-gradient-to-r from-matte via-matte/50 to-transparent" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block text-gold text-xs font-semibold tracking-[0.3em] uppercase mb-4"
        >
          {subtitle}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto mb-10"
        >
          {description}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 gradient-gold text-matte px-8 py-4 rounded-full font-bold text-sm md:text-base hover:shadow-lg hover:shadow-gold/25 transition-all group"
          >
            <Calendar className="w-5 h-5" />
            {primaryCTA}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href={BRAND.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 glass text-white px-8 py-4 rounded-full font-bold text-sm md:text-base hover:bg-white/10 transition-all"
          >
            <MessageCircle className="w-5 h-5" />
            {secondaryCTA}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
