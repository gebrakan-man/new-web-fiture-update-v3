"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  ArrowUpRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Film,
  Globe2,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { FEATURED_VIDEOS, HOMEPAGE_CORE_SERVICES } from "@/data/site-data";
import { useVideoModal } from "@/components/providers/VideoModalProvider";
import { PatientDiscoveryMap } from "@/components/shared/PatientDiscoveryMap";
import { cn } from "@/lib/utils";

type ClinicProfileKey = "aesthetic" | "specialist" | "medical-group";

interface WorkspaceProfile {
  label: string;
  subtitle: string;
  kpis: { title: string; value: string; unit?: string }[];
  chartPoints: number[];
  trajectoryLabel: string;
  mix: { label: string; pct: number; color: string }[];
  featuredVideoIdx: number;
}

const WORKSPACE_PROFILES: Record<ClinicProfileKey, WorkspaceProfile> = {
  aesthetic: {
    label: "Aesthetic & Skin",
    subtitle: "Singapore aesthetic clinic blueprint · HCSA & MOH aligned",
    kpis: [
      { title: "Monthly doctor reels", value: "8–12", unit: "films" },
      { title: "Compliance review", value: "100%", unit: "HCSA" },
      { title: "Condition SEO hubs", value: "24", unit: "pages" },
    ],
    chartPoints: [24, 38, 52, 68, 82, 94],
    trajectoryLabel: "Month 6 · Organic + Search Momentum",
    mix: [
      { label: "Doctor-led Reels", pct: 38, color: "#0A7B88" },
      { label: "Medical SEO & SEM", pct: 31, color: "#08506D" },
      { label: "Meta Lead Ads", pct: 21, color: "#5EC2B1" },
      { label: "KOL & Profile", pct: 10, color: "#9AB7BC" },
    ],
    featuredVideoIdx: 0,
  },
  specialist: {
    label: "Specialist Practice",
    subtitle: "Orchard & Novena specialist blueprint · Doctor-led authority",
    kpis: [
      { title: "Condition videos", value: "6–10", unit: "films" },
      { title: "GP referral reach", value: "450+", unit: "GPs" },
      { title: "Clinical languages", value: "4", unit: "in-house" },
    ],
    chartPoints: [18, 34, 49, 64, 79, 91],
    trajectoryLabel: "Month 6 · Specialist Authority Lift",
    mix: [
      { label: "Medical SEO & SEM", pct: 42, color: "#08506D" },
      { label: "Doctor-led Video", pct: 29, color: "#0A7B88" },
      { label: "GP Partnerships", pct: 19, color: "#5EC2B1" },
      { label: "Social Stewardship", pct: 10, color: "#9AB7BC" },
    ],
    featuredVideoIdx: 1,
  },
  "medical-group": {
    label: "Medical Group",
    subtitle: "Multi-branch SG & MY blueprint · Unified governance",
    kpis: [
      { title: "Multi-branch films", value: "16–24", unit: "/ month" },
      { title: "HCSA governance", value: "100%", unit: "centralised" },
      { title: "Regional markets", value: "SG · MY", unit: "active" },
    ],
    chartPoints: [30, 44, 59, 74, 86, 97],
    trajectoryLabel: "Month 6 · Multi-Branch Scale",
    mix: [
      { label: "Doctor-led Video", pct: 34, color: "#0A7B88" },
      { label: "Multi-Branch SEO", pct: 32, color: "#08506D" },
      { label: "Regional Paid Ads", pct: 24, color: "#5EC2B1" },
      { label: "GP & Pharma", pct: 10, color: "#9AB7BC" },
    ],
    featuredVideoIdx: 2,
  },
};

const PROFILE_KEYS: ClinicProfileKey[] = [
  "aesthetic",
  "specialist",
  "medical-group",
];

function buildSmoothPath(points: number[]) {
  const width = 460;
  const height = 165;
  const padX = 16;
  const padY = 16;
  const stepX = (width - padX * 2) / (points.length - 1);
  const coords = points.map((val, idx) => ({
    x: padX + idx * stepX,
    y: height - padY - (val / 100) * (height - padY * 2),
  }));

  const line = coords
    .map((pt, i) => (i === 0 ? `M ${pt.x} ${pt.y}` : `L ${pt.x} ${pt.y}`))
    .join(" ");
  const last = coords[coords.length - 1];
  const first = coords[0];
  const area = `${line} L ${last.x} ${height - padY} L ${first.x} ${height - padY} Z`;

  return { line, area, last, coords };
}

export function WorkspaceSection() {
  const [profile, setProfile] = useState<ClinicProfileKey>("aesthetic");
  const [slideDir, setSlideDir] = useState<"right" | "left" | "none">("none");
  const { openVideo } = useVideoModal();

  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  useLayoutEffect(() => {
    const updatePill = () => {
      const el = tabRefs.current[profile];
      if (el) {
        setPillStyle({ left: el.offsetLeft, width: el.offsetWidth });
      }
    };
    updatePill();
    window.addEventListener("resize", updatePill);
    return () => window.removeEventListener("resize", updatePill);
  }, [profile]);

  const switchProfile = (nextKey: ClinicProfileKey) => {
    if (nextKey === profile) return;
    const prevIdx = PROFILE_KEYS.indexOf(profile);
    const nextIdx = PROFILE_KEYS.indexOf(nextKey);
    setSlideDir(nextIdx > prevIdx ? "right" : "left");
    setProfile(nextKey);
  };

  const stepProfile = (delta: -1 | 1) => {
    const currentIdx = PROFILE_KEYS.indexOf(profile);
    const nextIdx =
      (currentIdx + delta + PROFILE_KEYS.length) % PROFILE_KEYS.length;
    setSlideDir(delta > 0 ? "right" : "left");
    setProfile(PROFILE_KEYS[nextIdx]);
  };

  const data = WORKSPACE_PROFILES[profile];
  const featuredFilm =
    FEATURED_VIDEOS[data.featuredVideoIdx] ?? FEATURED_VIDEOS[0];
  const { line, area, last } = buildSmoothPath(data.chartPoints);

  const chartScopeRef = useRef<HTMLDivElement | null>(null);
  const dashboardScopeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const scope = dashboardScopeRef.current ?? chartScopeRef.current;
    if (!scope) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const kpiCards = scope.querySelectorAll<HTMLElement>(".gsap-kpi-card");
      if (kpiCards.length) {
        gsap.fromTo(
          kpiCards,
          { y: 10, opacity: 0.55 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.06,
            ease: "power2.out",
            clearProps: "transform,opacity",
          }
        );
      }

      const mixSegs = scope.querySelectorAll<HTMLElement>(".gsap-mix-seg");
      if (mixSegs.length) {
        gsap.fromTo(
          mixSegs,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 0.65,
            stagger: 0.055,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }

      const chartLine = scope.querySelector<SVGPathElement>(".gsap-v1-line");
      const chartArea = scope.querySelector<SVGPathElement>(".gsap-v1-area");
      const chartDot = scope.querySelector<SVGCircleElement>(".gsap-v1-dot");
      const chartRing = scope.querySelector<SVGCircleElement>(".gsap-v1-ring");
      if (chartLine) {
        const len = chartLine.getTotalLength();
        gsap.set(chartLine, { strokeDasharray: len, strokeDashoffset: len });
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.to(chartLine, { strokeDashoffset: 0, duration: 0.9 });
        if (chartArea) {
          tl.fromTo(chartArea, { opacity: 0 }, { opacity: 1, duration: 0.65 }, 0.2);
        }
        if (chartDot) {
          tl.fromTo(
            chartDot,
            { scale: 0, transformOrigin: "center center" },
            { scale: 1, duration: 0.45, ease: "back.out(2.2)" },
            0.7
          );
        }
        if (chartRing) {
          tl.fromTo(
            chartRing,
            { scale: 0.6, opacity: 0.7, transformOrigin: "center center" },
            { scale: 2.1, opacity: 0, duration: 1.4, repeat: -1, ease: "power2.out" },
            0.85
          );
        }
      }
    }, scope);

    return () => ctx.revert();
  }, [profile]);

  return (
    <section
      id="product"
      data-nav-theme="light"
      className="bg-grad-ice relative overflow-hidden py-24 text-[#1D323A] sm:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -top-20 left-1/4 h-96 w-96 rounded-full bg-glass-teal/35 blur-[60px]" />
      <div aria-hidden="true" className="pointer-events-none absolute right-12 bottom-1/3 h-80 w-80 rounded-full bg-sky/45 blur-[60px]" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="gridora-eyebrow">Our services</span>
          <h2 className="font-heading mt-4 text-[2.15rem] font-medium leading-[1.08] tracking-[-0.03em] text-[#1D323A] sm:text-[2.75rem] lg:text-[3.25rem]">
            Everything Your Healthcare Brand
            <br className="hidden sm:block" /> Needs to Grow.
          </h2>
          <p className="mt-4 text-base leading-[1.6] text-ink-secondary sm:text-[17px]">
            From patient acquisition and brand positioning to creative
            production and AI-powered digital visibility, we bring your
            healthcare marketing needs together under one integrated strategy.
          </p>
        </div>

        {/* Steady Profile Switcher — Glass Chip Container */}
        <div className="mt-9 flex justify-center">
          <div
            className="glass-chip relative hidden items-center gap-1 p-1.5 sm:inline-flex"
            role="tablist"
            aria-label="Clinic profile preview"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1.5 bottom-1.5 left-0 rounded-full bg-gradient-to-b from-[#08B3C2] via-[#07A3B1] to-[#068996] shadow-[0_6px_18px_-4px_rgba(7,163,177,0.4)] transition-[transform,width] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translate3d(${pillStyle.left}px, 0, 0)`,
                width: pillStyle.width > 0 ? `${pillStyle.width}px` : undefined,
                opacity: pillStyle.width > 0 ? 1 : 0,
              }}
            />
            {PROFILE_KEYS.map((key) => {
              const active = profile === key;
              return (
                <button
                  key={key}
                  ref={(node) => {
                    tabRefs.current[key] = node;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => switchProfile(key)}
                  className={cn(
                    "relative z-10 cursor-pointer whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07A3B1]",
                    active
                      ? "text-white"
                      : "text-ink-secondary hover:text-[#07A3B1]"
                  )}
                >
                  {WORKSPACE_PROFILES[key].label}
                </button>
              );
            })}
          </div>

          <div
            className="inline-flex w-full max-w-[21rem] items-center justify-between gap-2 rounded-full bg-white/90 p-1.5 ring-1 ring-[#07A3B1]/15 sm:hidden"
            role="group"
            aria-label="Switch clinic profile"
          >
            <button
              type="button"
              onClick={() => stepProfile(-1)}
              aria-label="Previous clinic profile"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#E9F2F0] text-[#07A3B1] transition-all duration-200 hover:bg-[#07A3B1] hover:text-white active:scale-95"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex min-w-0 flex-1 flex-col items-center justify-center px-2 text-center">
              <span className="truncate text-sm font-medium text-[#1D323A]">
                {data.label}
              </span>
              <div className="mt-1 flex items-center gap-1.5">
                {PROFILE_KEYS.map((key) => (
                  <span
                    key={key}
                    className={cn(
                      "h-1 rounded-full transition-all duration-200",
                      profile === key
                        ? "w-4 bg-[#07A3B1]"
                        : "w-1.5 bg-[#C3DCD8]"
                    )}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => stepProfile(1)}
              aria-label="Next clinic profile"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#07A3B1] text-white transition-all duration-200 hover:bg-[#068996] active:scale-95"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Glass Card Panel over --grad-ice + blobs (inner cards non-blurred bg-white/75 to prevent nesting) */}
        <div className="glass-card relative z-10 mt-8 isolate overflow-hidden p-5 text-[#1D323A] sm:p-8">
          {/* Top Bar */}
          <div className="border-b border-[#D9E2E0] pb-5">
            <div className="min-w-0">
              <h3 className="font-heading text-xl font-semibold tracking-[-0.02em] text-teal-900">
                Clinic Growth Blueprint
              </h3>
              <p className="mt-1 text-sm text-[#506C73]">{data.subtitle}</p>
            </div>
          </div>

          {/* Flicker-free directional blur content (never drops to 0 opacity so #F3F8F7 grey never flashes) */}
          <div
            ref={dashboardScopeRef}
            key={profile}
            className={cn(
              "will-change-[transform,opacity,filter]",
              slideDir === "right" && "workspace-smooth-right",
              slideDir === "left" && "workspace-smooth-left"
            )}
          >
            {/* 3 Clean Scannable KPI Numbers */}
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {data.kpis.map((kpi) => (
                <div
                  key={kpi.title}
                  className="gsap-kpi-card rounded-2xl bg-white px-5 py-5"
                >
                  <p className="text-sm text-[#506C73]">{kpi.title}</p>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-heading tabular-nums text-3xl font-semibold tracking-[-0.03em] text-teal-900 sm:text-[2.15rem]">
                      {kpi.value}
                    </span>
                    {kpi.unit && (
                      <span className="text-sm font-medium text-[#0A7B88]">{kpi.unit}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Visual-First 2-Column Stage: Clean Trajectory Chart Left + Large Real Film Visual Right */}
            <div className="mt-4 grid gap-4 lg:grid-cols-12">
              {/* Left 7 cols: Airy Trajectory Chart + Minimal Channel Mix Bar */}
              <div className="flex flex-col justify-between rounded-2xl bg-white p-6 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="font-heading text-lg font-semibold tracking-[-0.015em] text-teal-900">
                      Patient discovery trajectory
                    </h4>
                    <p className="mt-1 text-sm text-[#506C73]">
                      Compounding Medical SEO &amp; doctor-led video
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D7EFE9] px-3.5 py-1.5 text-[13px] font-medium text-teal-800">
                    <TrendingUp className="h-3.5 w-3.5" />
                    {data.trajectoryLabel}
                  </span>
                </div>

                <div ref={chartScopeRef} className="mt-6 w-full overflow-hidden">
                  <svg
                    viewBox="0 0 460 175"
                    className="block h-44 w-full overflow-visible"
                    aria-label="Patient discovery growth chart"
                  >
                    <defs>
                      <linearGradient
                        id="fitureAreaGrad"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#0A7B88" stopOpacity="0.24" />
                        <stop offset="100%" stopColor="#0A7B88" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {[42, 78, 114, 149].map((y) => (
                      <line
                        key={y}
                        x1="16"
                        y1={y}
                        x2="444"
                        y2={y}
                        stroke="#E8F0EE"
                        strokeWidth="1"
                        strokeDasharray="3 4"
                      />
                    ))}
                    <path
                      className="gsap-v1-area"
                      d={area}
                      fill="url(#fitureAreaGrad)"
                    />
                    <path
                      className="gsap-v1-line"
                      d={line}
                      fill="none"
                      stroke="#0A7B88"
                      strokeWidth="2.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      className="gsap-v1-ring"
                      cx={last.x}
                      cy={last.y}
                      r="7"
                      fill="none"
                      stroke="#8FD6C6"
                      strokeWidth="2"
                    />
                    <circle
                      className="gsap-v1-dot"
                      cx={last.x}
                      cy={last.y}
                      r="5.5"
                      fill="#0A7B88"
                      stroke="#D7EFE9"
                      strokeWidth="4"
                    />
                  </svg>
                  <div className="flex justify-between px-3 text-xs font-medium text-[#506C73]">
                    <span>M1</span>
                    <span>M2</span>
                    <span>M3</span>
                    <span>M4</span>
                    <span>M5</span>
                    <span className="font-semibold text-teal-900">M6</span>
                  </div>
                </div>

                {/* Minimal Visual Channel Mix Bar */}
                <div className="mt-6 border-t border-[#EFF3F2] pt-4">
                  <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#EFF3F2]">
                    {data.mix.map((seg) => (
                      <div
                        key={seg.label}
                        className="gsap-mix-seg h-full"
                        style={{
                          width: `${seg.pct}%`,
                          backgroundColor: seg.color,
                        }}
                      />
                    ))}
                  </div>
                  <div className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2 text-[13.5px] text-[#506C73]">
                    {data.mix.map((seg) => (
                      <span
                        key={seg.label}
                        className="inline-flex items-center gap-2"
                      >
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: seg.color }}
                        />
                        <span>{seg.label}</span>
                        <strong className="font-semibold tabular-nums text-teal-900">
                          {seg.pct}%
                        </strong>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right 5 cols: Large Clickable Real Clinic Film Spotlight (Bright Brand Frame) */}
              <div className="flex flex-col justify-between rounded-2xl bg-[#E9F2F0] p-4 text-[#1D323A] lg:col-span-5">
                <button
                  type="button"
                  onClick={() => openVideo(featuredFilm)}
                  className="group relative flex-1 cursor-pointer overflow-hidden rounded-xl bg-[#1D323A] text-left"
                >
                  <img
                    src={featuredFilm.poster}
                    alt={featuredFilm.filmTitle}
                    className="h-full min-h-[240px] w-full object-cover transition-transform duration-600 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1D323A]/85 via-[#1D323A]/15 to-transparent" />
                  <span className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/90 text-[#07A3B1] shadow-lg backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-[#07A3B1] group-hover:text-white">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="font-mono-tech text-xs font-medium text-[#8FD6C6]">
                      {featuredFilm.client} · {featuredFilm.duration}
                    </p>
                    <p className="font-heading mt-1 text-lg font-medium text-white">
                      {featuredFilm.filmTitle}
                    </p>
                  </div>
                </button>

                {/* Quick Film Thumbnails Strip */}
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {FEATURED_VIDEOS.map((vid) => (
                    <button
                      key={vid.youtubeId}
                      type="button"
                      onClick={() => openVideo(vid)}
                      className="group flex cursor-pointer items-center gap-2 rounded-lg bg-white/90 p-2 text-left transition-colors hover:bg-white"
                    >
                      <img
                        src={vid.poster}
                        alt={vid.client}
                        className="h-8 w-8 shrink-0 rounded object-cover"
                      />
                      <span className="truncate text-xs font-medium text-[#1D323A] group-hover:text-[#07A3B1]">
                        {vid.client}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Column Glass Feature Grid (6 Core Services) */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {HOMEPAGE_CORE_SERVICES.map((svc, idx) => {
            const icons = [Film, TrendingUp, Building2, Sparkles, Globe2, Search];
            const Icon = icons[idx] ?? ShieldCheck;
            return (
              <Link
                key={svc.id}
                href={svc.href}
                className="glass-card glass-card--interactive group flex h-full flex-col justify-between p-6"
              >
                <div className="flex items-start gap-3.5">
                  <Icon
                    className="mt-1 h-5 w-5 shrink-0 text-teal-700"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-lg font-medium tracking-[-0.015em] text-[#1D323A] transition-colors group-hover:text-teal-700">
                      {svc.headline}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-teal-700">
                      {svc.tagline}
                    </p>
                    <p className="mt-2 text-[14.5px] leading-[1.6] text-ink-secondary">
                      {svc.summary}
                    </p>
                  </div>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 pl-8.5 text-sm font-medium text-teal-700 group-hover:text-[#1D323A]">
                  <span>{svc.ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            );
          })}
        </div>

        {/* Client Brief: Wide Patient Discovery Ecosystem Map directly under Our Services */}
        <div className="mt-16 sm:mt-20">
          <PatientDiscoveryMap variant="wide" />
        </div>
      </div>
    </section>
  );
}
