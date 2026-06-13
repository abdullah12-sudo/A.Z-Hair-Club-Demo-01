import { PageHero } from "../components/shared/PageHero";
import { FeatureCard } from "../components/shared/FeatureCard";
import { CTABanner } from "../components/shared/CTABanner";
import { SectionHeading } from "../components/shared/SectionHeading";
import { HAIR_TRANSPLANT_FEATURES, COMPARISON_DATA } from "../data/content";
import { Check, X } from "lucide-react";
import { motion } from "framer-motion";

export function HairTransplant() {
  return (
    <>
      <PageHero
        subtitle="Surgical Guidance"
        title="Hair Transplant Consultation"
        description="Get expert guidance on hair transplant procedures. We help you understand your options, assess eligibility, and choose the right path for lasting results."
        image="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1920&q=80"
        primaryCTA="Schedule Your Consultation"
      />

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Expert Assessment"
            title="Comprehensive Transplant Consultation"
            description="Our specialists provide honest, professional guidance to help you make an informed decision about surgical hair restoration."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HAIR_TRANSPLANT_FEATURES.map((feature, index) => (
              <FeatureCard
                key={feature}
                title={feature}
                description={`Receive thorough ${feature.toLowerCase()} to determine the most effective hair restoration strategy for your unique situation.`}
                icon={["clipboard-list", "scan", "check-circle", "route", "scale", "clock"][index]}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-charcoal">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            eyebrow="Compare Options"
            title="Patch vs Transplant Comparison"
            description="Understand the differences between non-surgical hair patches and surgical transplants to choose what fits you best."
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
                Transplant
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

      <CTABanner
        title="Schedule Your Consultation"
        description="Book a private consultation with our hair restoration experts and explore whether a transplant is right for you."
        primaryText="Book Consultation"
      />
    </>
  );
}
