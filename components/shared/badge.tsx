import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  className?: string;
};

export function Badge({
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300",
        className
      )}
    >
      {children}
    </span>
  );
}