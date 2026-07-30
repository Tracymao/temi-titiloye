"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export function MouseGlow() {
  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);

  const x = useSpring(mouseX, {
    stiffness: 100,
    damping: 20,
  });

  const y = useSpring(mouseY, {
    stiffness: 100,
    damping: 20,
  });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX - 200);
      mouseY.set(e.clientY - 200);
    };

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="pointer-events-none absolute h-[400px] w-[400px] rounded-full"
      style={{
        x,
        y,
        background:
          "radial-gradient(circle, rgba(139,92,246,.18), transparent 70%)",
        filter: "blur(40px)",
      }}
    />
  );
}