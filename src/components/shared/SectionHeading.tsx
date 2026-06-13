import { motion } from "framer-motion";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center" | "right";
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });

  const alignClass = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  return (
    <div ref={ref} className={`mb-12 md:mb-16 ${alignClass[align]}`}>
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-block text-gold text-xs font-semibold tracking-[0.3em] uppercase mb-4"
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
        className={`text-3xl md:text-4xl lg:text-5xl font-bold leading-tight ${
          light ? "text-matte" : "text-white"
        }`}
      >
        {title.split(" ").map((word, i) =>
          word.toLowerCase().includes("gold") ? (
            <span key={i} className="gradient-gold-text">
              {word.replace("-", " ")}{" "}
            </span>
          ) : (
            <span key={i}>{word} </span>
          )
        )}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`mt-4 text-base md:text-lg max-w-2xl ${
            align === "center" ? "mx-auto" : ""
          } ${light ? "text-gray-600" : "text-gray-400"}`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
