"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Linkedin, Github, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface MemberCardProps {
  name: string;
  role: string;
  image: string;
  intro?: string;
  linkedin?: string;
  github?: string;
  highlight?: boolean;
  delay?: number;
}

export default function MemberCard({ name, role, image, intro, linkedin, github, highlight = false, delay = 0 }: MemberCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
    if (!isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay }}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          backgroundColor: highlight ? "var(--bg-card)" : "var(--bg-secondary)",
          border: `1px solid ${highlight ? "var(--gfg-green)" : "var(--border)"}`,
          borderRadius: "24px",
          padding: "2.5rem 1.5rem",
          position: "relative",
          boxShadow: highlight ? "0 10px 40px var(--gfg-green-glow)" : "0 5px 20px rgba(0,0,0,0.02)",
          height: "100%",
          textAlign: "center",
          width: "100%",
          zIndex: isHovered ? 50 : 1
        }}
        className={highlight ? "glow-shadow" : ""}
      >
        {/* Decorative gradient behind photo */}
        <div style={{
          position: "absolute",
          top: 0, left: 0, right: 0,
          height: "35%",
          background: highlight ? "linear-gradient(180deg, var(--gfg-green-glow) 0%, transparent 100%)" : "transparent",
          zIndex: 0,
          borderRadius: "24px 24px 0 0"
        }} />

        {/* Avatar Container for Interaction */}
        <div 
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={toggleModal}
          style={{
            width: highlight ? "150px" : "130px",
            height: highlight ? "150px" : "130px",
            borderRadius: "50%",
            position: "relative",
            marginBottom: "1.5rem",
            border: `3px solid ${highlight ? "var(--gfg-green)" : "var(--border)"}`,
            backgroundColor: "var(--bg-primary)",
            zIndex: 2,
            padding: "4px",
            cursor: "pointer"
          }}
        >
          <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden", position: "relative" }}>
            <motion.div
              animate={{ scale: isHovered ? 1.1 : 1 }}
              transition={{ duration: 0.4 }}
              style={{ width: "100%", height: "100%", position: "relative" }}
            >
              <Image 
                src={image} 
                alt={name} 
                fill 
                style={{ objectFit: "cover" }} 
                sizes="(max-width: 150px) 100vw, 150px"
              />
            </motion.div>
          </div>

          {/* Desktop Hover POPUP CARD */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: -10, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.9 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                style={{
                  position: "absolute",
                  bottom: "110%", // Higher gap
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "220px",
                  backgroundColor: "var(--bg-card)",
                  border: "1px solid var(--gfg-green)",
                  borderRadius: "20px",
                  padding: "1.5rem",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.4), 0 0 20px var(--gfg-green-glow)",
                  zIndex: 100,
                  pointerEvents: "auto", // Allow clicking icons
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "0.75rem"
                }}
                className="desktop-only"
              >
                {/* Bridge to prevent mouse leave jitter */}
                <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, height: '20px' }} />
                
                <div style={{ width: "100px", height: "100px", borderRadius: "50%", overflow: "hidden", border: "2px solid var(--gfg-green)", position: "relative" }}>
                   <Image src={image} alt={name} fill style={{ objectFit: "cover" }} />
                </div>
                <div style={{ textAlign: "center" }}>
                   <h4 style={{ color: "var(--text-primary)", fontWeight: 700, fontSize: "1.1rem" }}>{name}</h4>
                   <p style={{ color: "var(--gfg-green)", fontWeight: 600, fontSize: "0.85rem", marginTop: "2px" }}>{role}</p>
                </div>
                <div style={{ display: "flex", gap: "1rem", marginTop: "0.5rem" }}>
                   {linkedin && (
                     <a href={linkedin} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-secondary)", transition: "color 0.2s" }} className="hover-link">
                       <Linkedin size={20} />
                     </a>
                   )}
                   {github && (
                     <a href={github} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-secondary)", transition: "color 0.2s" }} className="hover-link">
                       <Github size={20} />
                     </a>
                   )}
                </div>
                {/* Visual arrow indicator */}
                <div style={{ 
                  position: "absolute", top: "100%", left: "50%", transform: "translateX(-50%)",
                  width: 0, height: 0, borderLeft: "10px solid transparent", borderRight: "10px solid transparent",
                  borderTop: "10px solid var(--gfg-green)"
                }} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Details */}
        <div style={{ flex: 1, zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
          <h3 style={{ 
            fontSize: highlight ? "1.6rem" : "1.25rem", 
            fontWeight: 700, 
            color: "var(--text-primary)", 
            fontFamily: "Space Grotesk",
            lineHeight: 1.2
          }}>
            {name}
          </h3>
          
          <p style={{ 
            color: highlight ? "var(--gfg-green)" : "var(--text-secondary)", 
            fontWeight: 600, 
            marginTop: "0.5rem",
            fontSize: highlight ? "0.95rem" : "0.875rem",
            letterSpacing: "0.5px"
          }}>
            {role}
          </p>

          {intro && (
            <p style={{
              color: "var(--text-secondary)",
              marginTop: "1.25rem",
              fontSize: "0.95rem",
              lineHeight: 1.6,
              maxWidth: "280px"
            }}>
              {intro}
            </p>
          )}
        </div>
      </motion.div>

      {/* Mobile/Click Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed", inset: 0,
              backgroundColor: "rgba(0,0,0,0.9)",
              backdropFilter: "blur(10px)",
              zIndex: 1000,
              display: "flex", alignItems: "center", justifyContent: "center",
              padding: "2rem"
            }}
            onClick={toggleModal}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: "var(--bg-card)",
                borderRadius: "32px",
                padding: "3rem",
                width: "100%",
                maxWidth: "450px",
                textAlign: "center",
                position: "relative",
                border: "1px solid var(--gfg-green)",
                boxShadow: "0 0 30px var(--gfg-green-glow)"
              }}
            >
              <button 
                onClick={toggleModal}
                style={{ position: "absolute", top: "1.5rem", right: "1.5rem", color: "var(--text-secondary)", backgroundColor: "transparent", border: "none", cursor: "pointer" }}
              >
                <X size={24} />
              </button>

              <div style={{
                width: "180px", height: "180px",
                borderRadius: "50%",
                overflow: "hidden",
                margin: "0 auto 2rem auto",
                border: "4px solid var(--gfg-green)",
                position: "relative"
              }}>
                <Image src={image} alt={name} fill style={{ objectFit: "cover" }} />
              </div>

              <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "var(--text-primary)", fontFamily: "Space Grotesk" }}>{name}</h2>
              <p style={{ color: "var(--gfg-green)", fontWeight: 600, marginTop: "0.5rem", fontSize: "1.1rem" }}>{role}</p>
              
              {intro && (
                <p style={{ color: "var(--text-secondary)", marginTop: "1.5rem", lineHeight: 1.6 }}>{intro}</p>
              )}

              <div style={{ display: "flex", gap: "2rem", justifyContent: "center", marginTop: "2.5rem" }}>
                {linkedin && (
                  <a href={linkedin} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-primary)" }}>
                    <Linkedin size={32} />
                  </a>
                )}
                {github && (
                  <a href={github} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-primary)" }}>
                    <Github size={32} />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        @media (max-width: 768px) {
          .desktop-only { display: none !important; }
        }
      `}</style>
    </>
  );
}
