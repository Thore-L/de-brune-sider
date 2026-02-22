"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  // Close on ESC
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      {/* HEADER */}
      <header className="relative z-[6000] shrink-0 bg-[#3b3b37] text-[var(--color-text-light)]">
        <div className="mx-auto flex h-20 max-w-xl items-center justify-between px-4">
          <Link href="/" className="text-h1 font-normal tracking-wide">
            De Brune Sider
          </Link>

          {/* Hamburger toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--color-bg-surface)]"
          >
            <div className="flex w-7 flex-col gap-1.5">
              <span className="h-0.5 w-full bg-[#2b2b28]" />
              <span className="h-0.5 w-full bg-[#2b2b28]" />
              <span className="h-0.5 w-full bg-[#2b2b28]" />
            </div>
          </button>
        </div>
      </header>

      {/* MENU OVERLAY */}
      {open && (
        <div className="fixed inset-0 z-[5500]">
          {/* Backdrop (below header) */}
          <button
            aria-label="Close menu"
            className="absolute left-0 right-0 top-20 bottom-0 bg-black/40"
            onClick={() => setOpen(false)}
          />

          {/* Menu panel */}
          <div className="absolute left-0 right-0 top-20">
            <div className="mx-auto max-w-xl px-4 pt-3">
              <div className="rounded-2xl bg-[var(--color-bg-surface)] p-4 text-[var(--color-text-dark)]">
                <nav className="flex flex-col gap-2">
                  <MenuLink href="/" onClick={() => setOpen(false)}>
                    Home
                  </MenuLink>

                  <MenuLink href="/bodegas" onClick={() => setOpen(false)}>
                    List
                  </MenuLink>

                  <MenuLink href="/about" onClick={() => setOpen(false)}>
                    About
                  </MenuLink>
                </nav>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function MenuLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="block rounded-xl bg-[var(--color-bg-surface)] py-3 text-center text-h1 font-normal"
    >
      {children}
    </Link>
  );
}
