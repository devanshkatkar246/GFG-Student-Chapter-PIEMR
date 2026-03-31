"use client";

import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import Button from "./Button";

interface EventCardProps {
  title: string;
  date: string;
  description: string;
  image?: string;
  formLink: string;
  category?: string;
  delay?: number;
  onRegisterClick?: (link: string, title: string) => void;
}

export default function EventCard({ 
  title, date, description, formLink, category, delay = 0, onRegisterClick 
}: EventCardProps) {
  
  const handleRegister = (e: React.MouseEvent) => {
    if (onRegisterClick) {
      e.preventDefault();
      onRegisterClick(formLink, title);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -8 }}
      style={{
        backgroundColor: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "20px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
        position: "relative"
      }}
      className="glow-shadow"
    >
      {/* Category Badge */}
      {category && (
        <div style={{
          position: "absolute",
          top: "1rem", right: "1rem", zIndex: 10,
          backgroundColor: "rgba(0,0,0,0.6)",
          backdropFilter: "blur(4px)",
          color: "white", padding: "4px 12px",
          borderRadius: "20px", fontSize: "0.8rem",
          fontWeight: 600, border: "1px solid rgba(255,255,255,0.2)"
        }}>
          {category}
        </div>
      )}

      {/* Placeholder Image Graphic */}
      <div style={{
        height: "200px",
        background: "linear-gradient(135deg, var(--bg-secondary) 0%, var(--border) 100%)",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderBottom: "1px solid var(--border)"
      }}>
        <div style={{ 
          width: "60px", height: "60px", 
          borderRadius: "50%", 
          backgroundColor: "var(--gfg-green-glow)",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "var(--gfg-green)"
        }}>
          <Calendar size={28} />
        </div>
      </div>

      <div style={{ padding: "2rem", display: "flex", flexDirection: "column", flex: 1, gap: "1rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--gfg-green)", fontSize: "0.9rem", fontWeight: 600 }}>
          <Calendar size={16} />
          <span>{date}</span>
        </div>
        
        <h3 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--text-primary)", fontFamily: "Space Grotesk" }}>
          {title}
        </h3>
        
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.6, flex: 1 }}>
          {description}
        </p>

        <div style={{ marginTop: "1rem" }}>
          {onRegisterClick ? (
            <Button variant="outline" onClick={handleRegister} style={{ width: "100%", justifyContent: "space-between" }}>
              Register Now <ArrowRight size={18} />
            </Button>
          ) : (
            <Button variant="outline" href={formLink} style={{ width: "100%", justifyContent: "space-between" }}>
              Register Now <ArrowRight size={18} />
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
