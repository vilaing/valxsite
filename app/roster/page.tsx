import Image from "next/image";
import RosterGrid from "@/components/RosterGrid";
import HeroBackground from "@/components/HeroBackground";
import EnterReveal from "@/components/EnterReveal";

const TIKTOK_URL = "https://www.tiktok.com/@valkyries.x";

export default function RosterPage() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden">
        <HeroBackground
          src="/images/ascentbg.png"
          overlay="linear-gradient(to bottom, rgba(147,10,81,0.38) 0%, rgba(55,3,30,1) 85%)"
        />

        <EnterReveal delay={450}>
          <h1 className="relative z-10 -translate-y-3 font-heading text-[3.6rem] font-bold tracking-wide text-white sm:-translate-y-5 sm:text-[6.4rem] lg:text-[8.8rem]">
            ROSTER
          </h1>
        </EnterReveal>
      </section>

      <section className="flex flex-1 flex-col items-center gap-20 bg-[var(--color-pink-100)] px-4 py-20 text-center sm:px-6 sm:py-28">
        <RosterGrid />

        <div>
          <h2 className="font-heading text-2xl tracking-wide text-[var(--color-maroon-950)] sm:text-3xl">
            WANT TO KEEP UP WITH OUR TEAM?
          </h2>
          <p className="mt-2 text-lg text-[var(--color-maroon-900)]/90">
            Follow our socials!
          </p>

          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex items-center justify-center gap-2 text-[var(--color-maroon-950)] hover:opacity-75"
          >
            <Image
              src="/images/pinktiktok.png"
              alt=""
              width={20}
              height={20}
              className="h-5 w-5 object-contain"
            />
            Tiktok: @valkyries.x
          </a>
        </div>
      </section>
    </div>
  );
}
