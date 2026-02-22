"use client";

import { isBarOpenNow } from "../lib/isOpenNow";

export type OpeningHours = {
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
  saturday: string;
  sunday: string;
};

export type Bar = {
  id: string;
  name: string;
  location: string;
  district: string;
  lat: number;
  lng: number;

  updatedAt: string;

  cheapestBeerDkk?: number;

  features: {
    accessible: boolean;
    smoking: boolean;
    billiards: boolean;
    bordfodbold: boolean;
    jukebox: boolean;
    food: boolean;
  };

  hours: OpeningHours;
};

const ICONS = {
  accessible: "/icons/wheelchair-icon.svg",
  smoking: "/icons/smoking-icon.svg",
  billiards: "/icons/billard-icon.svg",
} as const;

export default function BarCard({
  bar,
  onClick,
}: {
  bar: Bar;
  onClick: () => void;
}) {
  const openNow = isBarOpenNow(bar);

  return (
    <button
      onClick={onClick}
      className="w-full rounded-2xl bg-[#f3efdc] p-5 text-left text-[#1c1c1a] shadow"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-h1 font-normal">{bar.name}</div>
          <div className="mt-1 text-h2 font-normal opacity-70">
            {bar.location}
          </div>
        </div>

        <div
          className={[
            "shrink-0 rounded-xl px-4 py-2 text-body font-normal",
            openNow
              ? "bg-[var(--color-success)] text-[var(--color-text-light)]"
              : "bg-[var(--color-danger)] text-[var(--color-text-light)]",
          ].join(" ")}
        >
          {openNow ? "Åben" : "Lukket"}
        </div>
      </div>

      <div className="mt-4 flex gap-3">
        <IconPill iconSrc={ICONS.accessible} active={bar.features.accessible} />
        <IconPill iconSrc={ICONS.smoking} active={bar.features.smoking} />
        <IconPill iconSrc={ICONS.billiards} active={bar.features.billiards} />
      </div>

      <div className="mt-4 text-body font-normal opacity-70">
        Sidst opdateret: {bar.updatedAt}
      </div>
    </button>
  );
}

function IconPill({ iconSrc, active }: { iconSrc: string; active: boolean }) {
  return (
    <div className="flex h-12 w-16 items-center justify-center rounded-xl bg-[#d7d2b8]">
      <img
        src={iconSrc}
        alt=""
        className={["h-7 w-7", active ? "opacity-100" : "opacity-35"].join(" ")}
      />
    </div>
  );
}
