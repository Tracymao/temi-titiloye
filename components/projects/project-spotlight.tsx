"use client";

import { motion, MotionValue, useMotionTemplate } from "framer-motion";

type Props = {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
};

export function ProjectSpotlight({
  mouseX,
  mouseY,
}: Props) {
  const background = useMotionTemplate`
    radial-gradient(
      280px circle at ${mouseX}px ${mouseY}px,
      rgba(139,92,246,.18),
      transparent 75%
    )
  `;

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 rounded-3xl"
      style={{ background }}
    />
  );
}