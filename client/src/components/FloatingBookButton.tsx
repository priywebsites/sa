import { motion } from "framer-motion";
import { Phone } from "lucide-react";

export default function FloatingBookButton() {
  return (
    <motion.a
      href="tel:249-875-9597"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 bg-black text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg hover:bg-gray-800 transition-all duration-300 z-40"
      style={{
        animation: "float 3s ease-in-out infinite",
      }}
    >
      <Phone size={24} />
    </motion.a>
  );
}
