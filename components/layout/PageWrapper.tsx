"use client";

import { motion } from "framer-motion";

export default function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      style={{
        flex: 1, // To push footer to bottom
        display: "flex",
        flexDirection: "column",
        width: "100%"
      }}
    >
      {children}
    </motion.main>
  );
}
