"use client";

import { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";

type Person = { name: string; socials: string };

const PLAYERS: Person[] = Array.from({ length: 6 }, () => ({
  name: "PLAYER NAME",
  socials: "SOCIALS",
}));

const STAFF: Person[] = Array.from({ length: 3 }, () => ({
  name: "PLAYER NAME",
  socials: "SOCIALS",
}));

const COLUMNS = 4;
const CARD_BASIS = "sm:basis-[calc((100%-4.5rem)/4)]";

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

const MAX_ROWS = chunk(PLAYERS, COLUMNS).length;

function PersonCard({ person }: { person: Person }) {
  return (
    <div
      className="group flex aspect-[3/4] w-full flex-col items-center justify-end overflow-hidden rounded-2xl border-2 border-[var(--color-roster-stroke)] px-4 pb-6 shadow-[0_4px_0_rgba(0,0,0,0.25)]"
      style={{
        background:
          "linear-gradient(to bottom, var(--color-roster-grad-top), var(--color-roster-grad-bottom))",
      }}
    >
      <div className="text-center transition-transform duration-300 ease-out group-hover:scale-125">
        <p className="font-heading text-[1.44rem] font-bold tracking-wide text-white sm:text-[1.6rem]">
          {person.name}
        </p>
        <p className="font-heading text-[1.12rem] font-semibold tracking-wide text-white/80 sm:text-[1.28rem]">
          {person.socials}
        </p>
      </div>
    </div>
  );
}

export default function RosterGrid() {
  const [tab, setTab] = useState<"players" | "staff">("players");
  const [hovered, setHovered] = useState<"players" | "staff" | null>(null);
  const displayed = hovered ?? tab;
  const list = tab === "players" ? PLAYERS : STAFF;
  const rows = chunk(list, COLUMNS);
  const fillerRows = MAX_ROWS - rows.length;

  const labelColor = (key: "players" | "staff") => {
    if (displayed === key) return "text-white";
    if (tab === key) return "text-white/60";
    return "text-[var(--color-roster-toggle-active)]";
  };

  return (
    <div className="w-full max-w-7xl">
      <div className="mb-12 flex justify-start">
        <div
          className="relative flex w-64 rounded-full sm:w-72"
          style={{ background: "var(--color-roster-toggle-track)" }}
        >
          <div
            className="absolute inset-y-0 left-0 w-1/2 rounded-full transition-transform duration-300 ease-out"
            style={{
              background: "var(--color-roster-toggle-active)",
              transform: tab === "players" ? "translateX(0)" : "translateX(100%)",
            }}
          />
          <button
            type="button"
            onClick={() => setTab("players")}
            onMouseEnter={() => setHovered("players")}
            onMouseLeave={() => setHovered(null)}
            className={`relative z-10 flex-1 cursor-pointer px-3 py-2.5 text-center font-heading text-sm tracking-wide transition-colors sm:text-base ${labelColor(
              "players"
            )}`}
          >
            PLAYERS
          </button>
          <button
            type="button"
            onClick={() => setTab("staff")}
            onMouseEnter={() => setHovered("staff")}
            onMouseLeave={() => setHovered(null)}
            className={`relative z-10 flex-1 cursor-pointer px-3 py-2.5 text-center font-heading text-sm tracking-wide transition-colors sm:text-base ${labelColor(
              "staff"
            )}`}
          >
            STAFF
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {rows.map((row, r) => (
          <ScrollReveal key={`row-${tab}-${r}`} delay={r * 150}>
            <div className="flex flex-wrap justify-center gap-6">
              {row.map((person, c) => (
                <div key={c} className={`basis-full shrink-0 grow-0 ${CARD_BASIS}`}>
                  <PersonCard person={person} />
                </div>
              ))}
            </div>
          </ScrollReveal>
        ))}

        {Array.from({ length: fillerRows }, (_, i) => (
          <div
            key={`filler-${i}`}
            className="invisible flex flex-wrap justify-center gap-6"
            aria-hidden="true"
          >
            <div className={`aspect-[3/4] basis-full shrink-0 grow-0 ${CARD_BASIS}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
