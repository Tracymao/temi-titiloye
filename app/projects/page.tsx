import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectCard } from "@/components/projects/project-card";
import { Reveal } from "@/components/animations/reveal";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#08080B] py-32">
      <Container>
        {/* Back to homepage */}
        <Reveal>
          <Link
            href="/#projects"
            className="mb-12 inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-violet-300"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </Reveal>

        {/* Page heading */}
        <Reveal>
          <SectionHeading
            eyebrow="Portfolio"
            title="All Projects"
            description="A collection of professional work, portfolio projects, and concept demonstrations exploring data engineering, cloud platforms, analytics, and AI."
          />
        </Reveal>

        {/* All projects */}
        <div className="mt-20 grid gap-8 lg:grid-cols-2">
          {projects.map((project) => (
            <Reveal key={project.slug}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Container>
    </main>
  );
}