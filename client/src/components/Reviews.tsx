import { motion } from "framer-motion";
import { Star, User } from "lucide-react";

const reviews = [
  {
    name: "Marcus J.",
    role: "Regular Client",
    review: "Sahil is absolutely amazing! Best fade I've ever gotten. The attention to detail is incredible and the shop has such a professional vibe.",
    rating: 5,
  },
  {
    name: "David K.",
    role: "Loyal Customer",
    review: "I've been going to Sahil for over a year now. Consistent quality every time. He really knows how to work with different hair types.",
    rating: 5,
  },
  {
    name: "Alex R.",
    role: "Satisfied Client",
    review: "Professional service, clean cuts, and great conversation. Sahil makes every visit an experience. Highly recommend!",
    rating: 5,
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 bg-gradient-to-br from-gray-50 via-gray-100 to-gray-50 relative overflow-hidden">
      {/* Premium background animation */}
      <div className="absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gray-300/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              x: [0, 10, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">Client Reviews</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear what clients say about their experience with premium barber services
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                rotateY: 2,
                boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
              }}
              className="bg-white rounded-3xl p-8 shadow-xl relative overflow-hidden group premium-card"
            >
              <div className="flex items-center mb-4">
                <motion.div 
                  className="flex text-red-500"
                  animate={{
                    filter: [
                      "drop-shadow(0 0 0px #ef4444)",
                      "drop-shadow(0 0 8px #ef4444)",
                      "drop-shadow(0 0 0px #ef4444)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {[...Array(review.rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ 
                        delay: i * 0.1,
                        type: "spring",
                        stiffness: 200
                      }}
                      whileHover={{ 
                        scale: 1.2,
                        rotate: 360,
                        transition: { duration: 0.3 }
                      }}
                    >
                      <Star size={20} fill="currentColor" />
                    </motion.div>
                  ))}
                </motion.div>
              </div>
              <p className="text-gray-600 mb-6 italic">"{review.review}"</p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center mr-4">
                  <User size={20} className="text-gray-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-black">{review.name}</h4>
                  <p className="text-sm text-gray-500">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
