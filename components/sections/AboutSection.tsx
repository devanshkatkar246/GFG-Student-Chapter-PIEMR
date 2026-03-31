"use client";

import { motion } from "framer-motion";
import { Code, Users, Zap } from "lucide-react";
import Image from "next/image";

export default function AboutSection() {
  const features = [
    {
      icon: <Code size={24} />,
      title: "Coding & Development",
      description: "Hands-on projects, DSA sessions, and hackathons."
    },
    {
      icon: <Zap size={24} />,
      title: "Workshops & Seminars",
      description: "Learn from industry experts and senior alumni."
    },
    {
      icon: <Users size={24} />,
      title: "Community Growth",
      description: "A strong network of developers helping each other."
    }
  ];

  return (
    <section style={{ padding: "6rem 0", backgroundColor: "var(--bg-primary)", position: "relative" }}>
      <div className="container" style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "4rem",
        alignItems: "center"
      }}>
        {/* Left: Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <span style={{ width: "30px", height: "2px", backgroundColor: "var(--gfg-green)" }} />
            <span style={{ color: "var(--gfg-green)", fontWeight: 600, letterSpacing: "1px", textTransform: "uppercase" }}>
              Who We Are
            </span>
          </div>

          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: 1.2, color: "var(--text-primary)" }}>
            Building the Top <br />
            <span style={{ color: "var(--gfg-green)" }}>Tech Talent</span> at PIEMR
          </h2>

          <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", lineHeight: 1.7 }}>
            The GeeksforGeeks Student Chapter at PIEMR is a community-driven club 
            dedicated to cultivating a coding culture. We bridge the gap between 
            academic learning and industry-level software development.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginTop: "1rem" }}>
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}
              >
                <div style={{ 
                  color: "var(--gfg-green)", 
                  backgroundColor: "var(--bg-secondary)", 
                  padding: "12px", 
                  borderRadius: "12px" 
                }}>
                  {feature.icon}
                </div>
                <div>
                  <h4 style={{ color: "var(--text-primary)", fontWeight: 600, fontSize: "1.1rem" }}>{feature.title}</h4>
                  <p style={{ color: "var(--text-secondary)", marginTop: "4px" }}>{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right: Visual / Lead Feature */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          style={{ 
            position: "relative", 
            width: "100%", 
            height: "500px", 
            borderRadius: "32px", 
            overflow: "hidden",
            backgroundColor: "var(--bg-secondary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid var(--border)"
          }}
          className="glow-shadow"
        >
          {/* Subtle Background pattern/glow */}
          <div style={{
            position: "absolute", inset: 0,
            background: "radial-gradient(circle at center, var(--gfg-green-glow) 0%, transparent 70%)",
            opacity: 0.4,
            zIndex: 0
          }} />

          {/* Centered Lead Image in a circular frame */}
          <div style={{
            position: "relative",
            width: "280px",
            height: "280px",
            borderRadius: "50%",
            border: "4px solid var(--gfg-green)",
            padding: "8px",
            zIndex: 1,
            backgroundColor: "var(--bg-primary)"
          }}>
            <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden", position: "relative" }}>
              <Image 
                src="/hritik.png" 
                alt="GFG PIEMR Lead" 
                fill 
                style={{ objectFit: "cover" }} 
              />
            </div>
          </div>

          {/* Bottom labeling */}
          <div style={{
            position: "absolute",
            bottom: "2rem",
            left: "50%",
            transform: "translateX(-50%)",
            textAlign: "center",
            zIndex: 2
          }}>
            <h4 style={{ color: "var(--text-primary)", fontWeight: 700, fontSize: "1.25rem" }}>Hritik Jaiswal</h4>
            <p style={{ color: "var(--gfg-green)", fontWeight: 600, textTransform: "uppercase", fontSize: "0.85rem", letterSpacing: "1px", marginTop: "4px" }}>Chapter Lead</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
