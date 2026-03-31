"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Team", href: "/team" },
  { name: "Legacy", href: "/legacy" },
  { name: "Gallery", href: "/gallery" },
  { name: "Events", href: "/events" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      backgroundColor: 'var(--bg-primary)',
      borderBottom: '1px solid var(--border)',
      transition: 'background-color 0.3s ease'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '70px'
      }}>
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Image src="/gfg logo.png" alt="GFG Logo" width={40} height={40} />
          <span style={{ fontWeight: 700, fontSize: '1.2rem', fontFamily: 'Space Grotesk' }}>
            GFG <span style={{ color: 'var(--gfg-green)' }}>PIEMR</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'none' }} className="desktop-nav">
          <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none', alignItems: 'center' }}>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    style={{
                      color: isActive ? 'var(--gfg-green)' : 'var(--text-primary)',
                      fontWeight: isActive ? 600 : 500,
                      transition: 'color 0.3s ease'
                    }}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
            <li style={{ marginLeft: '1rem' }}>
              <ThemeToggle />
            </li>
          </ul>
        </div>

        {/* Mobile Nav Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }} className="mobile-nav-toggle">
          <div className="mobile-only">
            <ThemeToggle />
          </div>
          <button 
            className="mobile-only"
            onClick={() => setIsOpen(!isOpen)} 
            style={{ color: 'var(--text-primary)' }}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{
              overflow: 'hidden',
              backgroundColor: 'var(--bg-secondary)',
              borderBottom: '1px solid var(--border)',
            }}
            className="mobile-only"
          >
            <ul style={{ display: 'flex', flexDirection: 'column', padding: '1.5rem', gap: '1.5rem', listStyle: 'none' }}>
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    style={{
                      display: 'block',
                      fontSize: '1.2rem',
                      fontWeight: pathname === link.href ? 600 : 500,
                      color: pathname === link.href ? 'var(--gfg-green)' : 'var(--text-primary)',
                    }}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        @media (min-width: 768px) {
          .desktop-nav { display: block !important; }
          .mobile-only { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
