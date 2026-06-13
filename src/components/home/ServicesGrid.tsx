import { SectionHeading } from "../shared/SectionHeading";
import { ServiceCard } from "../shared/ServiceCard";
import { SERVICES } from "../../data/content";

export function ServicesGrid() {
  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-charcoal">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Our Services"
          title="Premium Hair Solutions Tailored For You"
          description="From non-surgical hair patches to custom wigs and transplant consultations, discover the perfect solution for your hair restoration journey."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
              image={service.image}
              href={service.href}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
