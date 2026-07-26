import { HeroBackground } from "./hero-background";
import { HeroContent } from "./hero-content";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <HeroBackground />
      <HeroContent />
    </section>
  );
}