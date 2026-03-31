"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

interface CTASectionProps {
  title?: string;
  description?: string;
  primaryBtnText?: string;
  primaryBtnLink?: string;
  secondaryBtnText?: string;
  secondaryBtnLink?: string;
}

export default function CTASection({
  title = "Join the GFG Community at PIEMR",
  description = "Ready to take your coding skills to the next level? Connect with like-minded peers, build amazing projects, and unlock your true potential.",
  primaryBtnText = "Join Community",
  primaryBtnLink = "https://chat.whatsapp.com/HtVDsmXRAAZAPFvhA9O9uD",
  secondaryBtnText = "Explore Events",
  secondaryBtnLink = "/events"
}: CTASectionProps) {
  return (
    <section style={{
      padding: "8rem 0",
      backgroundColor: "var(--bg-primary)",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Background Decorative Glow */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '100%', height: '100%',
        maxWidth: '800px',
        background: 'radial-gradient(circle, var(--gfg-green-glow) 0%, transparent 70%)',
        filter: 'blur(80px)',
        zIndex: 0,
        opacity: 0.6
      }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          style={{
            backgroundColor: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "24px",
            padding: "5rem 2rem",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1.5rem",
            boxShadow: "0 20px 40px rgba(0,0,0,0.05)",
            maxWidth: "900px",
            margin: "0 auto"
          }}
          className="glow-shadow"
        >
          <h2 style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            color: "var(--text-primary)",
            fontWeight: 700,
            lineHeight: 1.2,
            fontFamily: "Space Grotesk"
          }}>
            {title.split('GFG').map((part, i, arr) => (
              <span key={i}>
                {part}
                {i !== arr.length - 1 && <span style={{ color: "var(--gfg-green)" }}>GFG</span>}
              </span>
            ))}
          </h2>

          <p style={{
            color: "var(--text-secondary)",
            fontSize: "1.2rem",
            maxWidth: "600px",
            lineHeight: 1.6
          }}>
            {description}
          </p>

          <div style={{
            display: "flex",
            gap: "1rem",
            marginTop: "1.5rem",
            flexWrap: "wrap",
            justifyContent: "center"
          }}>
            <Button size="lg" variant="primary" href={primaryBtnLink} target="_blank">
              {primaryBtnText}
            </Button>
            {secondaryBtnText && secondaryBtnLink && (
              <Button size="lg" variant="outline" href={secondaryBtnLink}>
                {secondaryBtnText}
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
