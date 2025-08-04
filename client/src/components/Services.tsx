import { motion } from "framer-motion";
import { Scissors, Ruler, User, BeerOff, Zap, Plus } from "lucide-react";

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
    title: "BeerOff Trim",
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
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">Premium Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experience precision craftsmanship with our comprehensive range of professional grooming services
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="service-card bg-white rounded-2xl p-8 text-center shadow-lg hover-lift cursor-pointer"
            >
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
                <service.icon size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-black mb-4">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
