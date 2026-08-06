"use client";

import { motion } from "framer-motion";


type Props = {
  title: string;
  children: React.ReactNode;
};

export function ProjectSection({
  title,
  children,
}: Props) {
  return (
    <motion.section
      className="mt-1"
      initial={{
        opacity: 0,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.6,
      }}
    >
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <motion.div
             animate={{
               scale: [1, 1.25, 1],
               opacity: [0.8, 1, 0.8],
             }}
             transition={{
               duration: 2.5,
               repeat: Infinity,
               ease: "easeInOut",
             }}
             className="h-2.5 w-2.5 rounded-full bg-violet-500 shadow-[0_0_12px_rgba(139,92,246,.8)]"
            />
          <div className="h-px w-10 bg-violet-500/50" />
        </div>

        <h2 className="text-3xl font-bold text-white">
          {title}
        </h2>
      </div>

      <div className="mt-2 leading-8 text-slate-300">
        {children}
      </div>
    </motion.section>
  );
}