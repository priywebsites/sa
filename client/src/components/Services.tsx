import { motion } from "framer-motion";
import { Scissors, Ruler, User, BeerOff, Zap, Plus, Phone } from "lucide-react";

const services = [
  {
    icon: Scissors,
    title: "Fades",
    description: "Professional fade cuts with seamless blending and precision styling",
  },
  {
    icon: Ruler,
    title: "Line Ups",
    description: "Sharp, clean line ups for that perfect finished look",
  },
  {
    icon: User,
    title: "Men's Haircut",
    description: "Classic and modern haircuts tailored to your style",
  },
  {
    icon: BeerOff,
    title: "Beard Trim",
    description: "Expert beard shaping and trimming for the perfect look",
  },
  {
    icon: Zap,
    title: "Skin Fade",
    description: "Ultra-smooth skin fades with professional precision",
  },
  {
    icon: Plus,
    title: "...And More",
    description: "Additional premium services to complete your grooming experience",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-black/5 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, 30, 0],
              y: [0, -30, 0],
              opacity: [0.1, 0.3, 0.1],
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
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-6 holographic-text magnetic-hover"
            whileHover={{
              scale: 1.05,
              textShadow: "0 0 20px rgba(0,0,0,0.3)"
            }}
            animate={{ 
              textShadow: [
                "0 0 0px rgba(0,0,0,0.1)",
                "0 5px 15px rgba(0,0,0,0.3)",
                "0 0 0px rgba(0,0,0,0.1)"
              ]
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            Premium Services
          </motion.h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experience precision craftsmanship with our comprehensive range of professional grooming services
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.15,
                type: "spring",
                stiffness: 100
              }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                rotateY: 5,
                boxShadow: "0 25px 50px rgba(0,0,0,0.2)"
              }}
              className="bg-white rounded-3xl p-8 text-center shadow-xl relative overflow-hidden group cursor-pointer"
            >
              {/* Premium glow effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-black/5 via-transparent to-black/5 opacity-0 group-hover:opacity-100"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6 }}
              />
              
              <motion.div 
                className="w-20 h-20 bg-gradient-to-br from-red-500 to-red-700 rounded-full flex items-center justify-center mx-auto mb-6 relative z-10"
                whileHover={{ 
                  rotate: 360,
                  scale: 1.1,
                  boxShadow: "0 0 30px #ef4444"
                }}
                transition={{ duration: 0.6 }}
                animate={{
                  filter: [
                    "drop-shadow(0 0 0px #ef4444)",
                    "drop-shadow(0 0 10px #ef4444)",
                    "drop-shadow(0 0 0px #ef4444)"
                  ]
                }}
              >
                <service.icon size={28} className="text-white" />
              </motion.div>
              
              <h3 className="text-xl font-bold text-black mb-4 relative z-10">{service.title}</h3>
              <p className="text-gray-600 mb-6 relative z-10">{service.description}</p>
              
              <motion.a
                href="tel:249-875-9597"
                whileHover={{ 
                  scale: 1.1,
                  boxShadow: "0 0 25px rgba(239,68,68,0.4)"
                }}
                whileTap={{ scale: 0.95 }}
                className="bg-black text-red-500 hover:bg-gray-800 hover:text-red-400 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 inline-flex items-center gap-2 relative z-10"
                animate={{
                  textShadow: [
                    "0 0 0px #ef4444",
                    "0 0 10px #ef4444",
                    "0 0 0px #ef4444"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Phone size={16} className="text-red-500" />
                Book Now
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
