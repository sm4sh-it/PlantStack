"use client";

import { useEffect, useRef, useState } from "react";
import { Info } from "lucide-react";

type InfoTooltipProps = {
  text: string;
  align?: "center" | "left" | "right";
  label?: string;
};

/** Accessible hover/tap info popover that stays within mobile viewports. */
export default function InfoTooltip({
  text,
  align = "center",
  label = "Info",
}: InfoTooltipProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", handleOutside);
    return () => document.removeEventListener("pointerdown", handleOutside);
  }, [open]);

  const posClass =
    align === "left"
      ? "left-0"
      : align === "right"
        ? "right-0"
        : "left-1/2 -translate-x-1/2";

  return (
    <span ref={wrapRef} className="relative inline-flex items-center group/tip">
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen((prev) => !prev);
        }}
        className="inline-flex items-center justify-center rounded-full p-0.5 text-text-muted hover:text-brand focus-visible:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand transition-colors cursor-help"
      >
        <Info size={14} aria-hidden="true" />
      </button>
      <span
        role="tooltip"
        className={`absolute ${posClass} bottom-full mb-2 w-64 max-w-[calc(100vw-3rem)] p-2.5 bg-neutral-900 text-white text-[11px] leading-relaxed font-normal rounded-lg shadow-lg border border-neutral-800 z-50 pointer-events-none transition-all duration-150 ${
          open
            ? "opacity-100 visible"
            : "opacity-0 invisible group-hover/tip:opacity-100 group-hover/tip:visible group-focus-within/tip:opacity-100 group-focus-within/tip:visible"
        }`}
      >
        {text}
      </span>
    </span>
  );
}
