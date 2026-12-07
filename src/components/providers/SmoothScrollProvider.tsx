"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  // Smooth one-off jump on in-page hash changes (native wheel scroll stays untouched)
  useEffect(() => {
    const handleHashChange = () => {
      const rawHash = window.location.hash;
      if (!rawHash) return;
      const target = document.getElementById(rawHash.slice(1));
      if (!target) return;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      target.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  // Reset scroll to top (or #hash target) on every route navigation
  useEffect(() => {
    const rawHash = window.location.hash;

    if (rawHash) {
      const frame = requestAnimationFrame(() => {
        const target = document.getElementById(rawHash.slice(1));
        if (target) {
          target.scrollIntoView({ behavior: "auto", block: "start" });
        } else {
          window.scrollTo({ top: 0 });
        }
      });
      return () => cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0 });
  }, [pathname]);

  return <>{children}</>;
}
