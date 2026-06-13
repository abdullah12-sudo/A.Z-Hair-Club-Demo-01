import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface ReviewCardProps {
  name: string;
  role: string;
  text: string;
  rating: number;
  image?: string;
  index?: number;
}

export function ReviewCard({
  name,
  role,
  text,
  rating,
  image,
  index = 0,
}: ReviewCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass p-6 md:p-8 rounded-2xl h-full"
    >
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating ? "text-gold fill-gold" : "text-gray-600"
            }`}
          />
        ))}
      </div>
      <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6">
        &ldquo;{text}&rdquo;
      </p>
      <div className="flex items-center gap-4">
        {image && (
          <img
            src={image}
            alt={name}
            className="w-12 h-12 rounded-full object-cover border-2 border-gold/30"
          />
        )}
        <div>
          <h4 className="text-white font-semibold text-sm">{name}</h4>
          <p className="text-gold text-xs">{role}</p>
        </div>
      </div>
    </motion.div>
  );
}
