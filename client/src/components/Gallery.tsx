import { motion } from "framer-motion";
import { useState } from "react";

const galleryImages = [
  {
    src: "/attached_assets/Screenshot 2025-08-04 at 5.00.07 PM_1754345756882_1754346431148.png",
    alt: "Professional fade haircut with precise side part",
  },
  {
    src: "/attached_assets/Screenshot 2025-08-04 at 5.00.33 PM_1754345756882_1754346428779.png",
    alt: "Modern bowl cut with clean fade transition",
  },
  {
    src: "/attached_assets/Screenshot 2025-08-04 at 5.00.48 PM_1754345756883_1754346425377.png",
    alt: "Sharp side part with textured top styling",
  },
  {
    src: "/attached_assets/Screenshot 2025-08-04 at 5.01.23 PM_1754345756883_1754346422447.png",
    alt: "Curly hair styling with tapered sides",
  },
];

interface GalleryProps {
  onImageClick: (src: string) => void;
}

export default function Gallery({ onImageClick }: GalleryProps) {
  return (
    <section id="work" className="py-20 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Premium background effects */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/10 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-white mb-6"
            animate={{ 
              textShadow: [
                "0 0 20px rgba(255,255,255,0.3)",
                "0 0 40px rgba(255,255,255,0.6)",
                "0 0 20px rgba(255,255,255,0.3)"
              ]
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            My Work
          </motion.h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            See the artistry and precision in every cut. Each style tells a unique story of craftsmanship
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8, rotateY: 45 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ 
                duration: 1,
                delay: index * 0.3,
                type: "spring",
                stiffness: 80
              }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.08,
                rotateY: -5,
                boxShadow: "0 30px 60px rgba(255,255,255,0.1)"
              }}
              className="relative rounded-3xl overflow-hidden shadow-2xl cursor-pointer group"
              onClick={() => onImageClick(image.src)}
            >
              {/* Premium overlay effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 z-10"
                transition={{ duration: 0.3 }}
              />
              
              {/* Glow border effect */}
              <motion.div
                className="absolute inset-0 rounded-3xl"
                animate={{
                  boxShadow: [
                    "0 0 0px rgba(255,255,255,0)",
                    "0 0 20px rgba(255,255,255,0.2)",
                    "0 0 0px rgba(255,255,255,0)"
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
              />
              
              <motion.img
                src={image.src}
                alt={image.alt}
                className="w-full h-96 object-cover transform transition-transform duration-500 group-hover:scale-110"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6 }}
              />
              
              {/* Premium hover text */}
              <motion.div
                className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 z-20"
                initial={{ y: 20 }}
                whileHover={{ y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-sm font-semibold bg-black/50 backdrop-blur-sm rounded-full px-4 py-2">
                  {image.alt}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
