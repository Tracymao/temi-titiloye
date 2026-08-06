import { notFound } from "next/navigation";
import Image from "next/image";
import { Container } from "@/components/shared/container";
import { ProjectSection } from "@/components/projects/project-section";
import Link from "next/link";
import { getProject, projects } from "@/data/projects";
import { ProjectNavigation } from "@/components/projects/project-navigation";
import { ProjectBadge } from "@/components/projects/project-badge";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex(
  (p) => p.slug === slug
  );

  const previous =
    currentIndex > 0
      ? projects[currentIndex - 1]
      : undefined;

  const next =
    currentIndex < projects.length - 1
      ? projects[currentIndex + 1]
      : undefined;

  return (
    <main className="py-16">
      <Container>

        {/* Hero */}

        <div className="mb-12 overflow-hidden rounded-3xl border border-white/10">
          <Image
             src={project.image}
             alt={project.title}
             width={1600}
             height={900}
             className="rounded-3xl object-cover"
             sizes="100vw"
             priority={false}
           />
         </div>

         <p className="uppercase tracking-[0.3em] text-violet-400">
           Case Study
         </p>

         <h1 className="mt-4 text-5xl font-bold text-white">
           {project.title}
         </h1>

         <div className="mt-4 flex items-center gap-3">

           <div className="mt-4">
            <ProjectBadge type={project.type} />
          </div>

          </div>

         <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
           {project.summary}
         </p>

         <Link
            href="/#projects"
            className="inline-flex items-center text-violet-400 hover:text-violet-300 transition"
          >
            ← Back to Projects
          </Link>

        {/* Technologies */}

        <div className="mt-8 flex flex-wrap gap-3">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <ProjectSection title="The Challenge">
          <p>{project.challenge}</p>
        </ProjectSection>

        <ProjectSection title="My Approach">
          <p>{project.approach}</p>
        </ProjectSection>

        <ProjectSection title="Key Features">
          <ul className="space-y-4">
            {project.features.map((feature) => (
              <li key={feature}>✓ {feature}</li>
            ))}
          </ul>
        </ProjectSection>
          
        <ProjectSection title="Results">
          <ul className="space-y-4">
            {project.results.map((result) => (
              <li key={result}>• {result}</li>
            ))}
          </ul>
        </ProjectSection>
          
        <ProjectSection title="Lessons Learned">
          <p>{project.lessons}</p>
        </ProjectSection> 

        <div className="mt-16 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <ProjectNavigation
          previous={previous}
          next={next}
        />
      </Container>
    </main>
  );
}