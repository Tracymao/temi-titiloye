import { Button } from "@/components/shared/button";

export function HeroButtons() {
  return (
    <div className="mt-10 flex flex-col gap-4 sm:flex-row">
      <Button href="#projects">
        View Projects
      </Button>

      <Button
        href="#contact"
        variant="secondary"
      >
        Let's Connect
      </Button>
    </div>
  );
}