"use client";

import { ReactNode, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type MagneticButtonProps = {
  children: ReactNode;
  strength?: number;
  radius?: number;
};

export function MagneticButton({
  children,
  strength = 0.25,
  radius = 100,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, {
    stiffness: 180,
    damping: 16,
    mass: 0.3,
    });

    const springY = useSpring(y, {
      stiffness: 180,
      damping: 16,
      mass: 0.3,
    });

  
    useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
        return;
    }
    function handleMouseMove(e: MouseEvent) {
        if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    const distance = Math.sqrt(
      distanceX * distanceX +
      distanceY * distanceY
    );

    if (distance < radius) {
      x.set(distanceX * strength);
      y.set(distanceY * strength);
    } else {
      x.set(0);
      y.set(0);
    }
  }

  window.addEventListener("mousemove", handleMouseMove);

  return () => {
    window.removeEventListener(
      "mousemove",
      handleMouseMove
    );
  };
}, [radius, strength, x, y]);
  
  return (
    <motion.div
      ref={ref}
      style={{
        x: springX,
        y: springY,
      }}
      whileHover={{
        scale: 1.05,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 18,
      }}
      
      //className="inline-flex"
      className="inline-block cursor-pointer"
    >
      {children}
    </motion.div>
  );
}