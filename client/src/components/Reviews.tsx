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
    <section id="reviews" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover-lift"
            >
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={20} fill="currentColor" />
                  ))}
                </div>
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
