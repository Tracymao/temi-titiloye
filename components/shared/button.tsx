import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
};

export function Button({
  href,
  children,
  variant = "primary",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-12 items-center justify-center rounded-full px-8 font-medium transition-all transition-transform duration-300 will-change-transform",
        "hover:-translate-y-1 hover:shadow-2xl",
        variant === "primary"
          ? "bg-violet-600 text-white hover:bg-violet-500 hover:shadow-violet-500/30"
          : "border border-white/10 bg-white/5 text-white backdrop-blur-md hover:border-violet-400"
      )}
    >
      {children}
    </Link>
  );
}