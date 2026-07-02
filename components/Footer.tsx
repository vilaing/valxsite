import Link from "next/link";
import Image from "next/image";

const NAV_LINKS = [
  { href: "/about", label: "ABOUT US" },
  { href: "/roster", label: "ROSTER" },
  { href: "/contact", label: "CONTACT US" },
];

export default function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-start gap-10 bg-[var(--color-maroon-950)] px-6 py-8 sm:px-10">
      <Link href="/" className="flex shrink-0 items-center gap-3">
        <Image
          src="/images/valxlogostroke.png"
          alt=""
          width={112}
          height={112}
          className="h-16 w-16 object-contain sm:h-[89px] sm:w-[89px]"
        />
        <Image
          src="/images/valxlogotext.png"
          alt="Columbia Esports Valkyries X"
          width={1670}
          height={662}
          className="h-auto w-40 object-contain sm:w-56"
        />
      </Link>

      <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-10">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="font-heading text-lg tracking-wide whitespace-nowrap text-white/90 transition-colors hover:text-white/40 sm:text-2xl"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
