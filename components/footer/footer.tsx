import Link from "next/link";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/animations/reveal";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <Reveal>
        <Container>
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div>
              <h3 className="font-heading text-xl font-bold text-white">
                Temi Titiloye
              </h3>
    
              <p className="mt-2 text-slate-400">
                Data Engineer • Cloud • AI • Analytics
              </p>
            </div>
    
            <nav className="flex flex-wrap justify-center gap-6">
              {links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-slate-400 transition-colors duration-300 hover:text-violet-400"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            
            <p className="text-sm text-slate-500">
              {/* © {new Date().getFullYear()} Temi Titiloye */}
              © 2026 Temi Titiloye. All rights reserved.
            </p>
          </div>
        </Container>
      </Reveal>
    </footer>
  );
}