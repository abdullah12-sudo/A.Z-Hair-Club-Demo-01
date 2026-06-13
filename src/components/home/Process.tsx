import { motion } from "framer-motion";
import { SectionHeading } from "../shared/SectionHeading";
import { PROCESS_STEPS } from "../../data/content";

export function Process() {
  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-charcoal">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Our Process"
          title="Your Transformation Journey"
          description="A refined, six-step process designed to deliver natural-looking, long-lasting results with complete comfort and privacy."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {PROCESS_STEPS.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative p-6 md:p-8 rounded-2xl glass group hover:bg-white/10 transition-all"
            >
              <div className="absolute top-4 right-4 text-5xl font-bold text-white/5 group-hover:text-gold/10 transition-colors">
                {step.step}
              </div>
              <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center mb-5">
                <span className="text-matte font-bold">{step.step}</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
