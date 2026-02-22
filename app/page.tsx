"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Overlay from "../components/Overlay";
import BarDetailCard from "../components/BarDetailCard";
import type { Bar } from "../components/BarCard";
import { BARS } from "../data/bars";
import { isBarOpenNow } from "../lib/isOpenNow";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [selectedBarId, setSelectedBarId] = useState<string | null>(null);

  // Controls whether the dropdown is allowed to show
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const searchWrapRef = useRef<HTMLDivElement | null>(null);

  const selectedBar = useMemo(
    () => BARS.find((b) => b.id === selectedBarId) ?? null,
    [selectedBarId]
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const matches = BARS.filter((b) => b.name.toLowerCase().includes(q));
    return matches.slice(0, 3);
  }, [query]);

  function openFirstResult() {
    if (results.length === 0) return;
    setSelectedBarId(results[0].id);
    setDropdownOpen(false);
  }

  // Close dropdown on click/tap outside
  useEffect(() => {
    function onPointerDown(e: MouseEvent | TouchEvent) {
      const wrap = searchWrapRef.current;
      if (!wrap) return;

      const target = e.target as Node | null;
      if (target && !wrap.contains(target)) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown, { passive: true });

    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, []);

  const showResults =
    dropdownOpen && query.trim().length > 0 && results.length > 0;

  return (
    <div className="mx-auto max-w-xl px-4 py-6 text-[var(--color-text-light)]">
      {/* Logo */}
      <div className="mt-2 flex justify-center">
        <img
          src="/DBS_Logo.png"
          alt="De Brune Sider logo"
          className="h-56 w-auto max-w-full object-contain"
        />
      </div>

      {/* Search */}
      <div className="mt-8" ref={searchWrapRef}>
        <div className="relative">
          <input
            value={query}
            onFocus={() => setDropdownOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setDropdownOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                openFirstResult();
              }
              if (e.key === "Escape") {
                setDropdownOpen(false);
              }
            }}
            placeholder="Search"
            className="w-full rounded-xl bg-[var(--color-bg-muted)] px-6 py-4 text-left text-h1 font-normal text-[var(--color-text-light)] shadow outline-none placeholder:text-[var(--color-text-light)]/70"
          />

          {/* Autocomplete results */}
          {showResults && (
            <div className="mt-3 overflow-hidden rounded-xl bg-[var(--color-bg-surface)] text-[var(--color-text-dark)] shadow">
              {results.map((bar, idx) => {
                const openNow = isBarOpenNow(bar);

                return (
                  <button
                    key={bar.id}
                    onClick={() => {
                      setSelectedBarId(bar.id);
                      setDropdownOpen(false);
                    }}
                    className={[
                      "flex w-full items-start justify-between gap-3 px-5 py-4 text-left",
                      idx !== results.length - 1
                        ? "border-b border-black/10"
                        : "",
                    ].join(" ")}
                  >
                    <div>
                      <div className="text-h2 font-normal">{bar.name}</div>
                      <div className="mt-1 text-body font-normal opacity-70">
                        {bar.district}
                      </div>
                    </div>

                    <div
                      className={[
                        "shrink-0 rounded-xl px-3 py-1 text-body font-normal",
                        openNow
                          ? "bg-[var(--color-success)] text-[var(--color-text-light)]"
                          : "bg-[var(--color-danger)] text-[var(--color-text-light)]",
                      ].join(" ")}
                    >
                      {openNow ? "Åben" : "Lukket"}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Intro text card */}
      <div className="mt-8 rounded-2xl bg-[var(--color-bg-surface)] p-8 text-[var(--color-text-dark)] shadow">
        <p className="text-h3 font-normal leading-snug">
          De Brune Sider helps you explore Copenhagen’s bodegas.
          <br />
          Search by name, browse the map, and filter by features to find the
          right place.
          <br />
          <br />
          Celebrate collectiveness — and don’t let bodega culture disappear.
        </p>
      </div>

      {/* Bar detail overlay */}
      <Overlay open={!!selectedBar} onClose={() => setSelectedBarId(null)}>
        {selectedBar && (
          <BarDetailCard
            bar={selectedBar as Bar}
            onClose={() => setSelectedBarId(null)}
          />
        )}
      </Overlay>
    </div>
  );
}
