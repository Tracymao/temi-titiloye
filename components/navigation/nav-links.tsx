import Link from "next/link";
import { useActiveSection } from "@/hooks/use-active-section";
import { motion } from "framer-motion";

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
    <ul className={mobile ? "flex flex-col gap-4" : "flex items-center gap-2"}>
      {links.map((link) => (
        <motion.li
           key={link.label}
           className="relative"
           whileHover={{ y: -2 }}
          >
            <div key={link.href} className="relative">
              {activeSection === link.href.replace("#", "") && (
                <motion.div
                  layoutId="active-nav-pill"
                  transition={{
                    type: "spring",
                    stiffness: 550,
                    damping: 42,
                  }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20 shadow-[0_0_25px_rgba(139,92,246,.18)]"
                />
              )}

              <motion.div
                whileHover={{
                  y: -2,
                }}
                transition={{
                  duration: 0.2,
                }}
              >
              <Link
                href={link.href}
                onClick={onClick}
                className={`
                  relative
                  z-10
                  transition-all
                  duration-300
                  ${
                    mobile
                      ? "block py-3 px-4 text-lg"
                      : "px-4 py-2 text-sm"
                  }
                  ${
                    activeSection === link.href.replace("#", "")
                      ? "text-violet-300"
                      : "text-slate-300 hover:text-violet-400"
                  }
                `}
                >
                {link.label}

                {activeSection === link.href.replace("#", "") && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-3 right-3 h-px bg-violet-400"
                  />
                )}
              </Link>
             </motion.div> 
            </div>
        </motion.li>
      ))}
    </ul>
    </>
  );
}