type Props = {
  type:
    | "Professional Experience"
    | "Portfolio Project"
    | "Concept Demonstration";
};

const badgeStyles = {
  "Professional Experience":
    "border-cyan-500/20 bg-cyan-500/10 text-cyan-300",

  "Portfolio Project":
    "border-violet-500/20 bg-violet-500/10 text-violet-300",

  "Concept Demonstration":
    "border-pink-500/20 bg-pink-500/10 text-pink-300",
} as const;

export function ProjectBadge({ type }: Props) {
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${badgeStyles[type]}`}
    >
      {type}
    </span>
  );
}