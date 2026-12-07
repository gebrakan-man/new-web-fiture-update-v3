"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Film,
  HeartHandshake,
  Search,
  Sparkles,
  Stethoscope,
  TrendingUp,
} from "lucide-react";
import { MEDIA_ASSETS } from "@/data/assets";
import { cn } from "@/lib/utils";

const STEPPER_STAGES = [
  { id: 0, title: "Expertise", subtitle: "10 years in healthcare" },
  { id: 1, title: "Production", subtitle: "Content & AI at scale" },
  { id: 2, title: "Partnership", subtitle: "90% client retention" },
];

export function SolutionsPipelineSection() {
  const wrapperRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [translateX, setTranslateX] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const updateHorizontal = () => {
      const wrapper = wrapperRef.current;
      const track = trackRef.current;
      if (!wrapper || !track) return;

      if (window.innerWidth < 1024 || prefersReduced) {
        setTranslateX(0);
        setProgress(0);
        return;
      }

      const rect = wrapper.getBoundingClientRect();
      const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / scrollable));
      const maxShift = Math.max(0, track.scrollWidth - window.innerWidth + 96);
      setProgress(p);
      setTranslateX(p * maxShift);
    };

    updateHorizontal();
    window.addEventListener("scroll", updateHorizontal, { passive: true });
    window.addEventListener("resize", updateHorizontal, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateHorizontal);
      window.removeEventListener("resize", updateHorizontal);
    };
  }, []);

  const activeStage = progress < 0.34 ? 0 : progress < 0.72 ? 1 : 2;

  const scrollToStage = (stageIdx: number) => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
    const ratios = [0.02, 0.5, 0.98];
    const targetTop =
      window.scrollY +
      wrapper.getBoundingClientRect().top +
      scrollable * (ratios[stageIdx] ?? 0);
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const lineFillPercent = Math.min(100, Math.max(0, progress * 100));

  return (
    <section
      id="solutions"
      ref={wrapperRef}
      data-nav-theme="light"
      className="bg-grad-ice relative py-20 lg:h-[310svh] lg:py-0"
    >
      <div aria-hidden="true" className="pointer-events-none absolute top-24 left-12 h-80 w-80 rounded-full bg-glass-teal/35 blur-[60px]" />
      <div aria-hidden="true" className="pointer-events-none absolute right-12 bottom-24 h-80 w-80 rounded-full bg-sky/45 blur-[60px]" />
      <div className="relative z-10 lg:sticky lg:top-0 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:overflow-hidden lg:py-16">
        {/* Top Header + Interactive 3-Node Horizontal Progress Stepper */}
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <span className="gridora-eyebrow">The Fiture Health difference</span>
              <h2 className="font-heading mt-4 text-[2.15rem] font-medium leading-[1.08] tracking-[-0.03em] text-[#1D323A] sm:text-[2.75rem] lg:text-[3.25rem]">
                We Don&apos;t Just Market Healthcare.
                <span className="block text-[#07A3B1]">
                  We Understand the Business of Healthcare.
                </span>
              </h2>
            </div>

            {/* Exact Gridora 3-Node Horizontal Stepper: edge-to-edge rail + frame-by-frame glowing travelling dot */}
            <div className="hidden w-full max-w-md lg:block">
              <div className="relative flex items-start justify-between">
                {/* Base horizontal hairline connecting exact center of dot 1 to dot 3 */}
                <div className="pointer-events-none absolute top-[10px] right-[10px] left-[10px] h-px bg-[#D9E2E0]" />

                {/* Frame-by-frame GPU-scaled teal progress line (zero CSS transition lag) */}
                <div
                  className="pointer-events-none absolute top-[10px] right-[10px] left-[10px] h-[1.5px] origin-left bg-[#0A7B88] will-change-transform"
                  style={{
                    transform: `scaleX(${lineFillPercent / 100})`,
                  }}
                />

                {/* Gridora signature glowing travelling dot riding the exact leading edge */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[10px] right-[10px] left-[10px]"
                >
                  <span
                    className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0A7B88] shadow-[0_0_12px_4px_rgba(10,123,136,0.55)] will-change-transform"
                    style={{
                      left: `${lineFillPercent}%`,
                    }}
                  />
                </div>

                {STEPPER_STAGES.map((stage, idx) => {
                  const stageThreshold = idx === 0 ? 0 : idx === 1 ? 0.48 : 0.96;
                  const reached = progress >= stageThreshold || idx === 0;
                  const isCurrent = idx === activeStage;
                  const alignClass =
                    idx === 0
                      ? "items-start text-left"
                      : idx === 1
                        ? "items-center text-center"
                        : "items-end text-right";

                  return (
                    <button
                      key={stage.title}
                      type="button"
                      onClick={() => scrollToStage(idx)}
                      className={cn(
                        "group/step relative z-10 flex cursor-pointer flex-col",
                        alignClass
                      )}
                    >
                      <span
                        className={cn(
                          "relative flex h-5 w-5 items-center justify-center rounded-full border transition-all duration-300",
                          reached
                            ? "border-[#0A7B88]/35 bg-[#D7EFE9] shadow-[0_0_10px_2px_rgba(10,123,136,0.28)]"
                            : "border-[#CBD7D4] bg-background group-hover/step:border-[#0A7B88]/45"
                        )}
                      >
                        {isCurrent && (
                          <span className="animate-gridora-ping absolute inset-0 rounded-full bg-[#0A7B88]/30" />
                        )}
                        <span
                          className={cn(
                            "relative h-2.5 w-2.5 rounded-full transition-all duration-300",
                            reached
                              ? "scale-100 bg-[#0A7B88]"
                              : "scale-0 bg-transparent"
                          )}
                        />
                      </span>
                      <p
                        className={cn(
                          "mt-2.5 text-[15px] font-medium transition-colors duration-200",
                          reached
                            ? "text-teal-900"
                            : "text-[#8DA2A6] group-hover/step:text-[#324E55]"
                        )}
                      >
                        {stage.title}
                      </p>
                      <p className="text-[13px] text-[#506C73]">{stage.subtitle}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Track (Desktop sticky scrub, Mobile vertical stack) */}
        <div className="mt-10 px-4 sm:px-6 lg:mt-12 lg:px-0">
          <div
            ref={trackRef}
            className="flex flex-col gap-6 lg:w-max lg:flex-row lg:items-stretch lg:gap-7 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-16 lg:will-change-transform"
            style={{
              transform: `translate3d(-${translateX}px, 0, 0)`,
            }}
          >
            {/* Intro Text Rail — Concise & Clean */}
            <div className="flex flex-col justify-between lg:w-[17rem] lg:shrink-0 lg:py-4">
              <p className="text-[17px] leading-[1.55] text-[#324E55]">
                We start with your business objectives, not your content
                calendar.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <span className="h-px w-8 bg-[#0A7B88]" />
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-800 hover:text-[#0A7B88]"
                >
                  <span>Full menu</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* STAGE 01 / 03 — Glass Card over Brand Mint-Sky Gradient */}
            <article className="glass-card bg-grad-mint-sky relative flex flex-col justify-between overflow-hidden p-7 text-[#1D323A] sm:p-9 lg:w-[42rem] lg:shrink-0 lg:flex-row lg:items-center lg:gap-8">
              <img
                src={MEDIA_ASSETS.solutionsStage1Bg.src}
                alt="Specialist clinic environment"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-14 mix-blend-multiply"
              />

              <div className="relative z-10 flex flex-1 flex-col justify-between">
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-[#07A3B1]">
                    <Search className="h-4 w-4" />
                    Healthcare Expertise &amp; Strategy
                  </span>
                </div>

                <h3 className="font-heading mt-5 text-[1.75rem] font-medium leading-[1.14] tracking-[-0.025em] text-[#1D323A] sm:text-[2rem] xl:text-[2.2rem]">
                  A Decade in Healthcare. Not Just Digital Marketing.
                </h3>

                <p className="mt-3.5 text-[15px] leading-[1.6] text-ink-secondary sm:text-base">
                  100+ healthcare brands served across aesthetics, dermatology,
                  dental, specialist medicine &amp; pharma — built around
                  business growth, not content calendars.
                </p>
              </div>

              {/* Clean Bright Growth Card Widget */}
              <div className="relative z-10 mt-6 w-full shrink-0 rounded-[1.5rem] border border-white/90 bg-white/95 p-5 shadow-[0_20px_44px_-24px_rgba(7,123,136,0.28)] lg:mt-0 lg:w-64">
                <div className="mx-auto mb-3.5 h-1.5 w-14 rounded-full bg-[#D9ECEA]" />
                <div className="flex items-center justify-between text-xs text-[#5C7278]">
                  <span className="font-semibold text-[#1D323A]">SEO · GEO · AEO</span>
                  <span className="rounded-full bg-[#E9F2F0] px-2.5 py-0.5 text-xs font-medium text-[#07A3B1]">
                    Singapore
                  </span>
                </div>
                <p className="font-heading mt-4 text-3xl font-medium tracking-[-0.02em] text-[#1D323A]">
                  10 Years
                </p>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#07A3B1]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#07A3B1]" />
                  Analyse · Strategise · Execute
                </p>
                <svg
                  viewBox="0 0 180 64"
                  className="mt-4 h-16 w-full"
                  aria-hidden="true"
                >
                  <path
                    d="M 4 54 C 35 48, 52 34, 82 36 C 110 38, 128 16, 174 10"
                    fill="none"
                    stroke="#07A3B1"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="174" cy="10" r="4" fill="#07A3B1" />
                </svg>
              </div>
            </article>

            {/* STAGE 02 / 03 — Glass Card */}
            <article className="glass-card flex flex-col justify-between p-7 text-[#1D323A] sm:p-9 lg:w-[42rem] lg:shrink-0 lg:flex-row lg:items-center lg:gap-8">
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-[#07A3B1]">
                    <Film className="h-4 w-4" />
                    Creative &amp; AI Production
                  </span>
                </div>

                <h3 className="font-heading mt-5 text-[1.75rem] font-medium leading-[1.14] tracking-[-0.025em] text-[#1D323A] sm:text-[2rem] xl:text-[2.2rem]">
                  Content With Purpose. Production at Scale.
                </h3>

                <p className="mt-3.5 text-[15px] leading-[1.6] text-[#5C7278] sm:text-base">
                  ~40 monthly productions combining medical scriptwriting,
                  filming, 3D animations and AI-powered creative.
                </p>
              </div>

              {/* Right Data Widget */}
              <div className="mt-6 flex w-full shrink-0 flex-col gap-5 rounded-2xl bg-background p-5 lg:mt-0 lg:w-68">
                <div className="flex items-center gap-4">
                  <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                    <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#DCEAE8"
                        strokeWidth="8"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#07A3B1"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray="251.2"
                        strokeDashoffset="15"
                      />
                    </svg>
                    <div className="absolute text-center">
                      <p className="font-heading text-lg font-semibold tabular-nums text-[#1D323A]">
                        ~2,880
                      </p>
                      <p className="text-[11px] font-medium text-[#5C7278]">videos / yr</p>
                    </div>
                  </div>
                  <div className="space-y-2.5 text-[13px]">
                    <div>
                      <p className="text-[#5C7278]">Social pieces</p>
                      <p className="font-semibold text-[#1D323A]">~7,200 / yr</p>
                    </div>
                    <div>
                      <p className="text-[#5C7278]">Creative assets</p>
                      <p className="font-semibold text-[#07A3B1]">~10,000 / yr</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-12 gap-1">
                  {[1, 2, 1, 0, 1, 2, 1, 1, 2, 1, 0, 2].map((lvl, idx) => (
                    <div
                      key={idx}
                      className={cn(
                        "h-6 rounded-sm",
                        lvl === 2
                          ? "bg-[#07A3B1]"
                          : lvl === 1
                            ? "bg-[#8FD6C6]"
                            : "bg-[#DCEAE8]"
                      )}
                    />
                  ))}
                </div>
              </div>
            </article>

            {/* STAGE 03 / 03 — Glass Card */}
            <article className="glass-card flex flex-col justify-between p-7 text-[#1D323A] sm:p-9 lg:w-[42rem] lg:shrink-0 lg:flex-row lg:items-center lg:gap-8">
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-[#07A3B1]">
                    <TrendingUp className="h-4 w-4" />
                    Long-Term Partnership
                  </span>
                </div>

                <h3 className="font-heading mt-5 text-[1.75rem] font-medium leading-[1.14] tracking-[-0.025em] text-[#1D323A] sm:text-[2rem] xl:text-[2.2rem]">
                  Your Growth Is Our Business, Too.
                </h3>

                <p className="mt-3.5 text-[15px] leading-[1.6] text-[#5C7278] sm:text-base">
                  Not just an agency — an extension of your team with a 90%
                  client retention rate across Singapore &amp; Malaysia.
                </p>
              </div>

              {/* Right Bar Chart Visual */}
              <div className="mt-6 flex w-full shrink-0 flex-col justify-between rounded-2xl bg-background p-5 lg:mt-0 lg:w-64">
                <div className="flex items-center justify-between text-xs text-[#5C7278]">
                  <span>Client retention</span>
                  <span className="font-semibold text-[#07A3B1]">90% rate</span>
                </div>
                <div className="mt-5 flex h-28 items-end gap-1.5">
                  {[38, 46, 42, 64, 72, 58, 44, 52, 78, 92, 86, 68].map(
                    (h, idx) => {
                      const active =
                        (idx >= 3 && idx <= 5) || (idx >= 8 && idx <= 10);
                      return (
                        <div
                          key={idx}
                          className={cn(
                            "flex-1 rounded-t-md transition-all",
                            active ? "bg-[#07A3B1]" : "bg-[#C9E2DF]"
                          )}
                          style={{ height: `${h}%` }}
                        />
                      );
                    }
                  )}
                </div>
              </div>
            </article>

            {/* Who we work with — Cheryl's 3 Healthcare Business Audiences */}
            <div className="flex flex-col justify-between lg:w-[23rem] lg:shrink-0 lg:pl-4">
              <p className="font-mono-tech mb-2 text-sm font-medium text-[#07A3B1]">
                Who we work with
              </p>
              <div className="flex flex-1 flex-col justify-between divide-y divide-[#D5E6E3]">
                {[
                  {
                    icon: Stethoscope,
                    title: "Doctors & Specialists",
                    desc: "Strategic personal branding, medical storytelling and digital visibility.",
                    href: "/services/clinic-social-media-marketing",
                  },
                  {
                    icon: Building2,
                    title: "Medical Clinics & Groups",
                    desc: "Integrated patient acquisition, SEO, GEO, AEO, Google Ads and Meta Ads.",
                    href: "/services/google-ads-for-clinics",
                  },
                  {
                    icon: Sparkles,
                    title: "Healthcare & Pharma Brands",
                    desc: "B2B doctor collaborations, KOL engagement and eligible B2C brand campaigns.",
                    href: "/services/healthcare-pharmaceutical-brand-marketing",
                  },
                ].map((seg, idx) => {
                  const Icon = seg.icon;
                  return (
                    <Link
                      key={seg.title}
                      href={seg.href}
                      className={cn(
                        "group flex flex-col transition-opacity duration-200 hover:opacity-85",
                        idx === 0 ? "pt-3 pb-5" : idx === 2 ? "pt-5 pb-1" : "py-5"
                      )}
                    >
                      <Icon
                        className="h-5 w-5 text-teal-900 transition-colors duration-200 group-hover:text-[#0A7B88]"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <h4 className="font-heading mt-3.5 text-lg font-medium tracking-[-0.02em] text-teal-900 transition-colors duration-200 group-hover:text-[#0A7B88]">
                        {seg.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#506C73]">
                        {seg.desc}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
