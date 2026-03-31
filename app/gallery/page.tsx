"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import galleryDataFile from "@/data/gallery.json";
import GalleryCard from "@/components/ui/GalleryCard";
import Lightbox from "@/components/ui/Lightbox";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  // Extract categories dynamically
  const categories = ["All", ...Array.from(new Set(galleryDataFile.images.map(img => img.category)))];

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredImages = activeCategory === "All" 
    ? galleryDataFile.images 
    : galleryDataFile.images.filter(img => img.category === activeCategory);

  const handleOpenLightbox = (index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = "hidden"; // Lock scroll
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = "unset";
  };

  const handleNavigateLightbox = (newIndex: number) => {
    setLightboxIndex(newIndex);
  };

  return (
    <div style={{ backgroundColor: "var(--bg-primary)", minHeight: "100vh", paddingBottom: "6rem" }}>
      
      {/* 🚀 Page Header */}
      <section style={{ 
        padding: "6rem 0 4rem 0", textAlign: "center", backgroundColor: "var(--bg-secondary)",
        borderBottom: "1px solid var(--border)", position: "relative", overflow: "hidden"
      }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "var(--text-primary)", fontWeight: 700, fontFamily: "Space Grotesk", letterSpacing: "-1px" }}
          >
            Our <span style={{ color: "var(--gfg-green)" }}>Gallery</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            style={{ color: "var(--text-secondary)", fontSize: "1.2rem", marginTop: "1rem", maxWidth: "600px", marginInline: "auto" }}
          >
            A look back at the moments that define our chapter.
          </motion.p>
        </div>
      </section>

      {/* 🔮 Filter Tabs */}
      <section className="container" style={{ paddingTop: "4rem", paddingBottom: "2rem" }}>
        {mounted && (
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center", marginBottom: "3rem" }}>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                style={{
                  padding: "10px 24px", borderRadius: "30px", fontWeight: 600, fontSize: "0.95rem",
                  transition: "all 0.3s ease",
                  backgroundColor: activeCategory === category ? "var(--gfg-green)" : "var(--bg-secondary)",
                  color: activeCategory === category ? "#FFF" : "var(--text-primary)",
                  border: `1px solid ${activeCategory === category ? "var(--gfg-green)" : "var(--border)"}`,
                  cursor: "pointer"
                }}
                className={activeCategory === category ? "glow-shadow" : ""}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {/* 📸 Masonry / Auto-Fit Grid */}
        <motion.div 
          layout
          style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", 
            gap: "1.5rem" 
          }}
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3 }}
              >
                <GalleryCard 
                  {...image}
                  delay={index * 0.1}
                  onClick={() => handleOpenLightbox(index)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredImages.length === 0 && (
          <div style={{ textAlign: "center", padding: "4rem 0", color: "var(--text-secondary)" }}>
            <h3>No photos found for this category.</h3>
          </div>
        )}
      </section>

      {/* 🔍 Lightbox Overlay */}
      {lightboxIndex !== null && (
        <Lightbox 
          images={filteredImages}
          currentIndex={lightboxIndex}
          onClose={handleCloseLightbox}
          onNavigate={handleNavigateLightbox}
        />
      )}

    </div>
  );
}
