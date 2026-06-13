import { SectionHeading } from "../shared/SectionHeading";
import { BeforeAfterSlider } from "../shared/BeforeAfterSlider";
import { GALLERY_IMAGES } from "../../data/content";

export function Transformations() {
  const transformations = GALLERY_IMAGES.slice(0, 3);

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Real Results"
          title="See The Transformation For Yourself"
          description="Real clients. Real results. Drag the slider to reveal the dramatic before and after transformations achieved at A.Z Hair Club."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {transformations.map((item) => (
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
  );
}
