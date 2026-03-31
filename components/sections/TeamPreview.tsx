"use client";

import { motion } from "framer-motion";
import MemberCard from "@/components/ui/MemberCard";
import Button from "@/components/ui/Button";

// Dynamic data object extracted from poster
const teamData = {
  lead: {
    name: "Hritik Jaiswal",
    role: "Lead",
    image: "/hritik.png",
    linkedin: "#", // Add real link later
    github: "#"
  },
  core: [
    {
      name: "Rishabh Kushwah",
      role: "Co Lead",
      image: "/rishabhkush.png",
    },
    {
      name: "Shivya Tiwari",
      role: "PR & Outreach Head",
      image: "/Shivya Tiwari.png",
    },
    {
      name: "Satwik Misra",
      role: "Design & Branding Head",
      image: "/Satwik.jpg",
    }
  ]
};

export default function TeamPreview() {
  return (
    <section style={{ padding: "8rem 0", backgroundColor: "var(--bg-secondary)", borderTop: "1px solid var(--border)" }}>
      <div className="container" style={{ position: "relative" }}>
        
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", marginBottom: "1rem" }}>
              <span style={{ width: "30px", height: "2px", backgroundColor: "var(--gfg-green)" }} />
              <span style={{ color: "var(--gfg-green)", fontWeight: 600, letterSpacing: "1px", textTransform: "uppercase" }}>
                Meet the minds
              </span>
              <span style={{ width: "30px", height: "2px", backgroundColor: "var(--gfg-green)" }} />
            </div>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--text-primary)", fontWeight: 700, lineHeight: 1.2 }}>
              Our <span style={{ color: "var(--gfg-green)" }}>Team</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", marginTop: "1rem", maxWidth: "600px", marginInline: "auto" }}>
              The passionate leaders who make things happen behind the scenes.
            </p>
          </motion.div>
        </div>

        {/* Layout: Lead & Co-Lead (Balanced but Hierarchical) */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", 
          gap: "3rem",
          maxWidth: "1000px",
          margin: "0 auto",
          alignItems: "stretch"
        }}>
          {/* Big Highlighted Card for Lead */}
          <MemberCard 
            name={teamData.lead.name}
            role={teamData.lead.role}
            image={teamData.lead.image}
            linkedin={teamData.lead.linkedin}
            github={teamData.lead.github}
            highlight={true}
            delay={0.1}
          />

          {/* Sibling Card for Co-Lead (Highlight but with Co-Lead data) */}
          <MemberCard 
            name={teamData.core[0].name}
            role={teamData.core[0].role}
            image={teamData.core[0].image}
            highlight={true}
            delay={0.2}
          />
        </div>

        {/* CTA Button to Full Team Page */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          style={{ textAlign: "center", marginTop: "4rem" }}
        >
          <Button variant="outline" size="lg" href="/team">
            View Full Team
          </Button>
        </motion.div>

      </div>
    </section>
  );
}
