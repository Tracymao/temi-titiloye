"use client";

import { motion } from "framer-motion";

export function AnimatedGrid() {
  return (
    <motion.div
      className="absolute inset-0 opacity-[0.08]"
      animate={{
        backgroundPosition: [
          "0px 0px",
          "80px 80px",
        ],
      }}
      transition={{
        repeat: Infinity,
        duration: 18,
        ease: "linear",
      }}
      style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)
        `,
        backgroundSize: "80px 80px",
      }}
    />
  );
}