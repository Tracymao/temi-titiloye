import Image from "next/image";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <Image
      src="/logo-navbar.svg"
      alt="Temi Titiloye"
      width={220}
      height={60}
      priority
      className={className}
    />
  );
}