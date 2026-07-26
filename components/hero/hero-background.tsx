import { motion } from "framer-motion";

import { fadeIn } from "@/lib/animations";

import { AnimatedGrid } from "@/components/hero/animated-grid";
import { FloatingOrbs } from "@/components/hero/floating-orbs";
import { MouseGlow } from "@/components/hero/mouse-glow";

export function HeroBackground() {
  return (
    // <motion.div
    //     variants={fadeIn}
    //     initial="hidden"
    //     animate="visible"
    //     className="absolute inset-0">
    <div
      aria-hidden="true"
       className="absolute inset-0 overflow-hidden"
     > 
      {/* Base gradient */}
      <div className="absolute inset-0 bg-[#08080B]" />

      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-950/40 via-transparent to-indigo-900/20" />

      <AnimatedGrid />

      <FloatingOrbs />

      <MouseGlow />

      {/* Subtle vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(0,0,0,.55))]" />
    {/* </motion.div> */}
    </div>
  );
}