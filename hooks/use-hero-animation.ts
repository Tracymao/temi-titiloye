"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";

export function useHeroAnimation() {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      tl.from(".hero-eyebrow", {
        opacity: 0,
        y: 20,
        duration: 0.5,
      })
        .from(
          ".hero-title",
          {
            opacity: 0,
            y: 40,
            duration: 0.8,
          },
          "-=0.2"
        )
        .from(
          ".hero-description",
          {
            opacity: 0,
            y: 30,
            duration: 0.6,
          },
          "-=0.4"
        )
        .from(
          ".hero-buttons",
          {
            opacity: 0,
            y: 30,
            duration: 0.5,
          },
          "-=0.3"
        )
        .from(
          ".scroll-indicator",
          {
            opacity: 0,
            y: 15,
            duration: 0.4,
          },
          "-=0.2"
        );
    });

    return () => ctx.revert();
  }, []);
}