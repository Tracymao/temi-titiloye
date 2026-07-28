import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/animations/reveal";
import { motion } from "framer-motion";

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
              <motion.div
                key={step.number}
                whileHover={{
                    y: -6,
                    scale: 1.02,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                  className="rounded-3xl border border-white/10 bg-white/5 p-8 transition-all duration-300 hover:border-violet-500/40 hover:shadow-[0_20px_60px_rgba(139,92,246,0.15)]"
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
              </motion.div>
            ))}
          </div>
        </Container>
      </Reveal>
    </section>
  );
}