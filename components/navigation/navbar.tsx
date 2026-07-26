"use client";

import { useState } from "react";
import Link from "next/link";

import { Container } from "@/components/shared/container";

import { NavLinks } from "@/components/navigation/nav-links";
import { MobileMenu } from "@/components/navigation/mobile-menu";
import { MobileToggle } from "@/components/navigation/mobile-toggle";

import { motion } from "framer-motion";
import { slideDown } from "@/lib/animations";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      variants={slideDown}
      initial="hidden"
      animate="visible"
      className="fixed inset-x-0 top-0 z-50"
      >

      <Container>
        <div className="relative mt-6">
          <nav className="flex h-16 items-center justify-between rounded-full border border-white/10 bg-white/5 px-6 backdrop-blur-xl">
            <Link
              href="/"
              className="text-lg font-bold tracking-tight text-white"
            >
              TT
            </Link>

            <div className="hidden items-center gap-8 md:flex">
              <NavLinks />
            </div>

            <MobileToggle
              open={open}
              onClick={() => setOpen(!open)}
            />
          </nav>

          <MobileMenu
            open={open}
            close={() => setOpen(false)}
          />
        </div>
      </Container>
    </motion.header>
  );
}