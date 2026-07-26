import Link from "next/link";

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
  return (
    <>
      {links.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          onClick={onClick}
          className={
            mobile
              ? "block py-3 text-lg text-white transition hover:text-violet-400"
              : "text-sm text-slate-300 transition hover:text-violet-400"
          }
        >
          {link.label}
        </Link>
      ))}
    </>
  );
}