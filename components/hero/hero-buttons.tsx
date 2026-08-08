import { ArrowRight } from "lucide-react";
import { Button } from "@/components/shared/button";
import { MagneticButton } from "@/components/animations/magnetic-button";

export function HeroButtons() {
  return (
    <div className="mt-10 flex flex-wrap items-center gap-4">
      <MagneticButton strength={0.18} radius={100}>
        <Button
          href="/Mr-Temi-Titiloye-CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          Download CV
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </MagneticButton>

      <MagneticButton strength={0.18} radius={100}>
        <Button href="#contact" variant="secondary">
          Let&apos;s Connect
        </Button>
      </MagneticButton>
    </div>
  );
}