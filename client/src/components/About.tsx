import { motion } from "framer-motion";
import { Calendar, Instagram, Scissors } from "lucide-react";
import sahilImage from "@assets/cropped_circle_image_1754345766736.png";

export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-white via-gray-50 to-white relative overflow-hidden">
      {/* Premium background elements */}
      <div className="absolute inset-0">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 bg-black/5 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0.5, 1.5, 0.5],
              opacity: [0.1, 0.3, 0.1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 6 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-bold text-black mb-6"
              animate={{ 
                textShadow: [
                  "0 2px 4px rgba(0,0,0,0.1)",
                  "0 4px 8px rgba(0,0,0,0.2)",
                  "0 2px 4px rgba(0,0,0,0.1)"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Meet Sahil
            </motion.h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              With years of experience in the art of barbering, I've dedicated my craft to delivering precision cuts and premium grooming services. Every client deserves to look and feel their absolute best.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              From classic cuts to modern styles, I take pride in understanding each client's unique needs and delivering results that exceed expectations. Your satisfaction is my guarantee.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                href="tel:249-875-9597"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-black text-white hover:bg-gray-800 px-6 py-3 rounded-full font-semibold transition-all duration-300 text-center inline-flex items-center justify-center gap-2"
              >
                <Calendar size={18} />
                Schedule Now
              </motion.a>
              <motion.a
                href="https://www.instagram.com/sahil_hotcuts/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-gray-300 text-gray-700 hover:border-black hover:text-black px-6 py-3 rounded-full font-semibold transition-all duration-300 text-center inline-flex items-center justify-center gap-2"
              >
                <Instagram size={18} />
                Follow Journey
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="w-80 h-80 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center shadow-2xl hover-lift"
              >
                <img
                  src={sahilImage}
                  alt="Sahil - Professional Barber"
                  className="w-72 h-72 rounded-full object-cover border-4 border-white shadow-lg"
                />
              </motion.div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-4 -right-4 bg-black text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg"
              >
                <Scissors size={24} className="text-white" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
