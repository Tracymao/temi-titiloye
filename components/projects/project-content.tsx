import type { Project } from "@/types/project";
import { ProjectTags } from "./project-tags";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Props = {
  project: Project;
};

export function ProjectContent({
  project,
}: Props) {
  return (
    <>
      <h3 className="mt-8 text-2xl font-semibold text-white transition-colors group-hover:text-violet-300">
        {project.title}
      </h3>

      <p className="mt-4 leading-8 text-slate-400">
        {project.description_head_p}
      </p>

      <p className="mt-4 leading-8 text-slate-400">
        {project.description_body_p}
      </p>

      <p className="mt-4 leading-8 text-slate-400">
        {project.description_head_s}
      </p>

      <p className="mt-4 leading-8 text-slate-400">
        {project.description_body_s}
      </p>

      <p className="mt-4 leading-8 text-slate-400">
        {project.description_head_i}
      </p>

      <p className="mt-4 leading-8 text-slate-400">
        {project.description_body_i}
      </p>

      <ProjectTags
        technologies={project.technologies}
      />

      <div className="mt-8 flex items-center gap-6">

        <Link
          href={project.live ?? "#"}
          className="group/link flex items-center gap-2 text-violet-300 transition hover:text-violet-200"
        >
          Live Demo
          <ArrowUpRight
            className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
            size={18}
          />
        </Link>

        <Link
          href={project.github ?? "#"}
          className="group/link flex items-center gap-2 text-slate-400 transition hover:text-white"
        >
          GitHub
        <ArrowUpRight
             size={18}
            className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
        />
        </Link>

      </div>
    </>
  );
}