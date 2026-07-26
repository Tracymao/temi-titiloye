import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
<<<<<<< HEAD
=======
  className?: string;
>>>>>>> bc20841057ad932d62f1b9b3e9b95ddc5174de90
};

export function Button({
  href,
  children,
  variant = "primary",
<<<<<<< HEAD
=======
  className,
>>>>>>> bc20841057ad932d62f1b9b3e9b95ddc5174de90
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
<<<<<<< HEAD
        "inline-flex h-12 items-center justify-center rounded-full px-8 font-medium transition-all duration-300",
        "hover:-translate-y-1 hover:shadow-2xl",
        variant === "primary"
          ? "bg-violet-600 text-white hover:bg-violet-500 hover:shadow-violet-500/30"
          : "border border-white/10 bg-white/5 text-white backdrop-blur-md hover:border-violet-400"
=======
        "inline-flex items-center justify-center rounded-full px-8 py-3 text-sm font-medium transition-all duration-300",
        variant === "primary"
          ? "bg-violet-600 text-white hover:bg-violet-500"
          : "border border-white/10 bg-transparent text-white hover:border-violet-500 hover:bg-white/5",
        className
>>>>>>> bc20841057ad932d62f1b9b3e9b95ddc5174de90
      )}
    >
      {children}
    </Link>
  );
}