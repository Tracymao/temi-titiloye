import { Container } from "@/components/shared/container";
import { HeroButtons } from "@components/hero/hero-buttons";
import { ScrollIndicator } from "@components/hero/scroll-indicator";

import { motion } from "framer-motion";

import {
  fadeUp,
  staggerContainer,
  revealLine,
} from "@/lib/animations";

export function HeroContent() {
  return (
    <Container className="relative z-10">
      <div className="flex min-h-screen items-center pt-24">
        <div className="max-w-5xl">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.35em] text-violet-400">
=========
        <motion.div
          className="max-w-4xl"
          variants={staggerContainer}
          initial="hidden"
          animate="visible">
          <motion.p variants={fadeUp}
            className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-violet-400">
=======
        <div className="max-w-5xl">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.35em] text-violet-400">
>>>>>>> 5b35ef7b4c8a67939dbef5b054120bfcacd7905e
            Data Engineer · Cloud · Analytics · AI
          </motion.p>
          
          {/* <motion.h1 variants={fadeUp}
            className="font-heading text-5xl font-bold leading-tight text-white md:text-7xl lg:text-8xl">
            Temi
            <span className="block bg-gradient-to-r from-white via-violet-300 to-violet-500 bg-clip-text text-transparent">
              Titiloye
            </span>
          </motion.h1> */}
          
          <motion.h1
            className="font-heading text-5xl font-bold leading-tight text-white md:text-7xl lg:text-8xl">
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
            className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
            {/* Building the invisible systems behind extraordinary products. */}
            Designing scalable data platforms that transform complex data into reliable insights for modern businesses.
          </motion.p>
          
          <motion.p variants={fadeUp}
            className="mt-6 max-w-2xl text-slate-400">
            {/* I design and build resilient data platforms that transform raw information into trusted insights—helping organizations make faster, smarter decisions. */}
            I build cloud-native data solutions, engineer reliable pipelines, and create analytics platforms that help organizations make smarter decisions.
          </motion.p>
          
<<<<<<< HEAD
          <motion.div variants={fadeUp}>
            <HeroButtons />
          </motion.div>
        </motion.div>
>>>>>>>>> Temporary merge branch 2
      </div>

      <motion.div variants={fadeUp}>
        <ScrollIndicator />
      </motion.div>
    </Container>
  );
}