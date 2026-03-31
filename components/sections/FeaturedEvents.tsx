"use client";

import { motion } from "framer-motion";
import EventCard from "@/components/ui/EventCard";
import Button from "@/components/ui/Button";

const eventsData = [
  {
    title: "100 Days of Code Bootcamp",
    date: "April 15, 2024",
    description: "Launch your coding journey with our intensive 100-day bootcamp covering DSA, Web Dev, and App Dev fundamentals.",
    formLink: "#"
  },
  {
    title: "Web3 & Blockchain Demystified",
    date: "May 2, 2024",
    description: "An expert-led session breaking down smart contracts, decentralized apps, and the future of internet technology.",
    formLink: "#"
  },
  {
    title: "Hack The Future: 24Hr Hackathon",
    date: "May 20, 2024",
    description: "Our flagship 24-hour hackathon. Build innovative solutions for real-world problems and win exciting prizes.",
    formLink: "#"
  }
];

export default function FeaturedEvents() {
  return (
    <section style={{ padding: "8rem 0", backgroundColor: "var(--bg-primary)" }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "4rem", flexWrap: "wrap", gap: "2rem" }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
              <span style={{ width: "30px", height: "2px", backgroundColor: "var(--gfg-green)" }} />
              <span style={{ color: "var(--gfg-green)", fontWeight: 600, letterSpacing: "1px", textTransform: "uppercase" }}>
                What's Happening
              </span>
            </div>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--text-primary)", fontWeight: 700, lineHeight: 1.2 }}>
              Featured <span style={{ color: "var(--gfg-green)" }}>Events</span>
            </h2>
          </motion.div>

          {/* Desktop "View All" Button */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ display: "flex", alignItems: "center" }}
            className="desktop-only"
          >
             <Button variant="ghost" href="/events" style={{ color: "var(--text-secondary)" }}>
               View All Events →
             </Button>
          </motion.div>
        </div>

        {/* Dynamic Event Grid */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", 
          gap: "2.5rem" 
        }}>
          {eventsData.map((event, index) => (
            <EventCard 
              key={index}
              title={event.title}
              date={event.date}
              description={event.description}
              formLink={event.formLink}
              delay={index * 0.2}
            />
          ))}
        </div>

        {/* Mobile "View All" Button mapped below grid */}
        <div className="mobile-only" style={{ marginTop: "3rem", textAlign: "center" }}>
          <Button variant="outline" href="/events" size="lg" style={{ width: "100%" }}>
            View All Events →
          </Button>
        </div>

        {/* Quick responsive styles for button hiding */}
        <style jsx>{`
          @media (max-width: 768px) {
            .desktop-only { display: none !important; }
          }
          @media (min-width: 769px) {
            .mobile-only { display: none !important; }
          }
        `}</style>
      </div>
    </section>
  );
}
