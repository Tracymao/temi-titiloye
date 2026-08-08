import { HeroBackground } from "@/components/hero/hero-background";
import { HeroContent } from "@/components/hero/hero-content";

export function Hero() {
  return (
    <section className="relative z-0 flex min-h-screen items-center overflow-hidden">
      <HeroBackground />
      <HeroContent />
    </section>
  );
}