import { motion } from "framer-motion";
import { Clock, MapPin, Phone, Instagram, Calendar } from "lucide-react";
import { useBusinessHours } from "@/hooks/useBusinessHours";
import GoogleMap from "@/components/GoogleMap";

const businessDays = [
  { name: "Monday", day: 1 },
  { name: "Tuesday", day: 2 },
  { name: "Wednesday", day: 3 },
  { name: "Thursday", day: 4 },
  { name: "Friday", day: 5 },
];

export default function Contact() {
  const { isOpen, currentStatus, getDayStatus } = useBusinessHours();

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-white via-gray-50 to-white relative overflow-hidden">
      {/* Premium animated background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-100/20 to-transparent"
          animate={{
            x: ['-100%', '100%', '-100%'],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-4 h-4 bg-black/5 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0.5, 1.2, 0.5],
              opacity: [0.1, 0.4, 0.1],
              rotate: [0, 360],
            }}
            transition={{
              duration: 8 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 4,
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
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">Find Me</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ready for your next premium cut? Check my availability and book your appointment
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Business Hours */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gray-50 rounded-2xl p-8 hover-lift"
          >
            <h3 className="text-2xl font-bold text-black mb-6 flex items-center">
              <Clock className="mr-3" />
              Business Hours
            </h3>

            <div className="space-y-4">
              {businessDays.map((day) => {
                const dayStatus = getDayStatus(day.day);
                return (
                  <div key={day.name} className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm">
                    <div className="flex items-center">
                      <Calendar className="text-gray-600 mr-3" size={18} />
                      <span className="font-medium text-black">{day.name}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-gray-600 mr-2">9:00 AM - 5:00 PM</span>
                      <span
                        className={`status-indicator w-3 h-3 rounded-full ${
                          dayStatus ? "bg-green-400" : "bg-red-400"
                        }`}
                      />
                    </div>
                  </div>
                );
              })}

              <div className="flex items-center justify-between p-4 bg-gray-100 rounded-xl">
                <div className="flex items-center">
                  <Calendar className="text-gray-400 mr-3" size={18} />
                  <span className="font-medium text-gray-500">Weekend</span>
                </div>
                <div className="flex items-center">
                  <span className="text-gray-400 mr-2">Closed</span>
                  <span className="w-3 h-3 bg-gray-400 rounded-full" />
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-black text-white rounded-xl text-center">
              <p className="text-sm mb-2">Current Status</p>
              <p className={`text-lg font-bold ${isOpen ? "text-green-400" : "text-red-400"}`}>
                {currentStatus}
              </p>
              <p className="text-sm opacity-75 mt-1">Winnipeg Time, Manitoba, Canada</p>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-gray-50 rounded-2xl p-8 hover-lift">
              <h3 className="text-2xl font-bold text-black mb-6 flex items-center">
                <MapPin className="mr-3" />
                Location
              </h3>
              <p className="text-gray-600 text-lg">Winnipeg, Manitoba, Canada</p>
            </div>

            <GoogleMap />

            <div className="bg-black text-white rounded-2xl p-8 hover-lift">
              <h3 className="text-2xl font-bold mb-6 flex items-center">
                <Phone className="mr-3" />
                Book Your Appointment
              </h3>
              <p className="text-gray-300 mb-6">Ready for a premium cut? Call now to schedule your appointment</p>
              <motion.a
                href="tel:249-875-9597"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-black hover:bg-gray-100 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 inline-flex items-center gap-2"
              >
                <Phone size={20} />
                249-875-9597
              </motion.a>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 hover-lift">
              <h3 className="text-2xl font-bold text-black mb-6 flex items-center">
                <Instagram className="mr-3" />
                Follow My Work
              </h3>
              <p className="text-gray-600 mb-6">Stay updated with my latest cuts and styles</p>
              <motion.a
                href="https://www.instagram.com/sahil_hotcuts/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 inline-flex items-center gap-2"
              >
                <Instagram size={20} />
                @sahil_hotcuts
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
