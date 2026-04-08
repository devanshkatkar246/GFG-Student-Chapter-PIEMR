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

        {/* Right: Modern Tech Visual */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          style={{ 
            position: "relative", 
            width: "100%", 
            height: "500px", 
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Abstract Glowing Background */}
          <div style={{
            position: "absolute", inset: "10%",
            background: "radial-gradient(circle at center, var(--gfg-green-glow) 0%, transparent 70%)",
            opacity: 0.5,
            filter: "blur(40px)",
            zIndex: 0
          }} />

          {/* Floating Glassmorphic Terminal Card */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{
              position: "relative",
              width: "400px",
              height: "280px",
              backgroundColor: "rgba(10, 15, 10, 0.7)",
              backdropFilter: "blur(12px)",
              borderRadius: "16px",
              border: "1px solid rgba(46, 204, 113, 0.2)",
              padding: "1.5rem",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
              zIndex: 2,
              overflow: "hidden"
            }}
          >
            {/* Terminal Header */}
            <div style={{ display: "flex", gap: "8px", marginBottom: "1.5rem" }}>
              <div style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#ff5f56" }} />
              <div style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#ffbd2e" }} />
              <div style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#27c93f" }} />
              <div style={{ marginLeft: "auto", fontSize: "0.75rem", color: "var(--text-secondary)", fontFamily: "monospace" }}>bash — 80x24</div>
            </div>

            {/* Code Content */}
            <pre style={{ 
              fontFamily: "'Fira Code', monospace", 
              fontSize: "0.9rem", 
              color: "var(--text-primary)",
              lineHeight: 1.6
            }}>
              <span style={{ color: "var(--gfg-green)" }}>const</span> <span style={{ color: "#74b9ff" }}>chapter</span> = {"{"} <br />
              &nbsp;&nbsp;<span style={{ color: "#a29bfe" }}>name:</span> <span style={{ color: "#fab1a0" }}>'GFG PIEMR'</span>, <br />
              &nbsp;&nbsp;<span style={{ color: "#a29bfe" }}>mission:</span> <span style={{ color: "#fab1a0" }}>'Innovation'</span>, <br />
              &nbsp;&nbsp;<span style={{ color: "#a29bfe" }}>status:</span> <span style={{ color: "#fab1a0" }}>'Active'</span> <br />
              {"}"}; <br />
              <br />
              <span style={{ color: "var(--gfg-green)" }}>chapter</span>.<span style={{ color: "#fdcb6e" }}>deploy</span>();
            </pre>
            
            {/* Decorative Grid Pattern inside card */}
            <div style={{
              position: "absolute", top: 0, right: 0, bottom: 0, left: 0,
              backgroundImage: "radial-gradient(var(--gfg-green) 1px, transparent 0)",
              backgroundSize: "20px 20px",
              opacity: 0.05,
              pointerEvents: "none"
            }} />
          </motion.div>

          {/* Blurred Glow behind terminal */}
          <div style={{
            position: "absolute",
            width: "300px", height: "300px",
            background: "var(--gfg-green)",
            borderRadius: "50%",
            filter: "blur(100px)",
            opacity: 0.15,
            zIndex: 1
          }} />

          {/* Auxiliary Floating Elements */}
          <motion.div
            animate={{ x: [0, 10, 0], y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            style={{
              position: "absolute", top: "15%", right: "15%",
              width: "60px", height: "60px",
              backgroundColor: "rgba(46, 204, 113, 0.1)",
              borderRadius: "12px",
              border: "1px solid rgba(46, 204, 113, 0.3)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "var(--gfg-green)",
              zIndex: 3
            }}
          >
            <Code size={24} />
          </motion.div>

          <motion.div
            animate={{ x: [0, -15, 0], y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{
              position: "absolute", bottom: "20%", left: "10%",
              width: "80px", height: "80px",
              backgroundColor: "rgba(46, 204, 113, 0.05)",
              borderRadius: "50%",
              border: "1px solid rgba(46, 204, 113, 0.2)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "var(--gfg-green)",
              zIndex: 3
            }}
          >
            <Zap size={32} />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
