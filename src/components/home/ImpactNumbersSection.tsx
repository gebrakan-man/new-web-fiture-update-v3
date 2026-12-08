"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Building2,
  CalendarClock,
  HeartHandshake,
  TrendingUp,
} from "lucide-react";
import { HOME_IMPACT_NUMBERS } from "@/data/home-data";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const STAT_ICONS = [CalendarClock, Building2, HeartHandshake, TrendingUp];

interface FolderStatCardProps {
  index: number;
  numericTarget: number;
  suffix: string;
  label: string;
  reducedMotion: boolean;
}

function FolderStatCard({
  index,
  numericTarget,
  suffix,
  label,
  reducedMotion,
}: FolderStatCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const frontSheetRef = useRef<HTMLDivElement>(null);
  const backSheetRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  const Icon = STAT_ICONS[index % STAT_ICONS.length];

  const handleActivate = () => {
    setActive(true);
    if (reducedMotion) return;

    if (cardRef.current) {
      gsap.to(cardRef.current, {
        y: -10,
        scale: 1.025,
        duration: 0.38,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
    if (frontSheetRef.current) {
      gsap.to(frontSheetRef.current, {
        y: -11,
        rotation: -1.2,
        duration: 0.42,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
    if (backSheetRef.current) {
      gsap.to(backSheetRef.current, {
        y: -7,
        rotation: 1.6,
        duration: 0.42,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
    if (iconRef.current) {
      gsap.to(iconRef.current, {
        scale: 1.12,
        duration: 0.36,
        ease: "back.out(1.8)",
        overwrite: "auto",
      });
    }
  };

  const handleDeactivate = () => {
    setActive(false);
    if (reducedMotion) return;

    if (cardRef.current) {
      gsap.to(cardRef.current, {
        y: 0,
        scale: 1,
        duration: 0.42,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
    if (frontSheetRef.current) {
      gsap.to(frontSheetRef.current, {
        y: 0,
        rotation: 0,
        duration: 0.42,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
    if (backSheetRef.current) {
      gsap.to(backSheetRef.current, {
        y: 0,
        rotation: 0,
        duration: 0.42,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
    if (iconRef.current) {
      gsap.to(iconRef.current, {
        scale: 1,
        duration: 0.35,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  };

  return (
    <div
      ref={cardRef}
      tabIndex={0}
      onMouseEnter={handleActivate}
      onMouseLeave={handleDeactivate}
      onFocus={handleActivate}
      onBlur={handleDeactivate}
      className={cn(
        "gsap-impact-folder group relative flex min-h-[252px] cursor-pointer flex-col justify-end overflow-hidden rounded-[28px] p-1.5 outline-none transition-shadow duration-400 focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2",
        active
          ? "shadow-[0_26px_54px_-16px_rgba(7,123,136,0.48),0_0_0_1px_rgba(155,223,223,0.65)]"
          : "shadow-[0_14px_34px_-16px_rgba(7,72,82,0.22),0_0_0_1px_rgba(255,255,255,0.72)]"
      )}
    >
      {/* Back Folder Shell — Idle frosted ice-mist vs Active vibrant brand teal-sky */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[28px] transition-opacity duration-400",
          active ? "opacity-0" : "opacity-100"
        )}
        style={{
          background:
            "linear-gradient(160deg, rgba(255,255,255,0.72) 0%, rgba(229,255,255,0.52) 55%, rgba(188,224,238,0.46) 100%)",
          boxShadow: "inset 0 1px 1px rgba(255,255,255,0.9)",
        }}
      />
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[28px] transition-opacity duration-400",
          active ? "opacity-100" : "opacity-0"
        )}
        style={{
          background:
            "linear-gradient(155deg, #07A3B1 0%, #53B1CB 48%, #0A7B88 100%)",
          boxShadow: "inset 0 1px 1px rgba(229,255,255,0.65)",
        }}
      />

      {/* Stacked Peeking Document Sheets inside the folder */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-3.5 h-28"
      >
        {/* Back Sheet */}
        <div
          ref={backSheetRef}
          className={cn(
            "absolute inset-x-3 top-0 h-20 rounded-t-2xl border transition-colors duration-400",
            active
              ? "border-white/70 bg-ice/75 shadow-sm"
              : "border-white/80 bg-white/65"
          )}
        />
        {/* Front Sheet with subtle visual bars + brand icon */}
        <div
          ref={frontSheetRef}
          className={cn(
            "absolute inset-x-0.5 top-2.5 flex h-24 items-start justify-between rounded-t-2xl border px-4 pt-3.5 transition-all duration-400",
            active
              ? "border-white bg-white shadow-[0_8px_22px_-10px_rgba(5,58,66,0.35)]"
              : "border-white/95 bg-white/92 shadow-[0_6px_16px_-10px_rgba(7,72,82,0.14)]"
          )}
        >
          {/* Minimal visual document bars (purely decorative, no extra copy) */}
          <div className="space-y-2 pt-1">
            <div
              className={cn(
                "h-2 w-16 rounded-full transition-colors duration-400",
                active ? "bg-teal-700/25" : "bg-teal-900/12"
              )}
            />
            <div
              className={cn(
                "h-1.5 w-24 rounded-full transition-colors duration-400",
                active ? "bg-teal-400/30" : "bg-teal-900/8"
              )}
            />
          </div>

          <div
            ref={iconRef}
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-400",
              active
                ? "bg-teal-700 text-white shadow-[0_6px_16px_-4px_rgba(10,123,136,0.55)]"
                : "bg-ice text-teal-700 ring-1 ring-teal-700/15"
            )}
          >
            <Icon className="h-4 w-4" strokeWidth={1.9} />
          </div>
        </div>
      </div>

      {/* Front Frosted-Glass Folder Pocket with Curved Folder-Tab Notch */}
      <div className="relative z-10 mt-14 w-full">
        {/* Clipped frosted glass body */}
        <div
          style={{ clipPath: "url(#impact-folder-pocket-clip)" }}
          className="relative min-h-[186px] w-full overflow-hidden rounded-b-[24px] px-5 pt-11 pb-6 backdrop-blur-xl transition-all duration-400 sm:px-6"
        >
          {/* Idle frosted glass surface */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 transition-opacity duration-400",
              active ? "opacity-0" : "opacity-100"
            )}
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.82) 0%, rgba(243,252,252,0.74) 55%, rgba(229,255,255,0.68) 100%)",
            }}
          />

          {/* Active highlighted on-brand frosted teal-sky glass surface */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 transition-opacity duration-400",
              active ? "opacity-100" : "opacity-0"
            )}
            style={{
              background:
                "linear-gradient(155deg, rgba(10,123,136,0.86) 0%, rgba(7,163,177,0.82) 52%, rgba(101,188,188,0.86) 100%)",
            }}
          />

          {/* Subtle top specular glass sheen */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-0 top-0 h-16 transition-opacity duration-400",
              active ? "opacity-45" : "opacity-65"
            )}
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0) 100%)",
            }}
          />

          {/* Card Stat Content (100% verbatim copy) */}
          <div className="relative z-10 flex h-full flex-col justify-between">
            <p
              className={cn(
                "font-heading tabular-nums text-[2.35rem] font-semibold leading-none tracking-[-0.035em] transition-colors duration-300 sm:text-[2.85rem]",
                active ? "text-white" : "text-teal-900"
              )}
            >
              <AnimatedCounter target={numericTarget} suffix={suffix} />
            </p>

            <div className="mt-5">
              <div
                aria-hidden="true"
                className={cn(
                  "mb-3 h-px w-full transition-colors duration-300",
                  active ? "bg-white/25" : "bg-teal-900/10"
                )}
              />
              <p
                className={cn(
                  "text-[14.5px] font-medium leading-snug transition-colors duration-300 sm:text-[15px]",
                  active ? "text-ice" : "text-teal-900/90"
                )}
              >
                {label}
              </p>
            </div>
          </div>
        </div>

        {/* Luminous Specular Rim along the Folder Tab Curve */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            d="M 0,10 C 0,3 3,0 10,0 L 38,0 C 45,0 48,11 55,11 L 92,11 C 97,11 100,14 100,20"
            fill="none"
            stroke={
              active ? "rgba(229, 255, 255, 0.72)" : "rgba(255, 255, 255, 0.92)"
            }
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </div>
  );
}

export function ImpactNumbersSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);

    const scope = sectionRef.current;
    if (!scope || mq.matches) {
      return () => mq.removeEventListener("change", onChange);
    }

    const ctx = gsap.context(() => {
      // Staggered folder card entrance
      gsap.from(".gsap-impact-folder", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gsap-impact-grid",
          start: "top 84%",
          once: true,
        },
      });

      // Active luminous cloud/sky ambient drift (on-brand ice/sky/mint/teal)
      gsap.to(".gsap-sky-orb-1", {
        x: 38,
        y: -22,
        scale: 1.08,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".gsap-sky-orb-2", {
        x: -44,
        y: 26,
        scale: 1.1,
        duration: 11.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".gsap-sky-orb-3", {
        x: 30,
        y: 20,
        scale: 1.06,
        duration: 13,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, scope);

    return () => {
      ctx.revert();
      mq.removeEventListener("change", onChange);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="impact-numbers"
      data-nav-theme="light"
      className="relative overflow-hidden py-22 text-[#1D323A] sm:py-30"
      style={{
        background:
          "linear-gradient(180deg, #E5FFFF 0%, #BCE0EE 40%, #D9F2EC 76%, #F5FFFF 100%)",
      }}
    >
      {/* Shared SVG ClipPath for the Frosted Folder Pocket Curve */}
      <svg
        aria-hidden="true"
        width="0"
        height="0"
        className="pointer-events-none absolute"
      >
        <defs>
          <clipPath
            id="impact-folder-pocket-clip"
            clipPathUnits="objectBoundingBox"
          >
            <path d="M 0,0.10 C 0,0.03 0.03,0 0.10,0 L 0.38,0 C 0.45,0 0.48,0.11 0.55,0.11 L 0.92,0.11 C 0.97,0.11 1,0.14 1,0.20 L 1,1 L 0,1 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Active Luminous Atmospheric Sky-Cloud Layers (On-Brand Teal/Sky/Mint/Ice) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Bright sunlit mist cloud top-left */}
        <div
          className="gsap-sky-orb-1 absolute -top-28 -left-16 h-[420px] w-[540px] rounded-full blur-[70px]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.92) 0%, rgba(229,255,255,0.68) 48%, rgba(188,224,238,0) 76%)",
          }}
        />
        {/* Luminous sky-teal drift top-right */}
        <div
          className="gsap-sky-orb-2 absolute -top-20 right-[-8%] h-[460px] w-[560px] rounded-full blur-[75px]"
          style={{
            background:
              "radial-gradient(circle, rgba(83,177,203,0.42) 0%, rgba(126,204,203,0.34) 45%, rgba(229,255,255,0) 75%)",
          }}
        />
        {/* Soft mint aurora cloud bottom-left */}
        <div
          className="gsap-sky-orb-3 absolute -bottom-28 left-[16%] h-[380px] w-[560px] rounded-full blur-[80px]"
          style={{
            background:
              "radial-gradient(circle, rgba(143,214,198,0.52) 0%, rgba(155,223,223,0.36) 50%, rgba(245,255,255,0) 78%)",
          }}
        />
        {/* Subtle luminous white cloud veil across upper middle */}
        <div
          className="absolute inset-x-0 top-12 mx-auto h-64 max-w-5xl rounded-full blur-[90px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,255,255,0.72) 0%, rgba(245,255,255,0) 74%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="gridora-eyebrow text-teal-800">
            {HOME_IMPACT_NUMBERS.eyebrow}
          </span>
          <h2 className="font-heading mt-4 text-[2.15rem] font-medium leading-[1.08] tracking-[-0.03em] text-[#1D323A] sm:text-[2.75rem] lg:text-[3.25rem]">
            {HOME_IMPACT_NUMBERS.heading}
          </h2>
        </div>

        <div className="gsap-impact-grid mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_IMPACT_NUMBERS.stats.map((stat, idx) => (
            <FolderStatCard
              key={stat.label}
              index={idx}
              numericTarget={stat.numericTarget}
              suffix={stat.suffix}
              label={stat.label}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>

        <div className="mt-12 max-w-3xl space-y-3">
          <p className="text-base leading-[1.65] text-ink-secondary sm:text-[17px]">
            {HOME_IMPACT_NUMBERS.body}
          </p>
          <p className="font-heading text-lg font-medium tracking-[-0.015em] text-teal-900 sm:text-xl">
            {HOME_IMPACT_NUMBERS.tagline}
          </p>
        </div>
      </div>
    </section>
  );
}
