import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/animations/reveal";

export function Contact() {
  return (
    <section id="contact" className="py-32">
      <Reveal direction="up">
        <Container>
          <SectionHeading
            eyebrow="Contact"
            title="Let&apos;s start a conversation."
            description="I&apos;m always open to discussing new opportunities, collaborations, and interesting data engineering challenges."
          />

          <div className="mt-20 grid gap-12 lg:grid-cols-2">
            <div className="space-y-8">
              <div>
                <p className="text-sm uppercase tracking-widest text-violet-400">
                  Email
                </p>

                <a
                  href="mailto:temititiloye@gmail.com"
                  className="mt-2 block font-semibold text-white hover:text-violet-400"
                >
                  Temititiloye@gmail.com
                </a>
              </div>

              <div>
                <p className="text-sm uppercase tracking-widest text-violet-400">
                  LinkedIn
                </p>

                <a
                  href="https://www.linkedin.com/in/temi-titiloye/" target="_blank"
                  className="mt-2 block font-semibold text-white hover:text-violet-400"
                >
                  /in/temi-titiloye
                </a>
              </div>

              <div>
                <p className="text-sm uppercase tracking-widest text-violet-400">
                  Location
                </p>

                <p className="mt-2 text-slate-300">
                  Manchester, United Kingdom
                </p>
              </div>

              <div>
                <p className="text-sm uppercase tracking-widest text-violet-400">
                  Availability
                </p>

                <p className="mt-2 text-slate-300">
                  Available for full-time roles, consulting, and freelance
                  projects.
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
              <p className="text-slate-300 leading-8">
                If you&apos;re looking for someone who enjoys solving complex data
                problems and building reliable, scalable systems, let&apos;s connect.
              </p>
            </div>
          </div>
        </Container>
      </Reveal>
    </section>
  );
}