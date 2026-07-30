"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function HeroImage() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.8,
        delay: 0.5,
      }}
      className="relative flex justify-center lg:w-[42%]"
    >
      {/* Soft violet glow */}
      <div className="absolute inset-0 rounded-[2rem] bg-violet-500/20 blur-3xl" />

      {/* Portrait card */}
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_0_80px_rgba(139,92,246,0.15)]">
        <Image
          src="/images/profile.jpg"
          alt="Temi Titiloye"
          width={520}
          height={680}
          priority
          className="h-auto w-full object-cover"
        />
      </div>
    </motion.div>
  );
}