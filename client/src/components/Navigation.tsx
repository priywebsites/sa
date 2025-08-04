import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#work", label: "My Work" },
    { href: "#reviews", label: "Reviews" },
    { href: "#contact", label: "Find Me" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "bg-gradient-to-r from-white/90 via-white/95 to-white/90 backdrop-blur-xl shadow-2xl" : "bg-gradient-to-r from-white/85 via-white/90 to-white/85 backdrop-blur-xl"
      } border-b border-gray-200/50`}
      style={{
        background: isScrolled 
          ? "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(248,250,252,0.98) 50%, rgba(255,255,255,0.95) 100%)"
          : "linear-gradient(135deg, rgba(255,255,255,0.90) 0%, rgba(248,250,252,0.95) 50%, rgba(255,255,255,0.90) 100%)",
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        boxShadow: isScrolled 
          ? "0 8px 32px rgba(0,0,0,0.1), 0 2px 16px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.8)"
          : "0 4px 16px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.6)"
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-shrink-0"
          >
            <h1 className="text-xl font-bold text-black">
              Sahil{" "}
              <motion.span
                className="text-red-500"
                animate={{ 
                  textShadow: [
                    "0 0 0px #ef4444",
                    "0 0 10px #ef4444",
                    "0 0 20px #ef4444",
                    "0 0 10px #ef4444",
                    "0 0 0px #ef4444"
                  ]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                Hot
              </motion.span>{" "}
              Cuts
            </h1>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className="text-gray-700 hover:text-black transition-colors px-3 py-2 text-sm font-medium"
                >
                  {item.label}
                </button>
              ))}
              <a
                href="tel:249-875-9597"
                className="bg-black text-white hover:bg-gray-800 px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 inline-flex items-center gap-2"
              >
                <Phone size={16} />
                Book Now
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-black focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-gray-100"
            >
              <div className="px-2 pt-2 pb-3 space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => scrollToSection(item.href)}
                    className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-black transition-colors w-full text-left"
                  >
                    {item.label}
                  </button>
                ))}
                <a
                  href="tel:249-875-9597"
                  className="block mx-3 mt-4 bg-black text-white text-center py-3 rounded-full font-medium"
                >
                  Book Now
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
