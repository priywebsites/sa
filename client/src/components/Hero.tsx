import { motion } from "framer-motion";
import { Phone, ChevronDown } from "lucide-react";

export default function Hero() {
  const scrollToWork = () => {
    const element = document.querySelector("#work");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Premium Gradient Background */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          className="w-full h-full bg-gradient-to-br from-black via-gray-900 to-black"
          animate={{
            background: [
              "linear-gradient(135deg, #000000 0%, #1f1f1f 50%, #000000 100%)",
              "linear-gradient(135deg, #1f1f1f 0%, #000000 50%, #1f1f1f 100%)",
              "linear-gradient(135deg, #000000 0%, #1f1f1f 50%, #000000 100%)",
            ]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/20" />
        
        {/* Animated particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h1
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
        >
          <motion.span
            animate={{ 
              textShadow: [
                "0 0 20px rgba(255,255,255,0.5)",
                "0 0 40px rgba(255,255,255,0.8)",
                "0 0 20px rgba(255,255,255,0.5)"
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Premium
          </motion.span>
          <motion.span 
            className="block bg-gradient-to-r from-white via-gray-300 to-white bg-clip-text text-transparent"
            animate={{ 
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
            }}
            transition={{ duration: 4, repeat: Infinity }}
            style={{ backgroundSize: "200% 200%" }}
          >
            Barber Services
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto"
        >
          Experience the art of precision cuts and premium grooming with Sahil's expert craftsmanship
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            href="tel:249-875-9597"
            whileHover={{ 
              scale: 1.1,
              boxShadow: "0 0 30px rgba(255,255,255,0.3)",
              background: "linear-gradient(45deg, #ffffff, #f0f0f0)"
            }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-black hover:bg-gray-100 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 inline-flex items-center justify-center gap-2 shadow-2xl"
            animate={{ 
              y: [0, -5, 0],
            }}
            transition={{ 
              y: { duration: 2, repeat: Infinity, ease: "easeInOut" }
            }}
          >
            <Phone size={20} />
            Book Appointment
          </motion.a>

          <motion.button
            onClick={scrollToWork}
            whileHover={{ 
              scale: 1.1,
              borderColor: "#ffffff",
              color: "#ffffff",
              boxShadow: "0 0 20px rgba(255,255,255,0.2)"
            }}
            whileTap={{ scale: 0.95 }}
            className="border-2 border-gray-400 text-gray-300 hover:border-white hover:text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300"
          >
            View My Work
          </motion.button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={32} className="text-gray-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
