import { SectionHeading } from "../shared/SectionHeading";
import { FAQAccordion } from "../shared/FAQAccordion";
import { FAQS } from "../../data/content";

export function FAQSection() {
  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-charcoal">
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Everything you need to know about our premium hair restoration services."
        />
        <FAQAccordion faqs={FAQS} />
      </div>
    </section>
  );
}
