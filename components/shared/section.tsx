import { Container } from "./container";
import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

export function Section({
  id,
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("py-32", className)}
    >
      <Container>
        {children}
      </Container>
    </section>
  );
}