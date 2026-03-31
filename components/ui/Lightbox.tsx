"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect } from "react";

interface LightboxProps {
  images: { id: string; src: string; alt: string; category: string }[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export default function Lightbox({ images, currentIndex, onClose, onNavigate }: LightboxProps) {
  const currentImage = images[currentIndex];

  useEffect(() => {
    // Handle Esc key to close Lightbox
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  const handleNext = () => onNavigate((currentIndex + 1) % images.length);
  const handlePrev = () => onNavigate((currentIndex - 1 + images.length) % images.length);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        style={{
          position: "fixed", inset: 0,
          backgroundColor: "rgba(0,0,0,0.9)",
          backdropFilter: "blur(10px)",
          zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center"
        }}
        onClick={onClose}
      >
        {/* Top Bar for close */}
        <div style={{ position: "absolute", top: "2rem", right: "2rem", zIndex: 10 }}>
          <button 
            onClick={onClose}
            style={{ 
              color: "#FFF", backgroundColor: "rgba(255,255,255,0.1)",
              borderRadius: "50%", padding: "12px", border: "1px solid rgba(255,255,255,0.2)"
            }}
          >
            <X size={24} />
          </button>
        </div>

        {/* Left Arrow */}
        <button 
          onClick={(e) => { e.stopPropagation(); handlePrev(); }}
          style={{ position: "absolute", left: "2rem", color: "#FFF", zIndex: 10, padding: "20px" }}
        >
          <ChevronLeft size={48} />
        </button>

        {/* Main Image View */}
        <motion.div
          key={currentImage.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            position: "relative",
            width: "90%",
            maxWidth: "1000px",
            maxHeight: "80vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }}
        >
          <img 
            src={currentImage.src} 
            alt={currentImage.alt}
            style={{ 
              width: "100%", height: "auto", 
              maxHeight: "75vh", objectFit: "contain",
              borderRadius: "8px",
              boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)"
            }} 
          />
          <div style={{ 
            marginTop: "1.5rem", textAlign: "center", width: "100%", 
            backgroundColor: "rgba(0,0,0,0.5)", padding: "1rem", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.1)"
          }}>
            <span style={{ color: "var(--gfg-green)", fontWeight: 600, fontSize: "0.9rem", textTransform: "uppercase" }}>{currentImage.category}</span>
            <p style={{ color: "rgba(255,255,255,0.9)", fontSize: "1.1rem", marginTop: "0.5rem" }}>{currentImage.alt}</p>
          </div>
        </motion.div>

        {/* Right Arrow */}
        <button 
          onClick={(e) => { e.stopPropagation(); handleNext(); }}
          style={{ position: "absolute", right: "2rem", color: "#FFF", zIndex: 10, padding: "20px" }}
        >
          <ChevronRight size={48} />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
