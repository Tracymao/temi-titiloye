"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ProgressBar() {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.2,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="
        fixed
        left-0
        top-0
        z-[100]
        h-[3px]
        w-full
        origin-left
        rounded-full
        bg-gradient-to-r
        from-violet-500
        via-fuchsia-500
        to-cyan-400
        shadow-[0_0_18px_rgba(139,92,246,.45)]
        "
    />
  );
}