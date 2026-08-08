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
        {/* <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link
            href="./project-page"
            className="group/link flex items-center gap-2 text-violet-300 transition hover:text-violet-200"
          >
            View All Projects
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/button:translate-x-1" />
          </Link>
        </div> */}

          <div className="mt-20 grid gap-8 lg:grid-cols-2">
                {projects.map((project) => (
           <ProjectCard
            key={project.title}
            project={project}
          />
        ))}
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