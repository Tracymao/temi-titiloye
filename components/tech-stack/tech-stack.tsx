import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/animations/reveal";
import { motion } from "framer-motion";

const categories = [
  {
    title: "Languages",
    items: ["Python", "SQL", "R", "JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    title: "Cloud & Data",
    items: ["Azure", "Power BI", "Databricks", "Snowflake", "PostgreSQL"],
  },
  {
    title: "Tools",
    items: ["Git", "Docker", "GitHub", "Claude", "VS Code"],
  },
  {
    title: "AI & Analytics",
    items: ["Machine Learning", "Pandas", "NumPy", "OpenAI API", "scikit-learn"],
  },
];

export function TechStack() {
  return (
    <section id="tech-stack" className="py-32">
      <Reveal direction="left">
        <Container>
          <SectionHeading
            eyebrow="Tech Stack"
            title="Technologies I use every day."
            description="A selection of the tools and platforms I use to design, build and deploy modern data solutions."
          />
  
          <div className="mt-20 grid gap-8 md:grid-cols-2">
            {categories.map((category) => (
              <motion.div
                key={category.title}
                  whileHover={{
                    y: -6,
                    scale: 1.02,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                  // className="rounded-3xl border border-white/10 transition-all duration-300 hover:border-violet-500/40 bg-white/5 p-8"
                  className="rounded-3xl border border-white/10 bg-white/5 p-8 transition-all duration-300 hover:border-violet-500/40 hover:shadow-[0_20px_60px_rgba(139,92,246,0.15)]"
                >
                <h3 className="mb-6 text-xl font-semibold text-white">
                  {category.title}
                </h3>
            
                <div className="flex flex-wrap gap-3">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </Reveal>
    </section>
  );
}