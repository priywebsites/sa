import { motion } from "framer-motion";
import { useState } from "react";

const galleryImages = [
  {
    src: "/attached_assets/Screenshot 2025-08-04 at 5.00.07 PM_1754345756882.png",
    alt: "Professional fade haircut with precise side part",
  },
  {
    src: "/attached_assets/Screenshot 2025-08-04 at 5.00.33 PM_1754345756882.png",
    alt: "Modern bowl cut with clean fade transition",
  },
  {
    src: "/attached_assets/Screenshot 2025-08-04 at 5.00.48 PM_1754345756883.png",
    alt: "Sharp side part with textured top styling",
  },
  {
    src: "/attached_assets/Screenshot 2025-08-04 at 5.01.23 PM_1754345756883.png",
    alt: "Curly hair styling with tapered sides",
  },
  {
    src: "https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Professional barber tools and equipment setup",
  },
  {
    src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Modern barber shop workspace with premium tools",
  },
];

interface GalleryProps {
  onImageClick: (src: string) => void;
}

export default function Gallery({ onImageClick }: GalleryProps) {
  return (
    <section id="work" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">My Work</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            See the artistry and precision in every cut. Each style tells a unique story of craftsmanship
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="gallery-item rounded-2xl overflow-hidden shadow-lg cursor-pointer"
              onClick={() => onImageClick(image.src)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-80 object-cover"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
