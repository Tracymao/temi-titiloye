"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

import type { Project } from "@/types/project";
import { ProjectImage } from "./project-image";
import { ProjectContent } from "./project-content";
import { ProjectSpotlight } from "./project-spotlight";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(0, {
    stiffness: 180,
    damping: 20,
  });

  const rotateY = useSpring(0, {
    stiffness: 180,
    damping: 20,
  });

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    mouseX.set(x);
    mouseY.set(y);

    const rotateAmount = 8;

    rotateX.set(
      ((y - rect.height / 2) / rect.height) * -rotateAmount
    );

    rotateY.set(
      ((x - rect.width / 2) / rect.width) * rotateAmount
    );
  }

  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.article
      ref={cardRef}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1200,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-white/5
        p-8
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-violet-500/40
        hover:shadow-[0_30px_90px_rgba(139,92,246,.22)]
        will-change-transform
        touch-auto
      "
    >
      <ProjectSpotlight
        mouseX={mouseX}
        mouseY={mouseY}
      />

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          rounded-3xl
          bg-[linear-gradient(135deg,rgba(139,92,246,.35),transparent_35%,transparent_65%,rgba(168,85,247,.35))]
          opacity-0
          p-[1px]
          transition-opacity
          duration-500
          group-hover:opacity-100
          [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)]
        "
      />

      <ProjectImage project={project} />

      <ProjectContent project={project} />
    </motion.article>
  );
}