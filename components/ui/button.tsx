import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-full px-8 py-3 text-sm font-medium transition-all duration-300",
        variant === "primary"
          ? "bg-violet-600 text-white hover:bg-violet-500"
          : "border border-white/10 bg-transparent text-white hover:border-violet-500 hover:bg-white/5",
        className
      )}
    >
      {children}
    </Link>
  );
}