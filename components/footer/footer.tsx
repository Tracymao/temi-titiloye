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

              {/* <div class="social-links d-flex gap-3">
                    <a target="_blank" href="https://github.com/Tracymao" class="text-muted text-decoration-none fs-5 hover-primary"><i class="fab fa-github"></i></a>
                    <a target="_blank" href="https://linkedin.com/in/temi-titiloye" class="text-muted text-decoration-none fs-5 hover-primary"><i class="fab fa-linkedin"></i></a>
                    <a target="_blank" href="https://linkedin.com/in/temi-titiloye" class="text-muted text-decoration-none fs-5 hover-primary"><i class="fab fa-linkedin"></i> temi-titiloye</a>
                     <br>
                    <a target="_blank" href="https://wa.me/+2347015140653" class="text-muted text-decoration-none fs-5 hover-primary"><i class="fab fa-whatsapp"></i> +2347015140653</a>
                    <br>
                    <a target="_blank" href="mailto:temititiloye@gmail.com/" class="text-muted text-decoration-none fs-5 hover-primary"><i class="fab fa-envelope"></i> temititiloye@gmail.com</a>
                </div> */}

          </div>
        </Container>
      </Reveal>
    </footer>
  );
}