import { PageHero } from "../components/shared/PageHero";
import { FeatureCard } from "../components/shared/FeatureCard";
import { BeforeAfterSlider } from "../components/shared/BeforeAfterSlider";
import { CTABanner } from "../components/shared/CTABanner";
import { SectionHeading } from "../components/shared/SectionHeading";
import { HAIR_WIG_FEATURES, GALLERY_IMAGES } from "../data/content";

export function HairWig() {
  return (
    <>
      <PageHero
        subtitle="Custom Wig Solutions"
        title="Luxury Hair Wig Services"
        description="Discover premium custom hair wigs crafted from the finest human hair. Natural-looking, comfortable, and designed to match your style perfectly."
        image="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=1920&q=80"
        primaryCTA="Find Your Perfect Hair Solution"
      />

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Premium Quality"
            title="Custom Wigs Built For You"
            description="From material selection to final styling, every wig is custom-made to deliver unmatched realism and comfort."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HAIR_WIG_FEATURES.map((feature, index) => (
              <FeatureCard
                key={feature}
                title={feature}
                description={`Experience the difference with our ${feature.toLowerCase()}, designed for natural movement, realistic appearance, and all-day comfort.`}
                icon={["gem", "user", "palette", "layers", "blend", "scissors", "crown"][index]}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-charcoal">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Transformations"
            title="Wig Service Results"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {GALLERY_IMAGES.filter((img) => img.category === "hair-wig").map((item) => (
              <BeforeAfterSlider
                key={item.id}
                beforeImage={item.before}
                afterImage={item.after}
                className="aspect-[4/5]"
              />
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Find Your Perfect Hair Solution"
        description="Schedule a private consultation and let our experts help you choose the ideal wig solution for your lifestyle."
        primaryText="Book Wig Consultation"
      />
    </>
  );
}
