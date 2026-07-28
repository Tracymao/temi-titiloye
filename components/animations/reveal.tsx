"use client";

import { motion } from "framer-motion";
import {fadeUp, fadeLeft, fadeRight, scaleIn,} from "@/lib/animations";

// const OFFSET = 40;

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left" | "right" | "scale";
};

export function Reveal({
  children,
  delay = 0,
  className,
  direction = "up",
}: RevealProps) {

const variants = {
    up: fadeUp,
    left: fadeLeft,
    right: fadeRight,
    scale: scaleIn,

  // const initial = {
  // opacity: 0,
  // y: direction === "up" ? OFFSET : 0,
  // x:
  //   direction === "left"
  //     ? -OFFSET
  //     : direction === "right"
  //     ? OFFSET
  //     : 0,
};
  return (
    <motion.div

    className={className}
      variants={variants[direction]}
      initial="hidden"
      whileInView="visible"

      // className={className}
      // initial={initial}
      // whileInView={{
      //  opacity: 1,
      //  x: 0,
      //  y: 0,
      // }}
      viewport={{
        once: true,
        amount: 0.25,
      }}
      transition={{
        duration: 0.8,
        delay,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
}