import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectCard } from "@/components/projects/project-card";
import { Reveal } from "@/components/animations/reveal";
import { projects } from "@/data/projects";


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

    {/* <Stagger className="mt-20 grid gap-8 lg:grid-cols-2">
  {projects.map((project) => (
    <Reveal
      key={project.title}
      direction="scale"
    >
      <ProjectCard project={project} />
    </Reveal>
  ))}
</Stagger> */}

            {projects.map((project) => (
           <ProjectCard
            key={project.title}
            project={project}
          />
        ))}
          </div>
        </Container>
      </Reveal>
    </section>
  );
}