"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export function CursorGlow() {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const x = useSpring(mouseX, {
    stiffness: 140,
    damping: 22,
  });

  const y = useSpring(mouseY, {
    stiffness: 140,
    damping: 22,
  });

 
  useEffect(() => {
    function handleMouseMove(e: MouseEvent) {
      mouseX.set(e.clientX - 175);
      mouseY.set(e.clientY - 175);
    }
  
    window.addEventListener("mousemove", handleMouseMove);
  
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);
  

  return (
    <motion.div
      style={{
        x,
        y,
      }}
      className="
      pointer-events-none
      fixed
      left-0
      top-0
      z-0
      h-[350px]
      w-[350px]
      rounded-full
      bg-gradient-to-r
    from-violet-500/25
    via-fuchsia-500/20
    to-cyan-400/15
      blur-[120px]
      "
    />
  );
}