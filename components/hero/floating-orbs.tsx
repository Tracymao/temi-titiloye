"use client";

import { motion } from "framer-motion";

const orbs = [
  {
    size: 320,
    top: "12%",
    left: "8%",
    color: "#8b5cf6",
    duration: 18,
  },
  {
    size: 260,
    top: "60%",
    right: "12%",
    color: "#6366f1",
    duration: 22,
  },
  {
    size: 180,
    bottom: "10%",
    left: "40%",
    color: "#c084fc",
    duration: 20,
  },
];

export function FloatingOrbs() {
  return (
    <>
      {orbs.map((orb, index) => (
        <motion.div
          key={index}
          className="absolute rounded-full blur-[120px]"
          style={{
            width: orb.size,
            height: orb.size,
            background: orb.color,
            top: orb.top,
            left: orb.left,
            right: orb.right,
            bottom: orb.bottom,
            opacity: 0.22,
          }}
          animate={{
            x: [-20, 20, -20],
            y: [-15, 20, -15],
            scale: [1, 1.08, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: orb.duration,
            ease: "easeInOut",
          }}
        />
      ))}
    </>
  );
}