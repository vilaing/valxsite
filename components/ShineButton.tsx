import Link from "next/link";
import type { ReactNode } from "react";

export default function ShineButton({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="shine-btn flex h-24 w-full items-center justify-center rounded-2xl border-2 border-[var(--color-maroon-950)] px-12 font-heading text-3xl tracking-wide text-white shadow-[0_4px_0_rgba(0,0,0,0.25)] transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:h-32 sm:w-[500px] sm:px-16 sm:text-[2.4rem]"
      style={{
        background:
          "linear-gradient(160deg, var(--color-button-start), var(--color-button-end))",
      }}
    >
      {children}
    </Link>
  );
}
