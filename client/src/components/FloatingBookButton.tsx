import { motion } from "framer-motion";
import { Phone } from "lucide-react";

export default function FloatingBookButton() {
  return (
    <motion.a
      href="tel:249-875-9597"
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 150 }}
      whileHover={{ 
        scale: 1.2,
        rotate: 5,
        boxShadow: "0 0 30px rgba(0,0,0,0.4), 0 0 60px rgba(0,0,0,0.2)"
      }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 bg-gradient-to-br from-black via-gray-800 to-black text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl z-40 floating-animation border-2 border-white/20"
    >
      <motion.div
        animate={{ 
          rotate: [0, 10, -10, 0],
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Phone size={24} />
      </motion.div>
      
      {/* Pulse effect */}
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-white/30"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </motion.a>
  );
}
