"use client";

import Image from "next/image";
import ShineButton from "@/components/ShineButton";
import ScrollReveal from "@/components/ScrollReveal";
import HeroBackground from "@/components/HeroBackground";
import EnterReveal from "@/components/EnterReveal";

const TIKTOK_URL = "https://www.tiktok.com/@valkyries.x";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="relative flex min-h-[70vh] items-center overflow-hidden">
        <HeroBackground
          src="/images/sunsetbg.webp"
          overlay="linear-gradient(to bottom, rgba(147,10,81,0.28) 0%, rgba(55,3,30,1) 85%)"
        />

        <EnterReveal delay={450} className="relative z-10 flex w-full justify-center px-6 py-20 sm:px-16">
          <Image
            src="/images/valxlogotext.png"
            alt="Columbia Esports Valkyries X"
            width={1670}
            height={662}
            priority
            className="h-auto w-full max-w-md sm:max-w-2xl md:max-w-3xl"
          />
        </EnterReveal>
      </section>

      {/* Intro */}
      <section className="flex flex-1 flex-col items-center gap-8 bg-[var(--color-pink-100)] px-6 py-20 text-center sm:py-28">
        <ScrollReveal>
          <h2 className="font-heading text-3xl tracking-wide text-[var(--color-maroon-950)] sm:text-4xl">
            COLUMBIA&rsquo;S FINEST.
          </h2>
          <p className="mt-4 text-lg text-[var(--color-maroon-900)]/90 sm:text-xl">
            Meet the university&rsquo;s first ever all-women Valorant team
          </p>
        </ScrollReveal>

        <ScrollReveal delay={150}>
          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[var(--color-maroon-950)] hover:opacity-75"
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
        </ScrollReveal>

        <ScrollReveal delay={300} className="mt-8">
          <div className="flex w-full flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-8">
            <ShineButton href="/about">ABOUT US</ShineButton>
            <ShineButton href="/roster">ROSTER</ShineButton>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
