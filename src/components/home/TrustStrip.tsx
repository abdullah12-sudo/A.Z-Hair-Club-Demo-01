import { motion } from "framer-motion";
import { Users, Star, Award, CheckCircle } from "lucide-react";
import { AnimatedCounter } from "../shared/AnimatedCounter";

const icons = {
  users: Users,
  star: Star,
  award: Award,
  check: CheckCircle,
};

const items = [
  { label: "Happy Clients", value: 1500, suffix: "+", icon: "users" },
  { label: "Google Rating", value: 4.9, suffix: "/5", icon: "star", isDecimal: true },
  { label: "Expert Specialists", value: 12, suffix: "+", icon: "award" },
  { label: "Natural Results", value: 100, suffix: "%", icon: "check" },
];

export function TrustStrip() {
  return (
    <section className="relative -mt-10 z-20 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto glass-dark rounded-2xl md:rounded-3xl p-6 md:p-10"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {items.map((item, index) => {
            const Icon = icons[item.icon as keyof typeof icons];
            return (
              <div
                key={item.label}
                className={`text-center ${index !== items.length - 1 ? "md:border-r md:border-white/10" : ""}`}
              >
                <div className="w-12 h-12 mx-auto rounded-full bg-gold/10 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-gold" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                  {item.isDecimal ? (
                    <span>{item.value}{item.suffix}</span>
                  ) : (
                    <AnimatedCounter end={item.value} suffix={item.suffix} />
                  )}
                </div>
                <div className="text-gray-400 text-xs md:text-sm">{item.label}</div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
