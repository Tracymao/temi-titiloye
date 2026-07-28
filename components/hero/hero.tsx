import { HeroBackground } from "@/components/hero/hero-background";
import { HeroContent } from "@/components/hero/hero-content";
import { useHeroAnimation } from "@/hooks/use-hero-animation";

export function Hero() {
  useHeroAnimation();
  
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <HeroBackground />
      <HeroContent />
    </section>
  );
}