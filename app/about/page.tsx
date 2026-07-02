import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import HeroBackground from "@/components/HeroBackground";
import EnterReveal from "@/components/EnterReveal";

const VALUES = [
  {
    icon: "/images/person.png",
    title: "OUR PLAYERS",
    tint: "var(--color-card-purple)",
    body: "Our players are our first priority, so their health, time, and general well-being are of utmost importance. We are committed to making ValX a fun and safe environment all day, every day.",
  },
  {
    icon: "/images/Thumbs up.png",
    title: "GOOD SPORTSMANSHIP",
    tint: "var(--color-card-pink)",
    body: "Our team is here to have fun and do their best. As such, trash-talking and overly negative behavior has no place on our team. No matter the situation, ValX promises to give it our all.",
  },
  {
    icon: "/images/favorite-2.png",
    title: "OUR COMMUNITY",
    tint: "var(--color-card-red)",
    body: "Valkyries X owes a lot to the support and strength of the game changers community. We hope that by pursuing our dreams we may inspire other schools to invest in women-centered spaces, too.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden">
        <HeroBackground
          src="/images/havenbg.webp"
          overlay="linear-gradient(to bottom, rgba(147,10,81,0.38) 0%, rgba(55,3,30,1) 85%)"
        />

        <EnterReveal delay={450}>
          <h1 className="relative z-10 -translate-y-3 font-heading text-[3.6rem] font-bold tracking-wide text-white sm:-translate-y-5 sm:text-[6.4rem] lg:text-[8.8rem]">
            ABOUT US
          </h1>
        </EnterReveal>
      </section>

      <section className="flex flex-1 flex-col items-center gap-20 bg-[var(--color-pink-100)] px-6 py-20 text-center sm:py-28">
        <ScrollReveal className="max-w-4xl">
          <h2 className="font-heading text-3xl tracking-wide text-[var(--color-maroon-950)] sm:text-4xl">
            HOW IT STARTED:
          </h2>
          <p className="mt-4 text-xl text-[var(--color-maroon-900)]/90">
            In 2024, after seeing a growing interest in women and non-gender
            conforming centered gaming spaces, Columbia Esports leadership
            established the Valkyries, Columbia&rsquo;s first ever all-women
            Valorant team. Since then, the Valkyries have expanded to include
            Valkyries X, the university&rsquo;s flagship game changers team,
            and Valkyries O, a more casual sister team.
          </p>
        </ScrollReveal>

        <ScrollReveal className="max-w-4xl">
          <h2 className="font-heading text-3xl tracking-wide text-[var(--color-maroon-950)] sm:text-4xl">
            HOW IT&rsquo;S GOING:
          </h2>
          <p className="mt-4 text-xl text-[var(--color-maroon-900)]/90">
            After being established in 2024, Valkyries X has participated in
            numerous tournaments, including CVAL East, Raidiant Academy,
            Redbull Homegrounds, IvyVal, and more. Currently, the team is
            still pushing to improve by relentlessly queueing 5-stack
            competitive matches and hopes to eventually find a place in
            Riot&rsquo;s own Game Changers Championship.
          </p>
        </ScrollReveal>

        <div className="w-full max-w-5xl">
          <ScrollReveal>
            <h2 className="font-heading text-3xl tracking-wide text-[var(--color-maroon-950)] sm:text-4xl">
              OUR VALUES:
            </h2>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {VALUES.map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 150}>
                <div
                  className="flex h-full flex-col items-center gap-3 rounded-2xl px-6 py-8"
                  style={{ background: value.tint }}
                >
                  <Image
                    src={value.icon}
                    alt=""
                    width={40}
                    height={40}
                    className="h-10 w-10 object-contain"
                  />
                  <h3 className="font-heading text-xl tracking-wide text-[var(--color-maroon-950)] border-b-2 border-[var(--color-maroon-950)]/30 pb-2">
                    {value.title}
                  </h3>
                  <p className="text-lg text-[var(--color-maroon-900)]/90">
                    {value.body}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <ScrollReveal className="max-w-2xl">
          <h2 className="font-heading text-3xl tracking-wide text-[var(--color-maroon-950)] sm:text-4xl">
            HOW YOU CAN HELP:
          </h2>
          <p className="mt-4 text-xl text-[var(--color-maroon-900)]/90">
            If you&rsquo;d like to support the Columbia University Valkyries
            X, please go to the{" "}
            <Link
              href="/contact"
              className="text-blue-600 underline transition-colors hover:text-blue-900"
            >
              contact page
            </Link>{" "}
            with any business, sponsorship, and/or collaboration inquiries!
            Otherwise, please feel free to support our social medias and tune
            into our games!
          </p>
        </ScrollReveal>

        <p className="font-heading text-lg text-[var(--color-maroon-900)]/50">
          Much love &lt;3
          <br />
          -Valkyries X
        </p>
      </section>
    </div>
  );
}
