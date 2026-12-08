"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Building2,
  CalendarClock,
  Film,
  HeartHandshake,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const SERVICE_STAT_ICONS = [
  CalendarClock,
  Building2,
  Film,
  Sparkles,
  HeartHandshake,
  TrendingUp,
];

interface StatItem {
  value: string;
  label: string;
}

function ServiceGlassStatCard({
  index,
  value,
  label,
  reducedMotion,
}: {
  index: number;
  value: string;
  label: string;
  reducedMotion: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  const Icon = SERVICE_STAT_ICONS[index % SERVICE_STAT_ICONS.length];

  const handleActivate = () => {
    setActive(true);
    if (reducedMotion) return;

    if (cardRef.current) {
      gsap.to(cardRef.current, {
        y: -8,
        scale: 1.02,
        duration: 0.36,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
    if (sheetRef.current) {
      gsap.to(sheetRef.current, {
        y: -9,
        rotation: 1.2,
        duration: 0.4,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
    if (iconRef.current) {
      gsap.to(iconRef.current, {
        scale: 1.12,
        duration: 0.35,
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
        duration: 0.4,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
    if (sheetRef.current) {
      gsap.to(sheetRef.current, {
        y: 0,
        rotation: 0,
        duration: 0.4,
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
        "gsap-svc-stat-card group relative flex min-h-[178px] cursor-pointer flex-col justify-end overflow-hidden rounded-[24px] p-1.5 outline-none transition-shadow duration-400 focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2",
        active
          ? "shadow-[0_22px_46px_-16px_rgba(7,123,136,0.42),0_0_0_1.5px_rgba(155,223,223,0.72)]"
          : "shadow-[0_8px_22px_-14px_rgba(7,72,82,0.12),0_0_0_1.5px_rgba(255,255,255,0.88)]"
      )}
    >
      {/* Back Shell — Idle frosted ice vs Active on-brand teal-sky gradient */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[24px] transition-opacity duration-400",
          active ? "opacity-0" : "opacity-100"
        )}
        style={{
          background:
            "linear-gradient(155deg, rgba(255,255,255,0.78) 0%, rgba(229,255,255,0.56) 55%, rgba(188,224,238,0.44) 100%)",
          boxShadow: "inset 0 1px 1px rgba(255,255,255,0.92)",
        }}
      />
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[24px] transition-opacity duration-400",
          active ? "opacity-100" : "opacity-0"
        )}
        style={{
          background:
            "linear-gradient(150deg, #07A3B1 0%, #53B1CB 50%, #0A7B88 100%)",
          boxShadow: "inset 0 1px 1px rgba(229,255,255,0.65)",
        }}
      />

      {/* Peeking Landscape Sheet with Top-Left Icon Pill (distinct mirrored layout vs Homepage) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3.5 top-2.5 h-20"
      >
        <div
          ref={sheetRef}
          className={cn(
            "flex h-16 items-start justify-between rounded-t-2xl border px-3.5 pt-2.5 transition-all duration-400",
            active
              ? "border-white bg-white shadow-[0_6px_18px_-8px_rgba(5,58,66,0.32)]"
              : "border-white/95 bg-white/90 shadow-[0_4px_12px_-8px_rgba(7,72,82,0.12)]"
          )}
        >
          <div
            ref={iconRef}
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors duration-400",
              active
                ? "bg-teal-700 text-white shadow-[0_6px_14px_-4px_rgba(10,123,136,0.5)]"
                : "bg-ice text-teal-700 ring-1 ring-teal-700/15"
            )}
          >
            <Icon className="h-4 w-4" strokeWidth={1.9} />
          </div>

          <div className="flex flex-col items-end gap-1.5 pt-1">
            <div
              className={cn(
                "h-1.5 w-14 rounded-full transition-colors duration-400",
                active ? "bg-teal-700/25" : "bg-teal-900/12"
              )}
            />
            <div
              className={cn(
                "h-1.5 w-20 rounded-full transition-colors duration-400",
                active ? "bg-teal-400/30" : "bg-teal-900/8"
              )}
            />
          </div>
        </div>
      </div>

      {/* Front Frosted-Glass Pocket with Mirrored Right-Raised Tab Notch */}
      <div className="relative z-10 mt-10 w-full">
        <div
          style={{ clipPath: "url(#service-stat-pocket-clip)" }}
          className="relative min-h-[126px] w-full overflow-hidden rounded-b-[20px] px-5 pt-8 pb-5 backdrop-blur-xl transition-all duration-400"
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
                "linear-gradient(180deg, rgba(255,255,255,0.86) 0%, rgba(243,252,252,0.78) 60%, rgba(229,255,255,0.72) 100%)",
            }}
          />
          {/* Active vibrant on-brand frosted teal-sky glass surface */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 transition-opacity duration-400",
              active ? "opacity-100" : "opacity-0"
            )}
            style={{
              background:
                "linear-gradient(155deg, rgba(10,123,136,0.88) 0%, rgba(7,163,177,0.84) 55%, rgba(101,188,188,0.86) 100%)",
            }}
          />
          {/* Specular top glass sheen */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-0 top-0 h-12 transition-opacity duration-400",
              active ? "opacity-40" : "opacity-65"
            )}
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.78) 0%, rgba(255,255,255,0) 100%)",
            }}
          />

          <div className="relative z-10 flex h-full flex-col justify-between">
            <p
              className={cn(
                "font-heading tabular-nums text-3xl font-semibold leading-none tracking-[-0.03em] transition-colors duration-300 sm:text-[2.25rem]",
                active ? "text-white" : "text-teal-900"
              )}
            >
              {value}
            </p>
            <div className="mt-3.5">
              <div
                aria-hidden="true"
                className={cn(
                  "mb-2.5 h-px w-full transition-colors duration-300",
                  active ? "bg-white/25" : "bg-teal-900/10"
                )}
              />
              <p
                className={cn(
                  "text-sm font-medium leading-snug transition-colors duration-300",
                  active ? "text-ice" : "text-teal-900/85"
                )}
              >
                {label}
              </p>
            </div>
          </div>
        </div>

        {/* Luminous Specular Rim along the Mirrored Right-Tab Curve */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            d="M 0,22 C 0,15 3,12 8,12 L 48,12 C 55,12 58,0 65,0 L 92,0 C 97,0 100,4 100,12"
            fill="none"
            stroke={
              active ? "rgba(229, 255, 255, 0.72)" : "rgba(255, 255, 255, 0.94)"
            }
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </div>
  );
}

export function ServiceFeaturedStatsBand({
  stats,
  disclaimer,
}: {
  stats: StatItem[];
  disclaimer?: string;
}) {
  const bandRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);

    const scope = bandRef.current;
    if (!scope || mq.matches) {
      return () => mq.removeEventListener("change", onChange);
    }

    const ctx = gsap.context(() => {
      gsap.from(".gsap-svc-stat-card", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: scope,
          start: "top 88%",
          once: true,
        },
      });

      gsap.to(".gsap-svc-sky-1", {
        x: 34,
        y: -18,
        scale: 1.07,
        duration: 9.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".gsap-svc-sky-2", {
        x: -36,
        y: 20,
        scale: 1.08,
        duration: 11.5,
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
    <div
      ref={bandRef}
      className="relative overflow-hidden border-b border-teal-900/10 py-14 sm:py-16"
      style={{
        background:
          "linear-gradient(180deg, #E5FFFF 0%, #BCE0EE 45%, #D9F2EC 82%, #F5FFFF 100%)",
      }}
    >
      {/* Shared SVG ClipPath for Mirrored Right-Tab Frosted Pocket */}
      <svg
        aria-hidden="true"
        width="0"
        height="0"
        className="pointer-events-none absolute"
      >
        <defs>
          <clipPath
            id="service-stat-pocket-clip"
            clipPathUnits="objectBoundingBox"
          >
            <path d="M 0,0.22 C 0,0.15 0.03,0.12 0.08,0.12 L 0.48,0.12 C 0.55,0.12 0.58,0 0.65,0 L 0.92,0 C 0.97,0 1,0.04 1,0.12 L 1,1 L 0,1 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Active Luminous Atmospheric Sky-Cloud Gradient Orbs (On-Brand Palette) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="gsap-svc-sky-1 absolute -top-24 left-[8%] h-72 w-[460px] rounded-full blur-[70px]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(229,255,255,0.65) 50%, rgba(188,224,238,0) 76%)",
          }}
        />
        <div
          className="gsap-svc-sky-2 absolute -bottom-24 right-[6%] h-80 w-[480px] rounded-full blur-[75px]"
          style={{
            background:
              "radial-gradient(circle, rgba(83,177,203,0.36) 0%, rgba(143,214,198,0.42) 50%, rgba(245,255,255,0) 76%)",
          }}
        />
      </div>

      <div className="xweather-container relative z-10">
        <div
          className={cn(
            "grid gap-5",
            stats.length >= 4 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-3"
          )}
        >
          {stats.map((st, idx) => (
            <ServiceGlassStatCard
              key={st.value + st.label}
              index={idx}
              value={st.value}
              label={st.label}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
        {disclaimer && (
          <p className="mt-5 text-xs italic text-ink-secondary">{disclaimer}</p>
        )}
      </div>
    </div>
  );
}
