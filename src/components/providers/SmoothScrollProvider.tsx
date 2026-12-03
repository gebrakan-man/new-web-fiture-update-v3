"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

const HEADER_OFFSET = -88;

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const handleHashChange = () => {
      const rawHash = window.location.hash;
      if (!rawHash) return;
      const target = document.getElementById(rawHash.slice(1));
      if (target) {
        lenis.scrollTo(target, { offset: HEADER_OFFSET, immediate: false });
      }
    };

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Reset scroll to top (or exact #hash target) on every route navigation
  useEffect(() => {
    const lenis = lenisRef.current;
    const rawHash = window.location.hash;

    if (rawHash) {
      // Wait for new page DOM to paint before scrolling to the hash target
      const frame = requestAnimationFrame(() => {
        const target = document.getElementById(rawHash.slice(1));
        if (target) {
          if (lenis) {
            lenis.scrollTo(target, { offset: HEADER_OFFSET, immediate: true });
          } else {
            target.scrollIntoView();
          }
        } else {
          if (lenis) lenis.scrollTo(0, { immediate: true });
          window.scrollTo(0, 0);
        }
      });
      return () => cancelAnimationFrame(frame);
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    }
    window.scrollTo(0, 0);
  }, [pathname]);

  return <>{children}</>;
}
