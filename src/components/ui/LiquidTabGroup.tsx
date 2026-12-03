"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface LiquidTabOption<T extends string> {
  value: T;
  label: string;
}

interface LiquidTabGroupProps<T extends string> {
  options: LiquidTabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  variant?: "light" | "dark";
  ariaLabel?: string;
  className?: string;
}

export function LiquidTabGroup<T extends string>({
  options,
  value,
  onChange,
  variant = "light",
  ariaLabel,
  className,
}: LiquidTabGroupProps<T>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pill, setPill] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
  }>({ left: 0, top: 0, width: 0, height: 0 });

  useLayoutEffect(() => {
    const updatePill = () => {
      const el = tabRefs.current[value];
      if (el) {
        setPill({
          left: el.offsetLeft,
          top: el.offsetTop,
          width: el.offsetWidth,
          height: el.offsetHeight,
        });
      }
    };

    updatePill();
    const ro = new ResizeObserver(updatePill);
    if (containerRef.current) {
      ro.observe(containerRef.current);
    }
    window.addEventListener("resize", updatePill);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updatePill);
    };
  }, [value, options]);

  const isDark = variant === "dark";

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "relative inline-flex flex-wrap items-center gap-1 rounded-2xl p-1.5 sm:rounded-full",
        isDark
          ? "bg-white/[0.08] ring-1 ring-white/15 backdrop-blur-md"
          : "bg-[#E9F2F0] ring-1 ring-[#07A3B1]/15",
        className
      )}
    >
      {/* Sliding liquid-glass pill indicator */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-0 left-0 rounded-full transition-[transform,width,height] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isDark
            ? "bg-gradient-to-b from-[#E4F6F1] via-[#8FD6C6] to-[#74C4B3] shadow-[inset_0_1px_1px_rgba(255,255,255,0.85),0_4px_18px_rgba(143,214,198,0.28)]"
            : "bg-gradient-to-b from-[#08B3C2] via-[#07A3B1] to-[#068996] shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_6px_16px_-4px_rgba(7,163,177,0.38)]"
        )}
        style={{
          transform: `translate3d(${pill.left}px, ${pill.top}px, 0)`,
          width: pill.width > 0 ? `${pill.width}px` : undefined,
          height: pill.height > 0 ? `${pill.height}px` : undefined,
          opacity: pill.width > 0 ? 1 : 0,
        }}
      />

      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            ref={(node) => {
              tabRefs.current[opt.value] = node;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              "relative z-10 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A7B88] sm:text-sm",
              isDark
                ? active
                  ? "text-[#07191F]"
                  : "text-[#C5D8DB] hover:bg-white/[0.08] hover:text-white"
                : active
                  ? "text-white"
                  : "text-[#506C73] hover:bg-white/60 hover:text-[#062830]"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
