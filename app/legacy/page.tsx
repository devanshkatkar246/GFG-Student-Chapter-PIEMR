"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Maximize2, CalendarDays } from "lucide-react";
import Lightbox from "@/components/ui/Lightbox";
import legacyDataFile from "@/data/legacy.json";

export default function LegacyPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Transform legacy data to match Lightbox props if needed
  const lightboxImages = legacyDataFile.batches.map(batch => ({
    id: batch.id,
    src: batch.src,
    alt: `${batch.title} - ${batch.year}`,
    category: batch.year
  }));

  const handleOpenLightbox = (index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = "hidden";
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
        <div style={{
          position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
          width: '600px', height: '300px', background: 'radial-gradient(ellipse, var(--gfg-green-glow) 0%, transparent 70%)',
          filter: 'blur(80px)', zIndex: 0, opacity: 0.5
        }} />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "var(--text-primary)", fontWeight: 700, fontFamily: "Space Grotesk", letterSpacing: "-1px" }}
          >
            The <span style={{ color: "var(--gfg-green)" }}>Legacy</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            style={{ color: "var(--text-secondary)", fontSize: "1.2rem", marginTop: "1rem", maxWidth: "600px", marginInline: "auto" }}
          >
            Honoring the previous core teams who laid the foundation for GFG PIEMR.
          </motion.p>
        </div>
      </section>

      {/* 🖼️ Poster Grid */}
      <section className="container" style={{ paddingTop: "5rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "3rem" }}>
          {legacyDataFile.batches.map((batch, index) => (
            <motion.div
              key={batch.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              onClick={() => handleOpenLightbox(index)}
              style={{
                backgroundColor: "var(--bg-card)", border: "1px solid var(--border)",
                borderRadius: "24px", overflow: "hidden", cursor: "pointer",
                boxShadow: "0 10px 40px rgba(0,0,0,0.05)", position: "relative",
                display: "flex", flexDirection: "column"
              }}
              whileHover="hover"
              className="glow-shadow"
            >
              <div style={{ position: "relative", width: "100%", aspectRatio: "4/5", overflow: "hidden", backgroundColor: "var(--bg-secondary)" }}>
                <motion.img 
                  src={batch.src} 
                  alt={batch.alt}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  variants={{ hover: { scale: 1.05 } }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
                
                {/* Image Overlay on Hover */}
                <motion.div
                  initial={{ opacity: 0 }}
                  variants={{ hover: { opacity: 1 } }}
                  transition={{ duration: 0.3 }}
                  style={{
                    position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)",
                    display: "flex", alignItems: "center", justifyContent: "center"
                  }}
                >
                  <div style={{
                    backgroundColor: "rgba(255,255,255,0.2)", backdropFilter: "blur(4px)",
                    color: "#FFF", width: "60px", height: "60px", borderRadius: "50%",
                    display: "flex", alignItems: "center", justifyContent: "center"
                  }}>
                    <Maximize2 size={24} />
                  </div>
                </motion.div>
              </div>

              <div style={{ padding: "2rem", textAlign: "center", borderTop: "1px solid var(--border)" }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", backgroundColor: "var(--gfg-green-glow)", color: "var(--gfg-green)", padding: "6px 16px", borderRadius: "30px", fontSize: "0.9rem", fontWeight: 700, marginBottom: "1rem" }}>
                  <CalendarDays size={16} />
                  <span>Batch {batch.year}</span>
                </div>
                <h3 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--text-primary)", fontFamily: "Space Grotesk" }}>
                  {batch.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🔍 Lightbox Preview Overlay */}
      {lightboxIndex !== null && (
        <Lightbox 
          images={lightboxImages}
          currentIndex={lightboxIndex}
          onClose={handleCloseLightbox}
          onNavigate={handleNavigateLightbox}
        />
      )}

    </div>
  );
}
