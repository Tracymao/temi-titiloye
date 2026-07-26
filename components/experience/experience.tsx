import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/animations/reveal";

const experience = [
  {
    period: "2023 — Present",
    role: "Regulatory Compliance Officer",
    company: "The University of Manchester",
    description:
      "Supporting research compliance, export controls, dangerous goods, and regulatory governance while driving process improvements and data-informed decision making.",
  },
  {
    period: "2022 — 2023",
    role: "People Services Administrator",
    company: "CBRE",
    description:
      "Managed HR systems, compliance records, payroll support, and employee lifecycle data across multiple business functions.",
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-32">
      <Reveal direction="left">
        <Container>
          <SectionHeading
            eyebrow="Experience"
            title="A career built around data, governance and technology."
          />
  
          <div className="mt-20 space-y-8">
            {experience.map((job) => (
              <div
                key={job.role}
                className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md transition hover:border-violet-500/40"
              >
                <p className="text-sm text-violet-400">{job.period}</p>
            
                <h3 className="mt-3 text-2xl font-semibold text-white">
                  {job.role}
                </h3>
            
                <p className="mt-1 text-slate-400">{job.company}</p>
            
                <p className="mt-6 leading-8 text-slate-300">
                  {job.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Reveal>
    </section>
  );
}