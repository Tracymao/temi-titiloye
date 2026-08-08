"use client";

import { useState } from "react";
import Link from "next/link";

import { Container } from "@/components/shared/container";

import { NavLinks } from "@/components/navigation/nav-links";
import { MobileMenu } from "@/components/navigation/mobile-menu";
import { MobileToggle } from "@/components/navigation/mobile-toggle";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { ProgressBar } from "@/components/navigation/progress-bar";
import { slideDown } from "@/lib/animations";
import { Logo } from "@/components/shared/logo";


export function Navbar() {
  const [open, setOpen] = useState(false);

  const { scrollY } = useScroll();

  const [scrolled, setScrolled] = useState(false);
  
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 60);
  });

  return (
    <>
    <ProgressBar />

    {/* <motion.header
      variants={slideDown}
      initial="hidden"
      animate="visible"
      className="fixed inset-x-0 top-0 z-50"
    > */}
    <motion.header
      className="fixed inset-x-0 top-0 z-50"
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
            className={`
              flex h-16 items-center justify-between rounded-full px-6
              transition-all duration-500
              ${
                scrolled
                  ? "border-white/20 bg-black/60 shadow-2xl backdrop-blur-2xl"
                  : "border-white/10 bg-white/5 backdrop-blur-xl"
              }
              `}
            >
            <motion.div
              whileHover={{
                scale: 1.08,
                rotate: -6,
              }}
              whileTap={{
                scale: 0.95,
              }}
              transition={{
                type: "spring",
                stiffness: 120,
                damping: 20,
              }}
              >
              {/* <Link
                href="#"
                className="font-heading text-lg font-bold tracking-tight text-white"
              >
                TT
              </Link> */}
              <Link href="#" aria-label="Temi Titiloye Home">
                <Logo className="h-9 w-auto" />
              </Link>
            </motion.div>

            {/* <div className="hidden items-center gap-8 md:flex">
              <NavLinks />
            </div> */}

            {/* <div className="hidden items-center rounded-full bg-white/5 p-1 gap-8 md:flex">
              <NavLinks />
            </div> */}

            <div className="hidden items-center gap-8 rounded-full bg-white/5 p-1 lg:flex">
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
    </>
  );
}