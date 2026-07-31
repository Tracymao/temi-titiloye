"use client";

import { ReactNode, useEffect } from "react";
import Lenis from "@studio-freight/lenis";

type SmoothScrollProps = {
  children: ReactNode;
};

export function SmoothScroll({
  children,
}: SmoothScrollProps) {
  useEffect(() => {
  const lenis = new Lenis({
    duration: 0.4,
    smoothWheel: true,
    wheelMultiplier: 1.1,
    touchMultiplier: 1.15,
  });

  function raf(time: number) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);

  return () => {
    lenis.destroy();
  };
}, []);

  return <>{children}</>;
}