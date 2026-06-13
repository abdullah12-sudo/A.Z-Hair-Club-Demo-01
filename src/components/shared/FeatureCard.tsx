import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
  index?: number;
  light?: boolean;
}

export function FeatureCard({
  title,
  description,
  icon,
  index = 0,
  light = false,
}: FeatureCardProps) {
  const IconComponent = (
    (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[
      icon.charAt(0).toUpperCase() + icon.slice(1)
    ] || LucideIcons.Star
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className={`group p-6 md:p-8 rounded-2xl transition-all duration-500 ${
        light
          ? "bg-white border border-gray-100 shadow-xl shadow-gray-100/50 hover:shadow-2xl"
          : "glass hover:bg-white/10"
      }`}
    >
      <div
        className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 ${
          light ? "bg-gold/10" : "bg-gold/10 border border-gold/20"
        }`}
      >
        <IconComponent className="w-6 h-6 text-gold" />
      </div>
      <h3
        className={`text-lg font-bold mb-3 ${
          light ? "text-matte" : "text-white"
        }`}
      >
        {title}
      </h3>
      <p className={`text-sm leading-relaxed ${light ? "text-gray-600" : "text-gray-400"}`}>
        {description}
      </p>
    </motion.div>
  );
}
