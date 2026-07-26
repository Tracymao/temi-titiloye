import { motion } from "framer-motion";

import { fadeIn } from "@/lib/animations";


export function HeroBackground() {
  return (
    <>
      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="absolute inset-0">
          
        {/* Base */}
        <div className="absolute inset-0 bg-[#08080B]" />

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)
            `,
            backgroundSize: "72px 72px",
          }}
        />

       {/* Aurora */}
        <div className="absolute left-1/2 top-0 h-[900px] w-[900px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[180px]" />

          {/* Glow */}
        <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-fuchsia-500/10 blur-[140px]" />

        <div className="absolute bottom-0 left-0 h-[450px] w-[450px] rounded-full bg-blue-600/10 blur-[150px]" />

          {/* Bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#08080B]" />
      </motion.div>
    </>
  );
}

