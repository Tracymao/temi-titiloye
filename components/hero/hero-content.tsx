import { Container } from "@/components/shared/container";
import { HeroButtons } from "./hero-buttons";
import { ScrollIndicator } from "./scroll-indicator";

export function HeroContent() {
  return (
    <Container className="relative z-10">
      <div className="flex min-h-screen items-center pt-24">
        <div className="max-w-4xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-violet-400">
          Data Engineer · Cloud · Analytics · AI
          </p>

          <h1 className="font-heading text-6xl font-bold leading-[0.95] tracking-tight text-white md:text-8xl xl:text-9xl">
            Temi
            <span className="block text-violet-400">
              Titiloye
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
            {/* Building the invisible systems behind extraordinary products. */}
            Designing scalable data platforms that power smarter decisions.
          </p>

          <p className="mt-6 max-w-2xl text-slate-400">
            I design and build resilient data platforms that transform
            raw information into trusted insights—helping organizations
            make faster, smarter decisions.
          </p>

          <HeroButtons />
        </div>
      </div>

      <ScrollIndicator />
    </Container>
  );
}