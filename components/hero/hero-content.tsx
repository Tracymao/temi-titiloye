import { Container } from "@/components/shared/container";
import { HeroButtons } from "./hero-buttons";
import { ScrollIndicator } from "./scroll-indicator";

export function HeroContent() {
  return (
    <Container className="relative z-10">
      <div className="flex min-h-screen items-center pt-24">
<<<<<<< HEAD
        <div className="max-w-5xl">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.35em] text-violet-400">
            Data Engineer · Cloud · Analytics · AI
          </p>
          
          <h1
            className="font-heading text-6xl font-bold leading-[0.92]
            tracking-[-0.04em] text-white
            md:text-8xl xl:text-[8rem]"
          >
            Temi
            <span className="block bg-gradient-to-r from-white via-violet-300 to-violet-500 bg-clip-text text-transparent">
              Titiloye
            </span>
          </h1>
          
          <p className="mt-10 max-w-2xl text-xl leading-9 text-slate-300">
            {/* Building the invisible systems behind extraordinary products. */}
            Designing scalable data platforms that transform complex data into reliable insights for modern businesses.
          </p>
          
          <p className="mt-6 max-w-xl text-slate-400 leading-8">
            {/* I design and build resilient data platforms that transform raw information into trusted insights—helping organizations make faster, smarter decisions. */}
            I build cloud-native data solutions, engineer reliable pipelines, and create analytics platforms that help organizations make smarter decisions.
          </p>
          
=======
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

>>>>>>> bc20841057ad932d62f1b9b3e9b95ddc5174de90
          <HeroButtons />
        </div>
      </div>

      <ScrollIndicator />
    </Container>
  );
}