"use client";

import { NavLinks } from "./nav-links";

type MobileMenuProps = {
  open: boolean;
  close: () => void;
};

export function MobileMenu({
  open,
  close,
}: MobileMenuProps) {
  if (!open) return null;

  return (
    <div className="absolute left-0 right-0 top-20 rounded-3xl border border-white/10 bg-[#08080B]/95 p-8 backdrop-blur-xl lg:hidden">
      <nav className="flex flex-col gap-4">
        <NavLinks
          mobile
          onClick={close}
        />
      </nav>
    </div>
  );
}