import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectCard } from "@/components/projects/project-card";
import { Reveal } from "@/components/animations/reveal";

const projects = [
  {
    title: "Modern Data Platform",
    description:
      "Cloud-native data engineering platform designed for scalable analytics and reporting.",
    tags: ["Python", "Azure", "SQL"],
  },
  {
    title: "AI Insights Dashboard",
    description:
      "Interactive analytics dashboard powered by machine learning and business intelligence.",
    tags: ["Power BI", "Python", "AI"],
  },
];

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
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </Container>
      </Reveal>
    </section>
  );
}