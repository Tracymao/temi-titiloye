import Link from "next/link";
import { useActiveSection } from "@/hooks/use-active-section";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

type NavLinksProps = {
  mobile?: boolean;
  onClick?: () => void;
};

export function NavLinks({
  
  mobile = false,
  onClick,
}: NavLinksProps) {
  const activeSection = useActiveSection();
  return (
    <>
      {links.map((link) => (
        <motion.li
           key={link.label}
           whileHover={{
             y: -2,
           }}
          >
        <Link
            key={link.href}
            href={link.href}
            onClick={onClick}
            className={`
              relative
              transition-all
              duration-300
              ${
                mobile
                  ? "block py-3 text-lg"
                  : "px-3 py-2 text-sm"
              }
              ${
                activeSection === link.href.replace("#", "")
                  ? "text-violet-400"
                  : "text-slate-300 hover:text-violet-400"
              }
            `}
          >
            {link.label}
          </Link>
        </motion.li>
      ))}
    </>
  );
}