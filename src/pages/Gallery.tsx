import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { PageHero } from "../components/shared/PageHero";
import { SectionHeading } from "../components/shared/SectionHeading";
import { GALLERY_IMAGES } from "../data/content";

const categories = [
  { id: "all", label: "All" },
  { id: "hair-patch", label: "Hair Patch" },
  { id: "hair-wig", label: "Hair Wig" },
  { id: "transplant", label: "Transplant" },
];

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightbox, setLightbox] = useState<{ index: number; type: "before" | "after" } | null>(null);

  const filteredImages =
    activeCategory === "all"
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === activeCategory);

  const openLightbox = (index: number, type: "before" | "after") => {
    setLightbox({ index, type });
  };

  const closeLightbox = () => setLightbox(null);

  const navigateLightbox = (direction: number) => {
    if (!lightbox) return;
    const newIndex =
      (lightbox.index + direction + filteredImages.length) % filteredImages.length;
    setLightbox({ ...lightbox, index: newIndex });
  };

  return (
    <>
      <PageHero
        subtitle="Transformations"
        title="Before & After Gallery"
        description="Browse our portfolio of real client transformations. Each result represents a unique journey to renewed confidence."
        image="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&q=80"
      />

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Portfolio"
            title="Real Client Transformations"
            description="Filter by category to see results that match the service you're considering."
          />

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === category.id
                    ? "gradient-gold text-matte"
                    : "glass text-white hover:bg-white/10"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          <motion.div layout className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            <AnimatePresence>
              {filteredImages.map((item, index) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="break-inside-avoid group relative rounded-2xl overflow-hidden"
                >
                  <div className="relative">
                    <img
                      src={item.after}
                      alt={item.title}
                      className="w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-matte via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <button
                      onClick={() => openLightbox(index, "after")}
                      className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-gold hover:text-matte"
                    >
                      <ZoomIn className="w-5 h-5" />
                    </button>
                    <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform">
                      <h3 className="text-white font-bold">{item.title}</h3>
                      <p className="text-gold text-xs capitalize">{item.category.replace("-", " ")}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:bg-gold hover:text-matte transition-all"
            >
              <X className="w-6 h-6" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox(-1);
              }}
              className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:bg-gold hover:text-matte transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox(1);
              }}
              className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:bg-gold hover:text-matte transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            <motion.img
              key={`${lightbox.index}-${lightbox.type}`}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              src={
                lightbox.type === "before"
                  ? filteredImages[lightbox.index].before
                  : filteredImages[lightbox.index].after
              }
              alt={filteredImages[lightbox.index].title}
              className="max-w-[90vw] max-h-[85vh] object-contain rounded-xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
