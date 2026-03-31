"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import MemberCard from "@/components/ui/MemberCard";
import { teamData } from "@/data/team";

export default function TeamPage() {
  return (
    <div style={{ backgroundColor: "var(--bg-primary)", minHeight: "100vh", paddingBottom: "6rem" }}>
      
      {/* 🚀 Page Header */}
      <section style={{ 
        padding: "6rem 0 4rem 0", 
        textAlign: "center",
        backgroundColor: "var(--bg-secondary)",
        borderBottom: "1px solid var(--border)",
        position: "relative",
        overflow: "hidden"
      }}>
        {/* Subtle Header Glow */}
        <div style={{
          position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
          width: '600px', height: '300px',
          background: 'radial-gradient(ellipse, var(--gfg-green-glow) 0%, transparent 70%)',
          filter: 'blur(80px)', zIndex: 0, opacity: 0.5
        }} />

        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ 
              fontSize: "clamp(2.5rem, 5vw, 4rem)", 
              color: "var(--text-primary)", 
              fontWeight: 700,
              fontFamily: "Space Grotesk",
              letterSpacing: "-1px"
            }}
          >
            Meet the <span style={{ color: "var(--gfg-green)" }}>Minds</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ color: "var(--text-secondary)", fontSize: "1.2rem", marginTop: "1rem", maxWidth: "600px", marginInline: "auto" }}
          >
            The passionate individuals who work tirelessly to bring you the best events, workshops, and coding culture.
          </motion.p>
        </div>
      </section>


      {/* 🌟 Section 1: Lead Selection */}
      <section className="container" style={{ padding: "6rem 1.5rem 3rem 1.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "4rem" }}>
          <h2 style={{ fontSize: "clamp(2rem, 3vw, 2.5rem)", color: "var(--text-primary)", fontFamily: "Space Grotesk", whiteSpace: "nowrap" }}>
            Chapter <span style={{ color: "var(--gfg-green)" }}>Leads</span>
          </h2>
          <div style={{ flex: 1, height: "1px", backgroundColor: "var(--border)" }} />
        </div>

        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", 
          gap: "3rem",
          maxWidth: "1000px",
          margin: "0 auto",
          alignItems: "stretch"
        }}>
          {/* Main Lead */}
          <MemberCard 
            name={teamData.lead.name}
            role={teamData.lead.role}
            image={teamData.lead.image}
            intro={teamData.lead.intro}
            linkedin={teamData.lead.linkedin}
            github={teamData.lead.github}
            highlight={true}
            delay={0.1}
          />
          
          {/* Co-Lead */}
          <MemberCard 
            name={teamData.coLead.name}
            role={teamData.coLead.role}
            image={teamData.coLead.image}
            linkedin={teamData.coLead.linkedin}
            github={teamData.coLead.github}
            highlight={true}
            delay={0.3}
          />
        </div>
      </section>

      {/* 🔮 Section 2: Core Team */}
      <section className="container" style={{ padding: "4rem 1.5rem 2rem 1.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "4rem" }}>
          <div style={{ flex: 1, height: "1px", backgroundColor: "var(--border)" }} />
          <h2 style={{ fontSize: "clamp(2rem, 3vw, 2.5rem)", color: "var(--text-primary)", fontFamily: "Space Grotesk", whiteSpace: "nowrap" }}>
            Core <span style={{ color: "var(--gfg-green)" }}>Team</span>
          </h2>
        </div>

        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", 
          gap: "2.5rem" 
        }}>
          {teamData.core.map((member, index) => (
            <MemberCard 
              key={member.name}
              {...member}
              delay={index * 0.1}
            />
          ))}
        </div>
      </section>

      {/* 🔹 Section 3: Core Members */}
      {teamData.coreMembers && (
        <section className="container" style={{ padding: "4rem 1.5rem 6rem 1.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "4rem" }}>
            <h2 style={{ fontSize: "clamp(2rem, 3vw, 2.5rem)", color: "var(--text-primary)", fontFamily: "Space Grotesk", whiteSpace: "nowrap" }}>
              Core <span style={{ color: "var(--gfg-green)" }}>Members</span>
            </h2>
            <div style={{ flex: 1, height: "1px", backgroundColor: "var(--border)" }} />
          </div>

          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", 
            gap: "2.5rem" 
          }}>
            {teamData.coreMembers.map((member, index) => (
              <MemberCard 
                key={member.name}
                {...member}
                delay={index * 0.1}
              />
            ))}
          </div>
        </section>
      )}


      {/* 📸 Section 4: Team Poster */}
      <section className="container" style={{ padding: "4rem 1.5rem" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2 style={{ fontSize: "2rem", color: "var(--text-primary)", fontFamily: "Space Grotesk" }}>
            The Full <span style={{ color: "var(--gfg-green)"}}>Force</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", marginTop: "0.5rem" }}>United to build better software.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="glow-shadow"
          style={{
            position: "relative",
            width: "100%",
            maxWidth: "1000px",
            margin: "0 auto",
            aspectRatio: "4/5", // Appropriate ratio for portrait posters
            borderRadius: "24px",
            overflow: "hidden",
            border: "1px solid var(--border)",
            backgroundColor: "var(--bg-secondary)"
          }}
        >
          {/* Faded overlay at bottom to look premium */}
          <div style={{
            position: "absolute",
            bottom: 0, left: 0, right: 0, height: "20%",
            background: "linear-gradient(to top, rgba(0,0,0,0.5), transparent)",
            zIndex: 1
          }} />

          {/* Fallback styling for image to properly cover varying size container */}
          <Image 
            src={teamData.posterString} 
            alt="GFG PIEMR Team Poster" 
            fill 
            style={{ objectFit: "cover", objectPosition: "center top" }}
          />
        </motion.div>
      </section>

    </div>
  );
}
