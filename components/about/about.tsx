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
            description="I am a Data Engineer passionate about building scalable data platforms that enable organisations to trust their data and make confident decisions."
          />
  
          <div className="mt-16 grid gap-10 md:grid-cols-2">
            <div>
              <p className="text-slate-300 leading-8">
                My background spans data engineering, cloud technologies, analytics, artificial intelligence, and regulatory compliance, giving me a unique perspective on designing systems that are not only performant but also secure, governed, and business-focused.
                <br /><br />
                I enjoy transforming fragmented data into reliable, production-ready solutions through modern cloud architectures, automated pipelines, and interactive analytics that deliver measurable value.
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