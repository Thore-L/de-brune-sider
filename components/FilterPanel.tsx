"use client";

export type Filters = {
  smoking: boolean;
  accessible: boolean;
  billiards: boolean;
  openNow: boolean;
  districts: Record<string, boolean>;
};

const DISTRICTS = [
  "Sydhavn",
  "Frederiksberg",
  "Christianshavn",
];

export default function FilterPanel({
  value,
  onChange,
  onApply,
  onClose,
}: {
  value: Filters;
  onChange: (v: Filters) => void;
  onApply: () => void;
  onClose: () => void;
}) {
  const toggle = (key: keyof Omit<Filters, "districts">) => {
    onChange({ ...value, [key]: !value[key] });
  };

  const toggleDistrict = (d: string) => {
    onChange({
      ...value,
      districts: { ...value.districts, [d]: !value.districts[d] },
    });
  };

  return (
    <div
      className={[
        // Width: full on small screens, but bounded so it feels like your design
        "w-full max-w-md",
        "rounded-2xl bg-[#f3efdc] text-[#1c1c1a] shadow",
        // Make it a vertical layout where body scrolls but footer stays
        "flex max-h-[calc(100dvh-10rem)] flex-col",
      ].join(" ")}
    >
      {/* Header (non-scrolling) */}
      <div className="flex items-center justify-between px-5 py-4">
        <div className="text-h1 font-normal">Filter</div>
        <button
          onClick={onClose}
          aria-label="Close"
          className="h-12 w-12 rounded-xl bg-[#6b6a5c]/20 text-h1 font-normal"
        >
          ×
        </button>
      </div>

      {/* Body (scrolling) */}
      <div className="flex-1 overflow-y-auto px-6 pb-6">
        <SectionTitle>Features</SectionTitle>
        <CheckRow label="Smoking" checked={value.smoking} onClick={() => toggle("smoking")} />
        <CheckRow label="Accessible" checked={value.accessible} onClick={() => toggle("accessible")} />
        <CheckRow label="Billiards" checked={value.billiards} onClick={() => toggle("billiards")} />
        <CheckRow label="Open Now" checked={value.openNow} onClick={() => toggle("openNow")} />

        <SectionTitle>District</SectionTitle>
        {DISTRICTS.map((d) => (
          <CheckRow
            key={d}
            label={d}
            checked={!!value.districts[d]}
            onClick={() => toggleDistrict(d)}
          />
        ))}
      </div>

      {/* Footer (non-scrolling, always inside the card) */}
      <div className="px-6 pb-6">
        <button
          onClick={onApply}
          className="w-full rounded-2xl bg-[#2f2f2c] py-4 text-h1 font-normal text-[#f3efdc] shadow"
        >
          Apply
        </button>
      </div>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <div className="mt-2 text-h1 font-normal underline">{children}</div>;
}

function CheckRow({
  label,
  checked,
  onClick,
}: {
  label: string;
  checked: boolean;
  onClick: () => void;
}) {
  return (
    <button onClick={onClick} className="mt-4 flex w-full items-center gap-4 text-left">
      <div
        className={[
          "h-10 w-10 rounded-md border-4",
          checked ? "border-[#2f2f2c] bg-[#2f2f2c]" : "border-[#6b6a5c]",
        ].join(" ")}
        aria-hidden="true"
      />
      <div className="text-h1 font-normal">{label}</div>
    </button>
  );
}
