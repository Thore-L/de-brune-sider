"use client";

export default function ViewToggle({
  view,
  onChange,
}: {
  view: "list" | "map";
  onChange: (v: "list" | "map") => void;
}) {
  return (
    <div className="rounded-xl bg-[#2f2f2c] p-1 shadow">
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => onChange("list")}
          className={[
            "rounded-xl py-2.5 px-4 text-h1 font-normal text-left",
            view === "list" ? "text-[#b4584a]" : "text-[var(--color-text-light)]",
          ].join(" ")}
        >
          List View
        </button>
        <button
          onClick={() => onChange("map")}
          className={[
            "rounded-xl py-2.5 px-4 text-h1 font-normal text-right",
            view === "map" ? "text-[#b4584a]" : "text-[var(--color-text-light)]",
          ].join(" ")}
        >
          Map View
        </button>
      </div>
    </div>
  );
}
