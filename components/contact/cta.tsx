import Link from "next/link";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/animations/reveal";

export function CTA() {
  return (
    <section className="py-32">
      <Reveal>
        <Container>
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-violet-600/20 to-slate-900 p-12 text-center backdrop-blur-xl transition-all duration-300 hover:border-violet-500/40 hover:shadow-[0_20px_60px_rgba(139,92,246,0.15)] md:p-20">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
              Let&apos;s Build Together
            </p>
    
            <h2 className="mt-6 font-heading text-4xl font-bold text-white md:text-6xl">
              Ready to turn data into decisions?
            </h2>
    
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-300">
              Whether you&apos;re building a modern data platform, improving analytics,
              or exploring AI-driven solutions, I&apos;d love to hear about your
              project.
            </p>
    
            <Link
              href="#contact"
              className="mt-10 inline-flex h-12 items-center justify-center rounded-full bg-violet-600 px-8 font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-violet-500"
            >
              Get In Touch
            </Link>
          </div>
        </Container>
      </Reveal>
    </section>
  );
}