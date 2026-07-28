"use client";

import { motion } from "framer-motion";
import { staggerContainer } from "@/lib/animations";

type Props = {
  children: React.ReactNode;
  className?: string;
};

export function Stagger({
  children,
  className,
}: Props) {
  return (
    <motion.div
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.2,
      }}
    >
      {children}
    </motion.div>
  );
}