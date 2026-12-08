"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  Building2,
  Check,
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
import { HOMEPAGE_CORE_SERVICES } from "@/data/site-data";
import { HOME_GROWTH_STAGES, HOME_SERVICES_INTRO } from "@/data/home-data";
import { HOMEPAGE_REEL_CLIPS, type PortfolioVideo } from "@/data/portfolio-data";
import { useVideoModal } from "@/components/providers/VideoModalProvider";
import { PatientDiscoveryMap } from "@/components/shared/PatientDiscoveryMap";
import { cn } from "@/lib/utils";

const STAGES = HOME_GROWTH_STAGES.stages;

const STAGE_VISUALS: Record<
  (typeof STAGES)[number]["id"],
  { points: number[]; clipIdx: number; barColor: string }
> = {
  launch: {
    points: [20, 30, 42, 54, 66, 76],
    clipIdx: 0,
    barColor: "#53B1CB",
  },
  grow: {
    points: [24, 38, 52, 68, 82, 92],
    clipIdx: 1,
    barColor: "#07A3B1",
  },
  scale: {
    points: [30, 44, 59, 74, 86, 97],
    clipIdx: 4,
    barColor: "#074852",
  },
};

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
  const [activeId, setActiveId] = useState<(typeof STAGES)[number]["id"]>(
    STAGES[0].id
  );
  const [slideDir, setSlideDir] = useState<"right" | "left" | "none">("none");
  const { openVideo } = useVideoModal();

  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  const dashboardScopeRef = useRef<HTMLDivElement | null>(null);
  const chartScopeRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const updatePill = () => {
      const el = tabRefs.current[activeId];
      if (el) {
        setPillStyle({ left: el.offsetLeft, width: el.offsetWidth });
      }
    };
    updatePill();
    window.addEventListener("resize", updatePill);
    return () => window.removeEventListener("resize", updatePill);
  }, [activeId]);

  const switchStage = (nextId: (typeof STAGES)[number]["id"]) => {
    if (nextId === activeId) return;
    const prevIdx = STAGES.findIndex((s) => s.id === activeId);
    const nextIdx = STAGES.findIndex((s) => s.id === nextId);
    setSlideDir(nextIdx > prevIdx ? "right" : "left");
    setActiveId(nextId);
  };

  const stepStage = (delta: -1 | 1) => {
    const currentIdx = STAGES.findIndex((s) => s.id === activeId);
    const nextIdx = (currentIdx + delta + STAGES.length) % STAGES.length;
    setSlideDir(delta > 0 ? "right" : "left");
    setActiveId(STAGES[nextIdx].id);
  };

  const activeStage = STAGES.find((s) => s.id === activeId) ?? STAGES[0];
  const stageVisual = STAGE_VISUALS[activeStage.id] ?? STAGE_VISUALS.launch;
  const { line, area, last } = buildSmoothPath(stageVisual.points);

  const spotlightClips: PortfolioVideo[] = [
    HOMEPAGE_REEL_CLIPS[0],
    HOMEPAGE_REEL_CLIPS[1],
    HOMEPAGE_REEL_CLIPS[4],
  ].filter((c): c is PortfolioVideo => Boolean(c));

  const featuredClip =
    HOMEPAGE_REEL_CLIPS[stageVisual.clipIdx] ??
    spotlightClips[0] ??
    HOMEPAGE_REEL_CLIPS[0];

  const handleOpenClip = (clip: PortfolioVideo) => {
    openVideo({
      title: `${clip.brand} — ${clip.contentType}`,
      brand: clip.brand,
      contentType: clip.contentType,
      src: clip.src,
      poster: clip.poster,
    });
  };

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
          tl.fromTo(
            chartArea,
            { opacity: 0 },
            { opacity: 1, duration: 0.65 },
            0.2
          );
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
            {
              scale: 2.1,
              opacity: 0,
              duration: 1.4,
              repeat: -1,
              ease: "power2.out",
            },
            0.85
          );
        }
      }
    }, scope);

    return () => ctx.revert();
  }, [activeId]);

  return (
    <section
      id="product"
      data-nav-theme="light"
      className="bg-grad-ice relative overflow-hidden py-24 text-[#1D323A] sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 h-96 w-96 rounded-full bg-glass-teal/35 blur-[60px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-12 bottom-1/3 h-80 w-80 rounded-full bg-sky/45 blur-[60px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* [02.01] Launch -> Grow -> Scale */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="gridora-eyebrow">{HOME_GROWTH_STAGES.eyebrow}</span>
          <h2 className="font-heading mt-4 text-[2.15rem] font-medium leading-[1.08] tracking-[-0.03em] text-[#1D323A] sm:text-[2.75rem] lg:text-[3.25rem]">
            {HOME_GROWTH_STAGES.heading}
          </h2>
          <p className="font-mono-tech mt-3 text-sm font-semibold tracking-[0.14em] text-teal-700">
            {HOME_GROWTH_STAGES.kicker}
          </p>
        </div>

        {/* Desktop Sliding Pill Tab Bar (v2 exact geometry) */}
        <div className="mt-9 flex justify-center">
          <div
            className="relative hidden items-center gap-1 rounded-full bg-white/80 p-1.5 ring-1 ring-[#07A3B1]/15 backdrop-blur-md sm:inline-flex"
            role="tablist"
            aria-label="Growth stages"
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
            {STAGES.map((stage) => {
              const active = activeId === stage.id;
              return (
                <button
                  key={stage.id}
                  ref={(node) => {
                    tabRefs.current[stage.id] = node;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => switchStage(stage.id)}
                  className={cn(
                    "relative z-10 cursor-pointer whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07A3B1]",
                    active
                      ? "text-white"
                      : "text-ink-secondary hover:text-[#07A3B1]"
                  )}
                >
                  {stage.tabLabel}
                </button>
              );
            })}
          </div>

          {/* Mobile Stepper */}
          <div
            className="inline-flex w-full max-w-[21rem] items-center justify-between gap-2 rounded-full bg-white/90 p-1.5 ring-1 ring-[#07A3B1]/15 sm:hidden"
            role="group"
            aria-label="Switch growth stage"
          >
            <button
              type="button"
              onClick={() => stepStage(-1)}
              aria-label="Previous stage"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#E9F2F0] text-[#07A3B1] transition-all duration-200 hover:bg-[#07A3B1] hover:text-white active:scale-95"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex min-w-0 flex-1 flex-col items-center justify-center px-2 text-center">
              <span className="truncate text-sm font-medium text-[#1D323A]">
                {activeStage.tabLabel}
              </span>
              <div className="mt-1 flex items-center gap-1.5">
                {STAGES.map((stage) => (
                  <span
                    key={stage.id}
                    className={cn(
                      "h-1 rounded-full transition-all duration-200",
                      activeId === stage.id
                        ? "w-4 bg-[#07A3B1]"
                        : "w-1.5 bg-[#C3DCD8]"
                    )}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => stepStage(1)}
              aria-label="Next stage"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#07A3B1] text-white transition-all duration-200 hover:bg-[#068996] active:scale-95"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* v2 Bento Dashboard Preview Frame with 100% v3 Verbatim Copy */}
        <div className="glass-card relative z-10 mt-8 isolate overflow-hidden rounded-[1.75rem] border border-white/90 p-5 text-[#1D323A] shadow-[0_32px_70px_-38px_rgba(7,123,136,0.28)] sm:p-8">
          {/* Top Bar */}
          <div className="border-b border-teal-900/10 pb-5">
            <div className="min-w-0">
              <h3 className="font-heading text-xl font-semibold tracking-[-0.02em] text-teal-900 sm:text-2xl">
                {activeStage.headline}
              </h3>
              <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                {activeStage.body}
              </p>
            </div>
          </div>

          {/* Flicker-free directional blur content */}
          <div
            ref={dashboardScopeRef}
            key={activeStage.id}
            className={cn(
              "will-change-[transform,opacity,filter]",
              slideDir === "right" && "workspace-smooth-right",
              slideDir === "left" && "workspace-smooth-left"
            )}
          >
            {/* 3 Clean Scannable Audience Bento Cards (v2 3-col top row) */}
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {activeStage.audiences.map((aud, idx) => (
                <div
                  key={aud}
                  className="gsap-kpi-card rounded-2xl border border-white/80 bg-white/90 px-5 py-5 shadow-[0_8px_24px_-18px_rgba(7,72,82,0.22)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono-tech text-xs font-medium text-teal-700">
                      {activeStage.tabLabel}
                    </p>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-700 text-white">
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>
                  </div>
                  <p className="font-heading mt-3 text-lg font-semibold leading-snug tracking-[-0.02em] text-teal-900 sm:text-xl">
                    {aud}
                  </p>
                  <p className="mt-1 font-mono-tech text-xs text-ink-secondary/75">
                    0{idx + 1}
                  </p>
                </div>
              ))}
            </div>

            {/* Visual-First 2-Column Stage: Trajectory Chart Left + Real Film Spotlight Right */}
            <div className="mt-4 grid gap-4 lg:grid-cols-12">
              {/* Left 7 cols: Airy GSAP Trajectory Chart + 3-Stage Segmented Bar */}
              <div className="flex flex-col justify-between rounded-2xl border border-white/80 bg-white/90 p-6 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="font-heading text-lg font-semibold tracking-[-0.015em] text-teal-900">
                      {HOME_GROWTH_STAGES.closingLine1}
                    </h4>
                    <p className="mt-1 text-sm text-ink-secondary">
                      {HOME_GROWTH_STAGES.closingLine2}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-soft px-3.5 py-1.5 text-[13px] font-medium text-teal-900">
                    <TrendingUp className="h-3.5 w-3.5 text-teal-700" />
                    {activeStage.tabLabel}
                  </span>
                </div>

                <div ref={chartScopeRef} className="mt-6 w-full overflow-hidden">
                  <svg
                    viewBox="0 0 460 175"
                    className="block h-44 w-full overflow-visible"
                    aria-label="Growth stage progression chart"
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
                      stroke="#D9F2EC"
                      strokeWidth="4"
                    />
                  </svg>
                  <div className="flex justify-between px-3 text-xs font-medium text-ink-secondary">
                    {STAGES.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => switchStage(st.id)}
                        className={cn(
                          "cursor-pointer transition-colors hover:text-teal-700",
                          st.id === activeStage.id &&
                            "font-semibold text-teal-900"
                        )}
                      >
                        {st.tabLabel}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Minimal Visual Stage Progression Bar */}
                <div className="mt-6 border-t border-teal-900/10 pt-4">
                  <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-secondary">
                    {STAGES.map((st) => {
                      const vis = STAGE_VISUALS[st.id];
                      const isCurrent = st.id === activeStage.id;
                      return (
                        <div
                          key={st.id}
                          className="gsap-mix-seg h-full transition-opacity duration-300"
                          style={{
                            width: "33.3333%",
                            backgroundColor: vis.barColor,
                            opacity: isCurrent ? 1 : 0.35,
                          }}
                        />
                      );
                    })}
                  </div>
                  <div className="mt-3.5 grid gap-3 sm:grid-cols-3">
                    {STAGES.map((st) => {
                      const vis = STAGE_VISUALS[st.id];
                      const isCurrent = st.id === activeStage.id;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => switchStage(st.id)}
                          className={cn(
                            "cursor-pointer rounded-xl p-2.5 text-left transition-colors",
                            isCurrent
                              ? "bg-ice/75 ring-1 ring-teal-700/25"
                              : "hover:bg-secondary/60"
                          )}
                        >
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-900">
                            <span
                              className="h-2 w-2 shrink-0 rounded-full"
                              style={{ backgroundColor: vis.barColor }}
                            />
                            {st.tabLabel}
                          </span>
                          <p className="mt-1 text-xs font-medium text-teal-800">
                            {st.headline}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right 5 cols: Large Clickable Real Drive Video Spotlight (v2 exact geometry) */}
              {featuredClip && (
                <div className="flex flex-col justify-between rounded-2xl bg-secondary/90 p-4 text-[#1D323A] lg:col-span-5">
                  <button
                    type="button"
                    onClick={() => handleOpenClip(featuredClip)}
                    className="group relative flex-1 cursor-pointer overflow-hidden rounded-xl bg-teal-950 text-left"
                  >
                    <img
                      src={featuredClip.poster}
                      alt={`${featuredClip.brand} — ${featuredClip.contentType}`}
                      className="h-full min-h-[240px] w-full object-cover transition-transform duration-600 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-teal-950/85 via-teal-950/15 to-transparent" />
                    <span className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/90 text-[#07A3B1] shadow-lg backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-[#07A3B1] group-hover:text-white">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="font-mono-tech text-xs font-medium text-mint-cta">
                        {featuredClip.contentType}
                      </p>
                      <p className="font-heading mt-1 text-lg font-medium text-white">
                        {featuredClip.brand}
                      </p>
                    </div>
                  </button>

                  {/* Quick Film Thumbnails Strip */}
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {spotlightClips.map((clip, i) => {
                      const stageForClip = STAGES[i];
                      const isActiveClip = clip.id === featuredClip.id;
                      return (
                        <button
                          key={clip.id}
                          type="button"
                          onClick={() => {
                            if (stageForClip) {
                              switchStage(stageForClip.id);
                            }
                            handleOpenClip(clip);
                          }}
                          className={cn(
                            "group flex cursor-pointer items-center gap-2 rounded-lg p-2 text-left transition-colors",
                            isActiveClip
                              ? "bg-white ring-1 ring-teal-700/35"
                              : "bg-white/85 hover:bg-white"
                          )}
                        >
                          <img
                            src={clip.poster}
                            alt={clip.brand}
                            className="h-8 w-8 shrink-0 rounded object-cover"
                          />
                          <span className="truncate text-xs font-medium text-[#1D323A] group-hover:text-[#07A3B1]">
                            {clip.brand}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* All 3 Stages Verbatim Summary Strip (keeps every stage's full brief copy scannable & SSR-indexed) */}
          <div className="mt-6 grid gap-3 border-t border-teal-900/10 pt-5 md:grid-cols-3">
            {STAGES.map((stage) => {
              const isSelected = stage.id === activeStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => switchStage(stage.id)}
                  className={cn(
                    "cursor-pointer rounded-2xl p-4 text-left transition-colors",
                    isSelected
                      ? "bg-white/90 ring-1 ring-teal-700/30"
                      : "bg-white/45 hover:bg-white/75"
                  )}
                >
                  <p className="font-mono-tech text-[11px] font-semibold text-teal-700">
                    {stage.tabLabel}
                  </p>
                  <p className="font-heading mt-1 text-base font-medium text-teal-900">
                    {stage.headline}
                  </p>
                  <ul className="mt-2 space-y-0.5 text-xs text-ink-secondary">
                    {stage.audiences.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                    {stage.body}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* [05] Our Services */}
        <div id="our-services" className="mx-auto mt-20 max-w-3xl text-center sm:mt-24">
          <span className="gridora-eyebrow">{HOME_SERVICES_INTRO.eyebrow}</span>
          <h2 className="font-heading mt-4 text-[2.15rem] font-medium leading-[1.08] tracking-[-0.03em] text-[#1D323A] sm:text-[2.75rem] lg:text-[3.25rem]">
            {HOME_SERVICES_INTRO.heading}
          </h2>
          <p className="mt-4 text-base leading-[1.6] text-ink-secondary sm:text-[17px]">
            {HOME_SERVICES_INTRO.body}
          </p>
        </div>

        {/* 6 Core Service Glass Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {HOMEPAGE_CORE_SERVICES.map((svc, idx) => {
            const icons = [Film, TrendingUp, Building2, Sparkles, Globe2, Search];
            const Icon = icons[idx] ?? ShieldCheck;
            return (
              <article
                key={svc.id}
                className="glass-card glass-card--interactive group flex h-full flex-col justify-between !border-[1.5px] !border-white/90 p-6 !shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_4px_16px_-10px_rgba(7,72,82,0.09)] hover:!shadow-[inset_0_1px_0_rgba(255,255,255,0.96),0_10px_24px_-14px_rgba(7,72,82,0.14)] sm:p-7"
              >
                <div>
                  <div className="flex items-start gap-3.5">
                    <Icon
                      className="mt-1 h-5 w-5 shrink-0 text-teal-700"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-heading text-lg font-medium tracking-[-0.015em] text-[#1D323A]">
                        {svc.headline}
                      </h3>
                      <p className="mt-1 text-sm italic font-medium text-teal-700">
                        {svc.tagline}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3.5 text-[14.5px] leading-[1.65] text-ink-secondary">
                    {svc.id === "patient-acquisition" ? (
                      <>
                        Through Google Ads, Meta Ads,{" "}
                        <Link
                          href="/services/medical-seo-geo-aeo"
                          className="font-medium text-teal-700 underline underline-offset-2 hover:text-teal-900"
                        >
                          healthcare SEO
                        </Link>{" "}
                        and conversion-focused strategies, we help clinics reach
                        relevant audiences, generate patient enquiries and
                        identify opportunities to improve appointment
                        conversions.
                      </>
                    ) : (
                      svc.summary
                    )}
                  </p>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    href={svc.href}
                    className="inline-flex items-center gap-1 text-sm font-medium text-teal-700 transition-colors hover:text-teal-900"
                  >
                    <span>{svc.ctaLabel}</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Wide Patient Discovery Ecosystem Map directly under Our Services */}
        <div className="mt-16 sm:mt-20">
          <PatientDiscoveryMap variant="wide" />
        </div>
      </div>
    </section>
  );
}
