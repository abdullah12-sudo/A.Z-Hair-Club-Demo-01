import { motion } from "framer-motion";
import { SectionHeading } from "../shared/SectionHeading";
import { COMPARISON_DATA } from "../../data/content";
import { Check, X } from "lucide-react";

export function ComparisonSection() {
  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Make The Right Choice"
          title="Hair Patch vs Hair Transplant"
          description="Compare your options and discover which hair restoration solution aligns with your lifestyle, goals, and expectations."
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-2xl border border-white/10"
        >
          <div className="grid grid-cols-3 bg-charcoal-light">
            <div className="p-4 md:p-6 font-semibold text-gray-400 text-sm md:text-base">Feature</div>
            <div className="p-4 md:p-6 font-bold text-gold text-center text-sm md:text-base gradient-gold text-matte">
              Hair Patch
            </div>
            <div className="p-4 md:p-6 font-bold text-white text-center text-sm md:text-base">
              Hair Transplant
            </div>
          </div>
          {COMPARISON_DATA.map((row, index) => (
            <div
              key={row.feature}
              className={`grid grid-cols-3 ${index % 2 === 0 ? "bg-white/[0.02]" : "bg-transparent"}`}
            >
              <div className="p-4 md:p-6 text-white text-sm font-medium border-t border-white/5">
                {row.feature}
              </div>
              <div className="p-4 md:p-6 text-center text-gray-300 text-sm border-t border-white/5">
                {row.patch === "Yes" || row.patch === "Immediate" ? (
                  <span className="inline-flex items-center gap-1 text-gold">
                    <Check className="w-4 h-4" /> {row.patch}
                  </span>
                ) : (
                  row.patch
                )}
              </div>
              <div className="p-4 md:p-6 text-center text-gray-300 text-sm border-t border-white/5">
                {row.transplant === "No" ? (
                  <span className="inline-flex items-center gap-1 text-gray-500">
                    <X className="w-4 h-4" /> {row.transplant}
                  </span>
                ) : (
                  row.transplant
                )}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
