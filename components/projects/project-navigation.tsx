import Link from "next/link";
import { Project } from "@/types/project";

type Props = {
  previous?: Project;
  next?: Project;
};

export function ProjectNavigation({
  previous,
  next,
}: Props) {
  return (
    <div className="mt-16 flex items-center justify-between border-t border-white/10 pt-10">

      {previous ? (
        <Link
          href={`/projects/${previous.slug}`}
          className="group"
        >
          <p className="text-sm text-slate-500">
            Explore Previous Project
          </p>

          <p className="mt-2 text-lg text-white transition group-hover:text-violet-400">
            ← {previous.title}
          </p>
        </Link>
      ) : (
        <Link
          href="/#projects"
          className="group"
        >
          <p className="text-sm text-slate-500">
            Back
          </p>

          <p className="mt-2 text-lg text-white transition group-hover:text-violet-400">
            ← All Projects
          </p>
        </Link>
      )}

      {next ? (
        <Link
          href={`/projects/${next.slug}`}
          className="group text-right"
        >
          <p className="text-sm text-slate-500">
            Explore Next Project
          </p>

          <p className="mt-2 text-lg text-white transition group-hover:text-violet-400">
            {next.title} →
          </p>
        </Link>
      ) : (
        <Link
          href="/#projects"
          className="group text-right"
        >
          <p className="text-sm text-slate-500">
            Back
          </p>

          <p className="mt-2 text-lg text-white transition group-hover:text-violet-400">
            All Projects →
          </p>
        </Link>
      )}

    </div>
  );
}