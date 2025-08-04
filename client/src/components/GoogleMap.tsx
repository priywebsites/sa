
import { motion } from "framer-motion";

export default function GoogleMap() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-gradient-to-br from-gray-50 via-white to-gray-100 rounded-2xl p-8 hover-lift"
    >
      <h3 className="text-2xl font-bold text-black mb-6">Find Me on the Map</h3>
      <div className="w-full h-80 rounded-xl overflow-hidden shadow-lg">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2599.8838359673833!2d-97.19865242389!3d49.94382708169!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x52ea73ecb1dcf329%3A0x9e725b94f37a5571!2sHOTCUTS%20UNISEX%20SALON%20(%20MAPLES%20)!5e0!3m2!1sen!2sca!4v1700000000000!5m2!1sen!2sca"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="HOTCUTS UNISEX SALON Location"
        />
      </div>
      <div className="mt-4 text-center">
        <p className="text-gray-600 mb-3">HOTCUTS UNISEX SALON (MAPLES)</p>
        <motion.a
          href="https://www.google.com/maps/place/HOTCUTS+UNISEX+SALON+(+MAPLES+)/@49.9438271,-97.1986524,17z/data=!3m1!4b1!4m6!3m5!1s0x52ea73ecb1dcf329:0x9e725b94f37a5571!8m2!3d49.9438237!4d-97.1960775!16s%2Fg%2F11x6hpk5bj?entry=ttu&g_ep=EgoyMDI1MDczMC4wIKXMDSoASAFQAw%3D%3D"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-black text-white hover:bg-gray-800 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 inline-block"
        >
          Get Directions
        </motion.a>
      </div>
    </motion.div>
  );
}
