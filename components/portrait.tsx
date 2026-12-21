import type { RaceId } from "@/lib/character";

const WASH: Record<RaceId, string> = {
  human: "#d7c4aa",
  elf: "#c5d0c2",
  dwarf: "#e0b56a",
  orc: "#b7c4a2",
  dragon: "#e0a088",
};

export function Portrait({ raceId, label }: { raceId?: RaceId; label: string }) {
  return (
    <div
      className="relative h-[214px] overflow-hidden rounded-2xl bg-[#d9d9d9]/60"
      role="img"
      aria-label={label}
    >
      {raceId ? (
        <svg viewBox="0 0 362 214" className="absolute inset-0 size-full" aria-hidden>
          <path d="M70 214c18-52 48-78 111-78s93 26 111 78" fill={WASH[raceId]} />
          <circle cx="181" cy="92" r="38" fill="#1b1e27" />
          {raceId === "elf" ? (
            <>
              <path d="M146 86l-22-8 16-16z" fill="#1b1e27" />
              <path d="M216 86l22-8-16-16z" fill="#1b1e27" />
            </>
          ) : null}
          {raceId === "dwarf" ? (
            <path d="M156 108h50c-2 22-12 34-25 34s-23-12-25-34z" fill={WASH[raceId]} />
          ) : null}
          {raceId === "orc" ? (
            <>
              <path d="M158 78h46l-4 10H162z" fill={WASH[raceId]} />
              <path d="M166 112l6 14 4-14" fill={WASH[raceId]} />
              <path d="M190 112l6 14 4-14" fill={WASH[raceId]} />
            </>
          ) : null}
          {raceId === "dragon" ? (
            <>
              <path d="M158 62l8 18 8-14 8 14 8-18-16 6z" fill={WASH[raceId]} />
              <path d="M168 96h26l-4 8h-18z" fill={WASH[raceId]} />
            </>
          ) : null}
          {raceId === "human" ? <path d="M164 70h34v8h-34z" fill={WASH[raceId]} opacity="0.85" /> : null}
        </svg>
      ) : null}
    </div>
  );
}
