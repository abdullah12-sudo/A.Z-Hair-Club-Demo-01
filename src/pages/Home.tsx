import { Hero } from "../components/home/Hero";
import { TrustStrip } from "../components/home/TrustStrip";
import { WhyChooseUs } from "../components/home/WhyChooseUs";
import { ServicesGrid } from "../components/home/ServicesGrid";
import { Transformations } from "../components/home/Transformations";
import { Process } from "../components/home/Process";
import { VideoTestimonials } from "../components/home/VideoTestimonials";
import { ReviewsCarousel } from "../components/home/ReviewsCarousel";
import { ComparisonSection } from "../components/home/ComparisonSection";
import { FAQSection } from "../components/home/FAQSection";
import { FinalCTA } from "../components/home/FinalCTA";

export function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <WhyChooseUs />
      <ServicesGrid />
      <Transformations />
      <Process />
      <VideoTestimonials />
      <ReviewsCarousel />
      <ComparisonSection />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
