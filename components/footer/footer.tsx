import Link from "next/link";
import {  FaGithub, FaLinkedin, FaWhatsapp, } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/animations/reveal";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Tracymao",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/temi-titiloye",
    icon: FaLinkedin,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/447899087148",
    icon: FaWhatsapp,
  },
  {
    label: "Email",
    href: "mailto:temititiloye@gmail.com",
    icon: MdEmail,
  },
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
    
            <div className="flex flex-col items-center gap-6 md:items-end">
              <nav className="flex flex-wrap justify-center gap-6">
                {links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-slate-400 transition hover:text-violet-400"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              
              <div className="flex items-center gap-4">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-violet-400"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
              
              <p className="text-sm text-slate-500">
              {/* © {new Date().getFullYear()} Temi Titiloye */}
              © 2026 Temi Titiloye. All rights reserved.
            </p>
            </div>

          </div>
        </Container>
      </Reveal>
    </footer>
  );
}