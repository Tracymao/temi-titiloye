"use client";

import { useState } from "react";
import Link from "next/link";

import { Container } from "@/components/shared/container";

import { NavLinks } from "@/components/navigation/nav-links";
import { MobileMenu } from "@/components/navigation/mobile-menu";
import { MobileToggle } from "@/components/navigation/mobile-toggle";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { slideDown } from "@/lib/animations";


export function Navbar() {
  const [open, setOpen] = useState(false);

  const { scrollY } = useScroll();

  const [scrolled, setScrolled] = useState(false);
  
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50"
      animate={{
        y: scrolled ? 10 : 0,
      }}
      transition={{
        duration: 0.35,
        ease: "easeOut",
      }}
    >

      <Container>
        <div className="relative mt-6">
          <motion.nav
            animate={{
              scale: scrolled ? 0.96 : 1,
              backgroundColor: scrolled
                ? "rgba(12,12,18,.82)"
                : "rgba(255,255,255,.05)",
              borderColor: scrolled
                ? "rgba(139,92,246,.18)"
                : "rgba(255,255,255,.10)",
            }}
            transition={{
              duration: 0.3,
            }}
            className="
              mt-6
              flex
              h-16
              items-center
              justify-between
              rounded-full
              border
              px-6
              backdrop-blur-xl"
            >
            <motion.div
               whileHover={{
                 scale: 1.08,
                 rotate: -3,
               }}
               whileTap={{
                 scale: 0.96,
               }}
              >
              <Link
                href="/"
                className="font-heading text-lg font-semibold tracking-tight text-white"
              >
                TT
              </Link>
            </motion.div>

            <div className="hidden items-center gap-8 md:flex">
              <NavLinks />
            </div>

            <MobileToggle
              open={open}
              onClick={() => setOpen(!open)}
            />
          </motion.nav>

          <MobileMenu
            open={open}
            close={() => setOpen(false)}
          />
        </div>
      </Container>
    </motion.header>
  );
}