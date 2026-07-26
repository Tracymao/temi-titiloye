"use client";

import { Menu, X } from "lucide-react";

type MobileToggleProps = {
  open: boolean;
  onClick: () => void;
};

export function MobileToggle({
  open,
  onClick,
}: MobileToggleProps) {
  return (
    <button
      onClick={onClick}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white transition hover:border-violet-500 md:hidden"
      aria-label="Toggle navigation"
    >
      {open ? <X size={20} /> : <Menu size={20} />}
    </button>
  );
}