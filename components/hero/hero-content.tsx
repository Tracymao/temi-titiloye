import { Container } from "@/components/shared/container";
import { HeroButtons } from "@/components/hero/hero-buttons";
import { ScrollIndicator } from "@/components/hero/scroll-indicator";
import { HeroImage } from "@/components/hero/hero-image";

export function HeroContent() {
  return (
    <Container>
      <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        {/* LEFT: TEXT */}
        <div className="max-w-4xl">
          <p className="hero-eyebrow mb-4 text-sm font-medium uppercase tracking-[0.3em] text-violet-400">
            Data Engineer · Cloud · Analytics · AI
          </p>

          <h1 className="hero-title font-heading text-5xl font-bold leading-tight text-white md:text-7xl lg:text-8xl">
            <span className="block">
              Temi
            </span>

            <span className="block bg-gradient-to-r from-white via-violet-300 to-violet-500 bg-clip-text text-transparent">
              Titiloye
            </span>
          </h1>

          <p className="hero-description mt-8 max-w-2xl text-lg leading-8 text-slate-300">
            Designing cloud-native data platforms that transform complex data
            into trusted business intelligence.
          </p>

          <p className="hero-description mt-6 max-w-2xl text-slate-400">
            I design and build scalable data platforms, engineer reliable
            pipelines, and deliver analytics solutions that help organisations
            make faster, smarter, and more confident decisions.
          </p>

          <HeroButtons />
        </div>

        {/* RIGHT: IMAGE */}
        <HeroImage />
      </div>

      <div>
        <ScrollIndicator />
      </div>
    </Container>
  );
}