"use client";

import { Users, CalendarDays, Code2, Rocket } from "lucide-react";
import StatCard from "@/components/ui/StatCard";

export default function StatsSection() {
  const stats = [
    { title: "Active Members", value: 150, suffix: "+", icon: Users },
    { title: "Workshops Held", value: 12, suffix: "+", icon: Code2 },
    { title: "Hackathons & Events", value: 25, suffix: "+", icon: CalendarDays },
    { title: "Community Reach", value: 500, suffix: "+", icon: Rocket },
  ];

  return (
    <section style={{ 
      padding: "6rem 0", 
      backgroundColor: "var(--bg-secondary)", 
      borderTop: "1px solid var(--border)",
      borderBottom: "1px solid var(--border)",
      position: "relative"
    }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        width: '80%', height: '80%',
        background: 'radial-gradient(circle, var(--gfg-green-glow) 0%, transparent 60%)',
        filter: 'blur(100px)', zIndex: 0, opacity: 0.5
      }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--text-primary)", fontWeight: 700 }}>
            Our Impact in <span style={{ color: "var(--gfg-green)" }}>Numbers</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", marginTop: "1rem", maxWidth: "600px", marginInline: "auto" }}>
            We measure our success by the growth of our members. Join us to be part of the next big milestone.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "2rem"
        }}>
          {stats.map((stat, index) => (
            <StatCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
              suffix={stat.suffix}
              icon={stat.icon}
              delay={index * 0.15}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
