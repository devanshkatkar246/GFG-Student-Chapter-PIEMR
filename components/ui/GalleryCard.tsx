"use client";

import { motion } from "framer-motion";
import { Maximize2 } from "lucide-react";

interface GalleryCardProps {
  id: string;
  src: string;
  alt: string;
  category: string;
  delay?: number;
  onClick: () => void;
}

export default function GalleryCard({ src, alt, category, delay = 0, onClick }: GalleryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      whileHover="hover"
      onClick={onClick}
      style={{
        position: "relative",
        borderRadius: "16px",
        overflow: "hidden",
        cursor: "pointer",
        aspectRatio: "4/3", // A nice stable aspect ratio for the grid
        boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        backgroundColor: "var(--bg-card)"
      }}
      className="glow-shadow"
    >
      {/* Background Image using native img to keep styling simple (next/image needs width/height) */}
      <motion.img 
        src={src} 
        alt={alt}
        loading="lazy"
        variants={{
          hover: { scale: 1.1 }
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block"
        }}
      />

      {/* Hover Overlay */}
      <motion.div
        variants={{
          hover: { opacity: 1 }
        }}
        initial={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "1.5rem"
        }}
      >
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
           <div style={{
             backgroundColor: "rgba(255,255,255,0.2)", backdropFilter: "blur(4px)",
             color: "#FFF", width: "40px", height: "40px", borderRadius: "50%",
             display: "flex", alignItems: "center", justifyContent: "center"
           }}>
             <Maximize2 size={20} />
           </div>
        </div>

        <div>
          <span style={{ 
            color: "var(--gfg-green)", fontWeight: 600, fontSize: "0.85rem", textTransform: "uppercase", 
            letterSpacing: "1px", display: "block", marginBottom: "0.25rem" 
          }}>
            {category}
          </span>
          <p style={{ color: "#FFF", fontWeight: 500, margin: 0 }}>{alt}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
