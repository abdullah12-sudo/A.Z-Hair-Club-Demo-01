import { motion } from "framer-motion";
import { ArrowRight, Calendar, MessageCircle, Play } from "lucide-react";
import { BRAND } from "../../data/content";
import { Link } from "react-router-dom";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-matte">
        <div className="absolute inset-0 bg-[url('/images/hero-bg.jpg')] bg-cover bg-center opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-matte/80 via-matte/60 to-matte" />
        <div className="absolute inset-0 bg-gradient-to-r from-matte via-transparent to-matte/50" />
      </div>

      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gold rounded-full"
            initial={{
              x: 100 + i * 150,
              y: 500 + i * 80,
              opacity: 0,
            }}
            animate={{
              y: [null, -100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 4 + (i % 3),
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 glass-gold px-4 py-2 rounded-full mb-6"
            >
              <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
              <span className="text-gold text-xs font-semibold tracking-wider uppercase">
                Premium Hair Restoration in Faisalabad
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6"
            >
              Get Your Hair Back.{" "}
              <span className="gradient-gold-text">Get Your Confidence Back.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-gray-300 text-base md:text-lg lg:text-xl max-w-xl mb-8 leading-relaxed"
            >
              Premium non-surgical hair restoration solutions designed for modern men.
              Experience the A.Z Hair Club difference — where luxury meets transformation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-10"
            >
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 gradient-gold text-matte px-8 py-4 rounded-full font-bold text-sm md:text-base hover:shadow-lg hover:shadow-gold/25 transition-all group"
              >
                <Calendar className="w-5 h-5" />
                Book Free Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href={BRAND.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 glass text-white px-8 py-4 rounded-full font-bold text-sm md:text-base hover:bg-white/10 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Now
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex items-center gap-4"
            >
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 text-white hover:text-gold transition-colors group"
              >
                <div className="w-12 h-12 rounded-full border-2 border-gold flex items-center justify-center group-hover:bg-gold/10 transition-colors">
                  <Play className="w-5 h-5 text-gold fill-gold" />
                </div>
                <span className="text-sm font-medium">View Transformations</span>
              </Link>
            </motion.div>
          </div>

          {/* Floating glass cards */}
          <div className="hidden lg:block relative h-[500px]">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute top-0 right-0 glass-gold p-6 rounded-2xl max-w-xs animate-float"
            >
              <div className="text-gold text-4xl font-bold mb-1">1500+</div>
              <div className="text-white text-sm">Happy Clients Transformed</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="absolute top-1/3 left-0 glass p-6 rounded-2xl max-w-xs animate-float"
              style={{ animationDelay: "1s" }}
            >
              <div className="flex items-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-gold fill-gold" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <div className="text-white text-sm font-semibold">4.9/5 Google Rating</div>
              <div className="text-gray-400 text-xs">Based on 320+ reviews</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="absolute bottom-10 right-10 glass p-6 rounded-2xl max-w-xs animate-float"
              style={{ animationDelay: "2s" }}
            >
              <div className="text-gold text-3xl font-bold mb-1">12+</div>
              <div className="text-white text-sm">Years of Excellence</div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-matte to-transparent" />
    </section>
  );
}
