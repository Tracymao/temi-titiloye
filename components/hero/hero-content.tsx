import { Container } from "@/components/shared/container";
import { HeroButtons } from "@/components/hero/hero-buttons";
import { ScrollIndicator } from "@/components/hero/scroll-indicator";
import { HeroImage } from "@/components/hero/hero-image";

import { motion } from "framer-motion";

import { fadeUp, staggerContainer, revealLine, } from "@/lib/animations";

export function HeroContent() {
  return (
   <Container className="relative z-10">
      <div className="flex min-h-screen flex-col items-center gap-16 pt-24 lg:flex-row lg:justify-between lg:gap-12">
          {/* LEFT: TEXT */}
          <motion.div
            className="max-w-4xl"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            >
            <motion.p variants={fadeUp}
              className="hero-eyebrow mb-4 text-sm font-medium uppercase tracking-[0.3em] text-violet-400">

              Data Engineer · Cloud · Analytics · AI
            </motion.p>

            <motion.h1
              className="hero-title font-heading text-5xl font-bold leading-tight text-white md:text-7xl lg:text-8xl">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  variants={revealLine}
                  custom={0}
                >
                  Temi
                </motion.span>
              </span>

              <span className="block overflow-hidden bg-gradient-to-r from-white via-violet-300 to-violet-500 bg-clip-text text-transparent">
                <motion.span
                  className="block"
                  variants={revealLine}
                  custom={1}
                >
                  Titiloye
                </motion.span>
              </span>
            </motion.h1>

            <motion.p variants={fadeUp}
              className="hero-description mt-8 max-w-2xl text-lg leading-8 text-slate-300">
              {/* Building the invisible systems behind extraordinary products. */}
              Designing cloud-native data platforms that transform complex data into trusted business intelligence.
            </motion.p>
            
            <motion.p variants={fadeUp}
              className="hero-description mt-6 max-w-2xl text-slate-400">
              {/* I design and build resilient data platforms that transform raw information into trusted insights—helping organizations make faster, smarter decisions. */}
              I design and build scalable data platforms, engineer reliable pipelines, and deliver analytics solutions that help organisations make faster, smarter, and more confident decisions.
            </motion.p>
            


            <motion.div variants={fadeUp}>
              <HeroButtons />
            </motion.div>
          </motion.div>

          {/* RIGHT: IMAGE */}
          <HeroImage />

      </div>

        <motion.div variants={fadeUp}>
          <ScrollIndicator />
        </motion.div>
    </Container>
  );
}