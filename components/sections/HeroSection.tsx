"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section style={{
      position: 'relative',
      minHeight: '90vh',
      display: 'flex',
      alignItems: 'center',
      overflow: 'hidden',
      padding: '4rem 0'
    }}>
      {/* Abstract Background Gradient Blob */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        right: '-10%',
        width: '50vw',
        height: '50vw',
        background: 'radial-gradient(circle, var(--gfg-green-glow) 0%, transparent 70%)',
        filter: 'blur(80px)',
        zIndex: -1,
        opacity: 0.6
      }} />

      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '4rem',
        alignItems: 'center'
      }}>
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', zIndex: 1 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            style={{
              padding: '8px 16px',
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border)',
              borderRadius: '20px',
              width: 'fit-content',
              color: 'var(--gfg-green)',
              fontWeight: 600,
              fontSize: '0.9rem'
            }}
          >
            🚀 Empowering Student Developers
          </motion.div>

          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
            lineHeight: 1.1,
            color: 'var(--text-primary)',
            letterSpacing: '-1px'
          }}>
            Code. Learn. <br />
            <span style={{ color: 'var(--gfg-green)' }}>Grow Together.</span>
          </h1>

          <p style={{
            fontSize: '1.2rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.6,
            maxWidth: '500px'
          }}>
            Join the official GeeksforGeeks Student Chapter at PIEMR.
            Build real-world projects, crack product-based companies, and become part of an elite coding community.
          </p>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap' }}>
            <Button size="lg" variant="primary" href="https://chat.whatsapp.com/HtVDsmXRAAZAPFvhA9O9uD" target="_blank">
              Join Community
            </Button>
            <Button size="lg" variant="outline" href="/events" target="_blank">
              Explore Events
            </Button>
          </div>
        </motion.div>

        {/* Visual Element - Floating Abstract Code/UI Blocks */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{ position: 'relative', height: '400px', width: '100%', perspective: '1000px' }}
        >
          {/* Main Card */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            style={{
              position: 'absolute',
              top: '10%',
              right: '10%',
              width: '80%',
              height: '80%',
              backgroundColor: 'var(--bg-card)',
              borderRadius: '24px',
              border: '1px solid var(--border)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              transform: 'rotateY(-15deg) rotateX(5deg)'
            }}
            className="glow-shadow"
          >
            <div style={{ display: 'flex', gap: '8px' }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FF5F56' }} />
              <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
              <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#27C93F' }} />
            </div>
            <div style={{ marginTop: '1rem', fontFamily: 'var(--font-jetbrains), monospace', color: 'var(--text-primary)', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--gfg-green)' }}>const</span> community = {"{"} <br />
              &nbsp;&nbsp;vision: <span style={{ color: '#58A6FF' }}>"Excellence"</span>,<br />
              &nbsp;&nbsp;college: <span style={{ color: '#58A6FF' }}>"PIEMR"</span>,<br />
              &nbsp;&nbsp;isAwesome: <span style={{ color: '#FF7B72' }}>true</span><br />
              {"}"};<br /><br />
              community.join();
            </div>
          </motion.div>

          {/* Floating Element 2 */}
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            style={{
              position: 'absolute',
              bottom: '0%',
              left: '0%',
              padding: '1rem 2rem',
              backgroundColor: 'var(--gfg-green)',
              color: 'white',
              borderRadius: '16px',
              fontWeight: 'bold',
              fontFamily: 'Space Grotesk',
              boxShadow: '0 10px 30px var(--gfg-green-glow)'
            }}
          >
            {"<Code />"}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
