import { AnimatedGrid } from "@/components/hero/animated-grid";
import { FloatingOrbs } from "@/components/hero/floating-orbs";
import { MouseGlow } from "@/components/hero/mouse-glow";
import { DataNetwork } from "@/components/hero/data-network";

export function HeroBackground() {
  return (
    
    <div
      aria-hidden="true"
       className="absolute inset-0 overflow-hidden"
     > 
      {/* Base gradient */}
      <div className="absolute inset-0 bg-[#08080B]" />

      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-950/40 via-transparent to-indigo-900/20" />

      <DataNetwork />

      <AnimatedGrid />

      <FloatingOrbs />

      <MouseGlow />

      {/* Subtle vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(0,0,0,.55))]" />
    </div>
  );
}