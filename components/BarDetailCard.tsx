"use client";

import type { Bar } from "./BarCard";
import { isBarOpenNow } from "../lib/isOpenNow";

const ICONS = {
  accessible: "/icons/wheelchair-icon.svg",
  smoking: "/icons/smoking-icon.svg",
  billiards: "/icons/billard-icon.svg",
  bordfodbold: "/icons/bordfodbold-icon.svg",
  jukebox: "/icons/jukebox-icon.svg",
  food: "/icons/food-icon.svg",
  beer: "/icons/beer-icon.svg",
} as const;

export default function BarDetailCard({
  bar,
  onClose,
}: {
  bar: Bar;
  onClose: () => void;
}) {
  const openNow = isBarOpenNow(bar);

  return (
    <div className="w-full max-w-md rounded-2xl bg-[#f3efdc] p-4 text-[#1c1c1a] shadow">
      <div className="flex items-start justify-between">
        <div
          className={[
            "rounded-xl px-4 py-2 text-body font-normal",
            openNow
              ? "bg-[var(--color-success)] text-[var(--color-text-light)]"
              : "bg-[var(--color-danger)] text-[var(--color-text-light)]",
          ].join(" ")}
        >
          {openNow ? "Åben" : "Lukket"}
        </div>

        <button
          onClick={onClose}
          aria-label="Close"
          className="h-12 w-12 rounded-xl bg-[#6b6a5c]/20 text-3xl"
        >
          ×
        </button>
      </div>

      <div className="mt-6 max-h-[70vh] overflow-y-auto px-2 pb-2">
        <div className="text-h1 font-normal">{bar.name}</div>
        <div className="mt-2 text-h2 font-normal opacity-70">{bar.location}</div>
        <div className="mt-1 text-h2 font-normal opacity-70">{bar.district}</div>

        <div className="mt-6 text-h2 font-normal opacity-80">Features</div>

        <div className="mt-3 space-y-3">
          <FeatureRow
            iconSrc={ICONS.accessible}
            label="Wheelchair accessible"
            active={bar.features.accessible}
            inactiveLabel="Not accessible"
          />
          <FeatureRow
            iconSrc={ICONS.smoking}
            label="Smoking"
            active={bar.features.smoking}
            inactiveLabel="No smoking"
          />
          <FeatureRow
            iconSrc={ICONS.billiards}
            label="Billiards"
            active={bar.features.billiards}
            inactiveLabel="No billiards"
          />
          <FeatureRow
            iconSrc={ICONS.bordfodbold}
            label="Bordfodbold"
            active={bar.features.bordfodbold}
            inactiveLabel="No bordfodbold"
          />
          <FeatureRow
            iconSrc={ICONS.jukebox}
            label="Jukebox"
            active={bar.features.jukebox}
            inactiveLabel="No jukebox"
          />
          <FeatureRow
            iconSrc={ICONS.food}
            label="Food"
            active={bar.features.food}
            inactiveLabel="No food"
          />

          <div className="flex items-center gap-4 text-h2 font-normal">
            <Icon iconSrc={ICONS.beer} active />
            <div>
              Cheapest Beer:{" "}
              {typeof bar.cheapestBeerDkk === "number"
                ? `${bar.cheapestBeerDkk} DKK`
                : "Unknown"}
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-[#1c1c1a]/20 pt-5" />

        <HoursRow day="Monday" value={bar.hours.monday} />
        <HoursRow day="Tuesday" value={bar.hours.tuesday} />
        <HoursRow day="Wednesday" value={bar.hours.wednesday} />
        <HoursRow day="Thursday" value={bar.hours.thursday} />
        <HoursRow day="Friday" value={bar.hours.friday} />
        <HoursRow day="Saturday" value={bar.hours.saturday} />
        <HoursRow day="Sunday" value={bar.hours.sunday} />

        <div className="mt-6 border-t border-[#1c1c1a]/20 pt-5" />

        <div className="text-body font-normal opacity-70">
          Sidst opdateret: {bar.updatedAt}
        </div>
      </div>
    </div>
  );
}

function FeatureRow({
  iconSrc,
  label,
  active,
  inactiveLabel,
}: {
  iconSrc: string;
  label: string;
  active: boolean;
  inactiveLabel: string;
}) {
  return (
    <div className="flex items-center gap-4 text-h2 font-normal">
      <Icon iconSrc={iconSrc} active={active} />
      <div className={active ? "" : "opacity-70"}>
        {active ? label : inactiveLabel}
      </div>
    </div>
  );
}

function Icon({ iconSrc, active }: { iconSrc: string; active: boolean }) {
  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d7d2b8]">
      <img
        src={iconSrc}
        alt=""
        className={["h-7 w-7", active ? "opacity-100" : "opacity-35"].join(" ")}
      />
    </div>
  );
}

function HoursRow({ day, value }: { day: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 py-1 text-body font-normal">
      <div className="opacity-80">{day}:</div>
      <div className="tabular-nums">{value}</div>
    </div>
  );
}
