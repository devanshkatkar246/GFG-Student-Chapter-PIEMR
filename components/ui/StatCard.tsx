"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView, animate } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number;
  suffix?: string;
  icon: LucideIcon;
  delay?: number;
}

export default function StatCard({ title, value, suffix = "", icon: Icon, delay = 0 }: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration: 2,
        delay: delay,
        ease: "easeOut",
        onUpdate(v) {
          setCurrentValue(Math.floor(v));
        }
      });
      return () => controls.stop();
    }
  }, [isInView, value, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -5, scale: 1.02 }}
      style={{
        backgroundColor: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "16px",
        padding: "2rem 1.5rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        gap: "1rem",
        boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
      }}
      className="glow-shadow"
    >
      <div style={{
        padding: "1rem",
        backgroundColor: "var(--bg-secondary)",
        borderRadius: "50%",
        color: "var(--gfg-green)",
      }}>
        <Icon size={32} />
      </div>

      <div>
        <h3 style={{
          fontSize: "2.5rem",
          fontWeight: 700,
          color: "var(--text-primary)",
          fontFamily: "Space Grotesk",
          lineHeight: 1.2
        }}>
          {currentValue}{suffix}
        </h3>
        <p style={{
          fontSize: "1rem",
          color: "var(--text-secondary)",
          fontWeight: 500,
          marginTop: "0.25rem"
        }}>
          {title}
        </p>
      </div>
    </motion.div>
  );
}
