import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/animations/reveal";

const categories = [
  {
    title: "Languages",
    items: ["Python", "SQL", "R", "JavaScript", "TypeScript"],
  },
  {
    title: "Cloud & Data",
    items: ["Azure", "Power BI", "Databricks", "Snowflake", "PostgreSQL"],
  },
  {
    title: "Tools",
    items: ["Git", "Docker", "GitHub", "VS Code", "Linux"],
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
              <div
                key={category.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-8"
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
              </div>
            ))}
          </div>
        </Container>
      </Reveal>
    </section>
  );
}