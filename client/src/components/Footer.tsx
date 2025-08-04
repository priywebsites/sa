import { motion } from "framer-motion";
import { Instagram, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold mb-4">Sahil Hot Cuts</h3>
          <p className="text-gray-400 mb-6">Premium Barber Services in Winnipeg, Manitoba</p>

          <div className="flex justify-center space-x-6 mb-8">
            <motion.a
              href="https://www.instagram.com/sahil_hotcuts/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-400 hover:text-white transition-colors text-2xl"
            >
              <Instagram size={28} />
            </motion.a>
            <motion.a
              href="tel:249-875-9597"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-400 hover:text-white transition-colors text-2xl"
            >
              <Phone size={28} />
            </motion.a>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-500 text-sm">© 2024 Sahil Hot Cuts. All rights reserved.</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
