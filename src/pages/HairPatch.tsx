import { PageHero } from "../components/shared/PageHero";
import { FeatureCard } from "../components/shared/FeatureCard";
import { BeforeAfterSlider } from "../components/shared/BeforeAfterSlider";
import { FAQAccordion } from "../components/shared/FAQAccordion";
import { CTABanner } from "../components/shared/CTABanner";
import { SectionHeading } from "../components/shared/SectionHeading";
import {
  HAIR_PATCH_FEATURES,
  GALLERY_IMAGES,
  FAQS,
} from "../data/content";

export function HairPatch() {
  const patchFaqs = FAQS.slice(0, 4);

  return (
    <>
      <PageHero
        subtitle="Non-Surgical Solution"
        title="Premium Hair Patch Systems"
        description="Experience undetectable, natural-looking hair restoration with our advanced hair patch technology. Custom-designed for your unique hairline and lifestyle."
        image="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1920&q=80"
        primaryCTA="Book Hair Patch Consultation"
      />

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Advanced Technology"
            title="What Makes Our Hair Patches Different"
            description="Every hair patch is meticulously crafted using premium materials and cutting-edge techniques for results that exceed expectations."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HAIR_PATCH_FEATURES.map((feature, index) => (
              <FeatureCard
                key={feature}
                title={feature}
                description={`Our ${feature.toLowerCase()} ensures natural, comfortable, and long-lasting results tailored specifically to your needs.`}
                icon={["sparkles", "palette", "droplets", "feather", "eye", "anchor", "scissors"][index]}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-charcoal">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Real Transformations"
            title="Hair Patch Before & After Results"
            description="See the dramatic difference our premium hair patch systems can make."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {GALLERY_IMAGES.filter((img) => img.category === "hair-patch").map((item) => (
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

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <SectionHeading
            eyebrow="Common Questions"
            title="Hair Patch FAQs"
          />
          <FAQAccordion faqs={patchFaqs} />
        </div>
      </section>

      <CTABanner
        title="Book Your Hair Patch Consultation Today"
        description="Take the first step towards a fuller, more confident you. Our experts are ready to design your perfect hair system."
        primaryText="Book Consultation"
      />
    </>
  );
}
