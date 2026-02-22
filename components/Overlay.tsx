"use client";

import { useEffect } from "react";

export default function Overlay({
  open,
  onClose,
  children,
  variant = "center",
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  variant?: "center" | "underHeader";
}) {
  // Close on ESC + prevent background scroll while open
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const containerClass =
  variant === "underHeader"
    ? "relative mx-auto flex h-full max-w-xl justify-center px-4 pt-24 pb-6"
    : "relative mx-auto flex h-full max-w-xl items-start justify-center px-4 pt-6";

  return (
    <div className="fixed inset-0 z-[7000]">
      {/* backdrop */}
      <button
        aria-label="Close overlay"
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />

      {/* content container */}
      <div className={containerClass}>{children}</div>
    </div>
  );
}
