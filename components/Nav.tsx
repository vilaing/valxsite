import Link from "next/link";
import Image from "next/image";

const TIKTOK_URL = "https://www.tiktok.com/@valkyries.x";

const NAV_LINKS = [
  { href: "/about", label: "ABOUT US" },
  { href: "/roster", label: "ROSTER" },
  { href: "/contact", label: "CONTACT US" },
];

export default function Nav() {
  return (
    <header className="relative z-20 flex h-16 items-center justify-end overflow-visible bg-[var(--color-maroon-950)] px-6 sm:h-24 sm:px-10">
      <nav
        aria-label="Primary"
        className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 sm:gap-10"
      >
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="nav-link font-heading text-xs tracking-wide whitespace-nowrap text-white/90 hover:text-white sm:text-2xl"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <a
        href={TIKTOK_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Valkyries X on TikTok"
        className="shrink-0 opacity-90 transition-opacity hover:opacity-100"
      >
        <Image
          src="/images/whitetiktok.png"
          alt=""
          width={40}
          height={40}
          className="h-6 w-6 object-contain sm:h-9 sm:w-9"
        />
      </a>

      <Link
        href="/"
        aria-label="Valkyries X home"
        className="absolute bottom-0 left-6 translate-y-6 sm:left-10 sm:translate-y-9"
      >
        <Image
          src="/images/newvalxlogo.png"
          alt="Valkyries X"
          width={1757}
          height={1089}
          priority
          className="h-[86px] w-[86px] object-contain sm:h-36 sm:w-36"
        />
      </Link>
    </header>
  );
}
