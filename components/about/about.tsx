import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/animations/reveal";

export function About() {
  return (
    <section id="about" className="py-32">
      <Reveal direction="up">
        <Container>
          <SectionHeading
            eyebrow="About"
            title="Engineering reliable data systems."
            description="I help organizations build scalable pipelines, modern analytics platforms, and cloud-native data solutions that turn raw information into trusted  business insights."
          />
  
          <div className="mt-16 grid gap-10 md:grid-cols-2">
            <div>
              <p className="text-slate-300 leading-8">
                With experience spanning regulatory compliance, analytics,
                and data engineering, I enjoy solving complex data problems
                through clean architecture and automation.
              </p>
            </div>
    
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md">
              <h3 className="text-xl font-semibold text-white">
                Currently
              </h3>
    
              <p className="mt-4 text-slate-400">
                Building scalable data solutions while exploring AI,
                cloud technologies, and modern analytics engineering.
              </p>
            </div>
          </div>
        </Container>
      </Reveal>
    </section>
  );
}