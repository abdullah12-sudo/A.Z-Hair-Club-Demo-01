import { motion } from "framer-motion";
import { PageHero } from "../components/shared/PageHero";
import { SectionHeading } from "../components/shared/SectionHeading";
import { AnimatedCounter } from "../components/shared/AnimatedCounter";
import { CTABanner } from "../components/shared/CTABanner";
import { BRAND, WHY_CHOOSE_FEATURES } from "../data/content";
import { Award, Users, Heart, Target } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Client-First Care",
    description: "Every client receives personalized attention, privacy, and a transformation plan tailored to their goals.",
  },
  {
    icon: Award,
    title: "Premium Quality",
    description: "We source only the finest materials and use internationally recognized techniques for superior results.",
  },
  {
    icon: Target,
    title: "Natural Results",
    description: "Our artistic approach ensures every hairline, density gradient, and color blend looks completely natural.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Our specialists combine years of experience with continuous training in the latest hair restoration methods.",
  },
];

export function About() {
  return (
    <>
      <PageHero
        subtitle="Our Story"
        title="About A.Z Hair Club"
        description="A premium confidence transformation studio dedicated to helping men reclaim their hair, identity, and self-assurance."
        image="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&q=80"
      />

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-gold text-xs font-semibold tracking-[0.3em] uppercase mb-4 block">
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                Redefining Hair Restoration For The Modern Man
              </h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                Founded with a vision to bring international-level hair restoration to Faisalabad,
                {BRAND.name} has grown into a trusted destination for men seeking premium,
                non-surgical hair solutions. We understand that hair loss is more than a physical
                change — it affects confidence, identity, and how you show up in the world.
              </p>
              <p className="text-gray-400 leading-relaxed mb-8">
                Our mission is simple: to deliver transformations that look completely natural,
                feel incredibly comfortable, and restore the confidence that every man deserves.
                We combine medical precision, luxury service, and artistic design to create results
                that exceed expectations.
              </p>
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <div className="text-3xl font-bold text-gold mb-1">
                    <AnimatedCounter end={12} suffix="+" />
                  </div>
                  <div className="text-gray-500 text-xs">Years Experience</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gold mb-1">
                    <AnimatedCounter end={1500} suffix="+" />
                  </div>
                  <div className="text-gray-500 text-xs">Happy Clients</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gold mb-1">
                    <AnimatedCounter end={8} suffix="+" />
                  </div>
                  <div className="text-gray-500 text-xs">Expert Specialists</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&q=80"
                  alt="A.Z Hair Club Clinic"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 glass-gold p-6 rounded-2xl max-w-xs hidden md:block">
                <div className="text-gold text-3xl font-bold mb-1">4.9/5</div>
                <div className="text-white text-sm">Average Google Rating</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-charcoal">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Our Values"
            title="What We Stand For"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass p-6 rounded-2xl"
              >
                <value.icon className="w-10 h-10 text-gold mb-4" />
                <h3 className="text-lg font-bold text-white mb-2">{value.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Technology"
            title="Advanced Technology & Techniques"
            description="We invest in the latest tools and continuous training to deliver results at par with international luxury clinics."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_FEATURES.slice(0, 6).map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4 p-5 rounded-xl border border-white/10 hover:border-gold/30 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-gold text-xs font-bold">{index + 1}</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">{feature.title}</h4>
                  <p className="text-gray-400 text-sm">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Experience The A.Z Hair Club Difference"
        description="Join thousands of men who have transformed their confidence with our premium hair restoration services."
      />
    </>
  );
}
