import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface LightboxProps {
  isOpen: boolean;
  imageSrc: string;
  onClose: () => void;
}

export default function Lightbox() {
  const [isOpen, setIsOpen] = useState(false);
  const [imageSrc, setImageSrc] = useState("");

  useEffect(() => {
    const handleOpenLightbox = (event: CustomEvent) => {
      setImageSrc(event.detail.src);
      setIsOpen(true);
      document.body.style.overflow = "hidden";
    };

    const handleCloseLightbox = () => {
      setIsOpen(false);
      document.body.style.overflow = "auto";
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleCloseLightbox();
      }
    };

    // Create custom event listener for opening lightbox
    window.addEventListener("openLightbox" as any, handleOpenLightbox);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("openLightbox" as any, handleOpenLightbox);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, []);

  const handleBackdropClick = (event: React.MouseEvent) => {
    if (event.target === event.currentTarget) {
      setIsOpen(false);
      document.body.style.overflow = "auto";
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    document.body.style.overflow = "auto";
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={handleBackdropClick}
        >
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-white text-3xl z-10 hover:text-gray-300 transition-colors"
          >
            <X size={32} />
          </button>

          <motion.img
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            src={imageSrc}
            alt="Gallery Image"
            className="max-w-full max-h-full object-contain"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
