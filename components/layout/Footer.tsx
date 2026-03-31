"use client";

import Link from "next/link";
import Image from "next/image";
import { Github, Instagram, Mail, Linkedin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      backgroundColor: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border)',
      marginTop: 'auto',
      padding: '4rem 0 2rem 0'
    }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '3rem',
        marginBottom: '3rem'
      }}>
        {/* Brand Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Image src="/gfg logo.png" alt="GFG Logo" width={40} height={40} />
            <span style={{ fontWeight: 700, fontSize: '1.2rem', fontFamily: 'Space Grotesk' }}>
              GFG <span style={{ color: 'var(--gfg-green)' }}>PIEMR</span>
            </span>
          </Link>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Empowering students to learn, code, and grow. GeeksforGeeks Student Chapter at PIEMR.
          </p>
        </div>

        {/* Quick Links */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h4 style={{ color: 'var(--text-primary)', fontFamily: 'Space Grotesk' }}>Quick Links</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <li><Link href="/team" style={{ color: 'var(--text-secondary)' }}>Our Team</Link></li>
            <li><Link href="/events" style={{ color: 'var(--text-secondary)' }}>Events</Link></li>
            <li><Link href="/gallery" style={{ color: 'var(--text-secondary)' }}>Gallery</Link></li>
            <li><Link href="/legacy" style={{ color: 'var(--text-secondary)' }}>Legacy</Link></li>
          </ul>
        </div>

        {/* Social Links */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h4 style={{ color: 'var(--text-primary)', fontFamily: 'Space Grotesk' }}>Connect With Us</h4>
          <div style={{ display: 'flex', gap: '1.25rem' }}>
            <a href="https://www.instagram.com/gfg_piemr/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }} className="footer-link">
              <Instagram size={24} />
            </a>
            <a href="https://www.linkedin.com/company/gfg-piemr-student-chapter/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }} className="footer-link">
              <Linkedin size={24} />
            </a>
            <a href="https://github.com/gfgpiemr" target="_blank" rel="noopener noreferrer" aria-label="GitHub" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }} className="footer-link">
              <Github size={24} />
            </a>
            <a href="mailto:gfgscpiemr@gmail.com" aria-label="Email" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }} className="footer-link">
              <Mail size={24} />
            </a>
          </div>
          <style jsx>{`
            .footer-link:hover { color: var(--gfg-green) !important; }
          `}</style>
        </div>
      </div>

      {/* Copyright */}
      <div className="container" style={{
        borderTop: '1px solid var(--border)',
        paddingTop: '2rem',
        textAlign: 'center',
        color: 'var(--text-secondary)'
      }}>
        <p>&copy; {currentYear} GFG Student Chapter PIEMR. All rights reserved.</p>
      </div>
    </footer>
  );
}
