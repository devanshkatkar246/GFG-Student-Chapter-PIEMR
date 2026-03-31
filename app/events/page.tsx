"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import EventCard from "@/components/ui/EventCard";
import eventsDataFile from "@/data/events.json";

export default function EventsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeFormLink, setActiveFormLink] = useState("");
  const [activeEventTitle, setActiveEventTitle] = useState("");
  const [mounted, setMounted] = useState(false);

  // Extract categories dynamically
  const categories = ["All", ...Array.from(new Set(eventsDataFile.events.map(e => e.category)))];

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredEvents = activeCategory === "All" 
    ? eventsDataFile.events 
    : eventsDataFile.events.filter(e => e.category === activeCategory);

  const handleRegisterClick = (link: string, title: string) => {
    setActiveFormLink(link);
    setActiveEventTitle(title);
    setIsModalOpen(true);
    // Lock background scroll
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setActiveFormLink("");
      setActiveEventTitle("");
      document.body.style.overflow = "unset";
    }, 300);
  };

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
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "var(--text-primary)", fontWeight: 700, fontFamily: "Space Grotesk", letterSpacing: "-1px" }}
          >
            Discover <span style={{ color: "var(--gfg-green)" }}>Events</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            style={{ color: "var(--text-secondary)", fontSize: "1.2rem", marginTop: "1rem", maxWidth: "600px", marginInline: "auto" }}
          >
            Join our hackathons, workshops, and coding sessions to accelerate your tech journey.
          </motion.p>
        </div>
      </section>

      {/* 🔮 Filter Tabs */}
      <section className="container" style={{ paddingTop: "4rem", paddingBottom: "2rem" }}>
        {mounted && (
          <div style={{ 
            display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center", 
            marginBottom: "3rem" 
          }}>
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  style={{
                    padding: "10px 24px",
                    borderRadius: "30px",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    transition: "all 0.3s ease",
                    backgroundColor: isActive ? "var(--gfg-green)" : "var(--bg-secondary)",
                    color: isActive ? "#FFF" : "var(--text-primary)",
                    border: `1px solid ${isActive ? "var(--gfg-green)" : "var(--border)"}`,
                    cursor: "pointer"
                  }}
                  className={isActive ? "glow-shadow" : ""}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        {/* 🎫 Dynamic Grid */}
        <motion.div 
          layout
          style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", 
            gap: "2.5rem" 
          }}
        >
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((event, index) => (
              <motion.div
                key={event.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <EventCard 
                  {...event}
                  delay={index * 0.1}
                  onRegisterClick={handleRegisterClick}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredEvents.length === 0 && (
          <div style={{ textAlign: "center", padding: "4rem 0", color: "var(--text-secondary)" }}>
            <h3>No events found for this category.</h3>
          </div>
        )}
      </section>

      {/* 🎟️ Full Screen Registration Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: "rgba(0,0,0,0.8)",
              backdropFilter: "blur(8px)",
              zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center",
              padding: "1rem"
            }}
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              style={{
                backgroundColor: "var(--bg-card)", border: "1px solid var(--border)",
                borderRadius: "24px", width: "100%", maxWidth: "800px", height: "90vh",
                display: "flex", flexDirection: "column", overflow: "hidden",
                boxShadow: "0 20px 60px rgba(0,0,0,0.4)"
              }}
              onClick={(e) => e.stopPropagation()} // Prevent close when clicking inside
            >
              <div style={{ 
                padding: "1.5rem 2rem", borderBottom: "1px solid var(--border)",
                display: "flex", justifyContent: "space-between", alignItems: "center",
                backgroundColor: "var(--bg-secondary)"
              }}>
                <div>
                  <h3 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--text-primary)", fontFamily: "Space Grotesk" }}>Register</h3>
                  <p style={{ color: "var(--gfg-green)", fontWeight: 600, fontSize: "0.9rem" }}>{activeEventTitle}</p>
                </div>
                <button 
                  onClick={closeModal}
                  style={{ 
                    padding: "8px", borderRadius: "50%", backgroundColor: "var(--bg-primary)",
                    border: "1px solid var(--border)", color: "var(--text-primary)",
                    display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer"
                  }}
                >
                  <X size={20} />
                </button>
              </div>

              {/* Iframe Container */}
              <div style={{ flex: 1, backgroundColor: "var(--bg-primary)", width: "100%", position: "relative" }}>
                 <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", color: "var(--text-secondary)" }}>
                   Loading Registration Form...
                 </div>
                 <iframe 
                   src={activeFormLink} 
                   width="100%" 
                   height="100%" 
                   frameBorder="0" 
                   marginHeight={0} 
                   marginWidth={0}
                   title="Event Registration Form"
                   style={{ position: "relative", zIndex: 1 }}
                 >Loading…</iframe>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
