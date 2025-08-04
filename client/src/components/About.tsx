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
                whileHover={{ 
                  scale: 1.08,
                  rotateY: 5,
                  rotateX: 2,
                }}
                transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
                className="w-80 h-80 rounded-full bg-gradient-to-br from-gray-100 via-white to-gray-200 flex items-center justify-center shadow-2xl relative group"
                style={{
                  background: "linear-gradient(135deg, #f8fafc 0%, #ffffff 25%, #f1f5f9 50%, #e2e8f0 75%, #f8fafc 100%)",
                  boxShadow: "0 25px 50px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.8)"
                }}
              >
                {/* Floating particles around image */}
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-black/10 rounded-full"
                    style={{
                      left: `${30 + Math.cos((i * Math.PI * 2) / 8) * 140}px`,
                      top: `${30 + Math.sin((i * Math.PI * 2) / 8) * 140}px`,
                    }}
                    animate={{
                      scale: [0.5, 1.5, 0.5],
                      opacity: [0.2, 0.6, 0.2],
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 4 + i * 0.2,
                      repeat: Infinity,
                      delay: i * 0.3,
                    }}
                  />
                ))}
                
                <motion.img
                  src={sahilImage}
                  alt="Sahil - Professional Barber"
                  className="w-72 h-72 rounded-full object-cover border-4 border-white shadow-lg relative z-10"
                  whileHover={{
                    scale: 1.02,
                    filter: "brightness(1.1) contrast(1.1)"
                  }}
                  transition={{ duration: 0.4 }}
                />
                
                {/* Animated border glow */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-red-500/40"
                  animate={{
                    scale: [1, 1.05, 1],
                    opacity: [0.4, 0.8, 0.4],
                    boxShadow: [
                      "0 0 0px #ef4444",
                      "0 0 20px #ef4444",
                      "0 0 0px #ef4444"
                    ]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </motion.div>
              
              <motion.div
                animate={{ 
                  y: [0, -15, 0],
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                whileHover={{
                  scale: 1.2,
                  rotate: 180,
                  boxShadow: "0 0 30px rgba(0,0,0,0.3)"
                }}
                className="absolute -bottom-4 -right-4 bg-gradient-to-br from-black via-gray-800 to-black text-white w-20 h-20 rounded-full flex items-center justify-center shadow-2xl cursor-pointer"
              >
                <Scissors size={28} className="text-white" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
