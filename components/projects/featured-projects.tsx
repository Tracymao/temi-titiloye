import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectCard } from "@/components/projects/project-card";
import { Reveal } from "@/components/animations/reveal";
import { projects } from "@/data/projects";
import Link from "next/link";
import { ArrowRight } from "lucide-react";


export function FeaturedProjects() {
  return (
    <section id="projects" className="py-32">
      <Reveal direction="right">
        <Container>
          <SectionHeading
            eyebrow="Projects"
            title="Selected work."
          />

          <div className="mt-20 grid gap-8 lg:grid-cols-2">
            {projects
               .filter((project) => project.featured)
               .map((project) => (
                 <ProjectCard
                   key={project.slug}
                   project={project}
                 />
               ))}
          </div>

          <div className="mt-14 flex justify-center">
           <Link
             href="/projects"
             className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-slate-200 transition-all duration-300 hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-violet-300"
           >
             View All Projects
             <ArrowRight
               size={16}
               className="transition-transform duration-300 group-hover:translate-x-1"
             />
           </Link>
          </div>

            <p
              className="
                mx-auto
                mt-14
                max-w-3xl
                text-center
                text-sm
                leading-7
                text-slate-500
              "
            >
              Projects include a combination of
              <span className="text-violet-300">
                {" "}professional experience
              </span>,
              <span className="text-violet-300">
                {" "}portfolio projects
              </span>,
                and 
              <span className="text-violet-300">
                {" "}concept demonstrations
              </span>
                  {" "}designed to showcase practical approaches to modern
                  data engineering, cloud infrastructure, analytics engineering,
                  and AI solutions.
            </p>

        </Container>
      </Reveal>
    </section>
  );
}