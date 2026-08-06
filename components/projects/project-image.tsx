import Image from "next/image";
import type { Project } from "@/types/project";

type ProjectImageProps = {
  project: Project;
};

export function ProjectImage({ project }: ProjectImageProps) {
  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl">
      <Image
        src={project.image}
        alt={project.title}
        width={1400}
        height={900}
        loading="lazy"
        sizes="(max-width:1024px) 100vw, 50vw"
        //fill
        className="
        object-cover
        transition-all
        duration-700
        group-hover:scale-110
        group-hover:-translate-y-2"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
    </div>
  );
}