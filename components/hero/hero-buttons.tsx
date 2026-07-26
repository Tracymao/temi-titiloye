import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/shared/button";
import { MagneticButton } from "@/components/animations/magnetic-button";

export function HeroButtons() {
  return (
    <div className="mt-10 flex flex-col gap-4 sm:flex-row">
      <MagneticButton strength={0.30} radius={140}>
        <Button href="#projects">
          View Projects
          <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/button:translate-x-1" />
        </Button>
      </MagneticButton>

      <MagneticButton strength={0.18} radius={100}>
        <Button href="#contact" variant="secondary">
          Let's Connect
        </Button>
      </MagneticButton>
    </div>
  );
}
