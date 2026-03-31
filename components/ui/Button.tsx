import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  href?: string;
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  target?: string;
}

export default function Button({
  variant = "primary",
  href,
  size = "md",
  children,
  ...props
}: ButtonProps) {
  const baseStyle = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "8px",
    fontWeight: 600,
    fontFamily: "var(--font-inter), sans-serif",
    transition: "all 0.3s ease",
    cursor: "pointer",
  };

  const sizes = {
    sm: { padding: "8px 16px", fontSize: "0.875rem" },
    md: { padding: "12px 24px", fontSize: "1rem" },
    lg: { padding: "16px 32px", fontSize: "1.125rem" },
  };

  const variants = {
    primary: {
      backgroundColor: "var(--gfg-green)",
      color: "#FFFFFF",
      border: "1px solid var(--gfg-green)",
    },
    outline: {
      backgroundColor: "transparent",
      color: "var(--text-primary)",
      border: "1px solid var(--border)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--text-primary)",
      border: "1px solid transparent",
    },
  };

  const style = { ...baseStyle, ...sizes[size], ...variants[variant] };

  if (href) {
    const isExternal = href.startsWith("http");
    return (
      <Link 
        href={href} 
        style={{ textDecoration: "none" }}
        target={props.target}
        rel={props.target === "_blank" ? "noopener noreferrer" : undefined}
      >
        <motion.span
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{ ...style, display: "inline-flex" }}
          className={variant === "primary" ? "glow-shadow" : ""}
        >
          {children}
        </motion.span>
      </Link>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      style={style}
      className={variant === "primary" ? "glow-shadow" : ""}
      {...(props as any)}
    >
      {children}
    </motion.button>
  );
}
