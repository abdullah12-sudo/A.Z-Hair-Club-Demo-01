import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { SectionHeading } from "../shared/SectionHeading";
import { VIDEO_TESTIMONIALS } from "../../data/content";

export function VideoTestimonials() {
  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Video Stories"
          title="Hear From Our Clients"
          description="Watch real video testimonials from men who have transformed their lives with A.Z Hair Club."
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {VIDEO_TESTIMONIALS.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative aspect-[9/16] rounded-2xl overflow-hidden cursor-pointer group"
            >
              <img
                src={video.thumbnail}
                alt={video.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-matte/90 via-matte/20 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-14 h-14 rounded-full bg-gold flex items-center justify-center">
                  <Play className="w-6 h-6 text-matte fill-matte" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h4 className="text-white font-semibold text-sm">{video.name}</h4>
                <p className="text-gray-300 text-xs">{video.duration}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
