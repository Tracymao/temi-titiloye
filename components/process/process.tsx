import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/animations/reveal";

const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand the business problem, users, and available data.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Plan scalable architectures and reliable data pipelines.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Develop, test, and deploy production-ready solutions.",
  },
  {
    number: "04",
    title: "Optimize",
    description:
      "Monitor performance and continuously improve systems.",
  },
];

export function Process() {
  return (
    <section id="process" className="py-32">
      <Reveal direction="right">
        <Container>
          <SectionHeading
            eyebrow="Process"
            title="How I approach every project."
          />
  
          <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-3xl border border-white/10 bg-white/5 p-8"
              >
                <p className="text-4xl font-bold text-violet-500">
                  {step.number}
                </p>
            
                <h3 className="mt-6 text-xl font-semibold text-white">
                  {step.title}
                </h3>
            
                <p className="mt-4 leading-8 text-slate-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Reveal>
    </section>
  );
}