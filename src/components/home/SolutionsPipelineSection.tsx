"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Building2,
  Film,
  HeartHandshake,
  Search,
  Sparkles,
  Stethoscope,
  TrendingUp,
} from "lucide-react";
import { FITURE_DIFFERENCE_SLIDES, WHO_WE_WORK_WITH } from "@/data/site-data";
import {
  HOME_DIFFERENCE_INTRO,
  HOME_WHO_WE_WORK_WITH_INTRO,
} from "@/data/home-data";
import { cn } from "@/lib/utils";

const SLIDE_ICONS = [Search, TrendingUp, Film, Sparkles, HeartHandshake];
const AUDIENCE_ICONS = [Stethoscope, Building2, Sparkles];

export function SolutionsPipelineSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [translateX, setTranslateX] = useState(0);

  const slides = FITURE_DIFFERENCE_SLIDES;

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

  const activeStage = Math.min(
    slides.length - 1,
    Math.floor(progress * slides.length)
  );

  const scrollToStage = (stageIdx: number) => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
    const ratio = slides.length > 1 ? stageIdx / (slides.length - 1) : 0;
    const targetTop =
      window.scrollY + wrapper.getBoundingClientRect().top + scrollable * ratio;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: targetTop,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  const lineFillPercent = Math.min(100, Math.max(0, progress * 100));

  return (
    <section
      id="solutions"
      data-nav-theme="light"
      className="bg-grad-ice relative"
    >
      {/* [06] The Fiture Health Difference — 5-Card Sticky Horizontal Stage Track */}
      <div
        ref={wrapperRef}
        className="relative py-20 lg:h-[420svh] lg:py-0"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 left-12 h-80 w-80 rounded-full bg-glass-teal/35 blur-[60px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-12 bottom-24 h-80 w-80 rounded-full bg-sky/45 blur-[60px]"
        />

        <div className="relative z-10 lg:sticky lg:top-0 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:overflow-hidden lg:py-16">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <span className="gridora-eyebrow">
                  {HOME_DIFFERENCE_INTRO.eyebrow}
                </span>
                <h2 className="font-heading mt-4 text-[2.15rem] font-medium leading-[1.08] tracking-[-0.03em] text-[#1D323A] sm:text-[2.75rem] lg:text-[3.1rem]">
                  {HOME_DIFFERENCE_INTRO.heading}
                </h2>
              </div>

              {/* 5-Node Horizontal Stepper */}
              <div className="hidden w-full max-w-lg lg:block">
                <div className="relative flex items-start justify-between">
                  <div className="pointer-events-none absolute top-[10px] right-[10px] left-[10px] h-px bg-[#D9E2E0]" />
                  <div
                    className="pointer-events-none absolute top-[10px] right-[10px] left-[10px] h-[1.5px] origin-left bg-[#0A7B88] will-change-transform"
                    style={{ transform: `scaleX(${lineFillPercent / 100})` }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[10px] right-[10px] left-[10px]"
                  >
                    <span
                      className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0A7B88] shadow-[0_0_12px_4px_rgba(10,123,136,0.55)] will-change-transform"
                      style={{ left: `${lineFillPercent}%` }}
                    />
                  </div>

                  {slides.map((slide, idx) => {
                    const threshold =
                      slides.length > 1 ? idx / (slides.length - 1) : 0;
                    const reached = progress >= threshold - 0.04 || idx === 0;
                    const isCurrent = idx === activeStage;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => scrollToStage(idx)}
                        aria-label={`Jump to ${slide.category}`}
                        className="group/step relative z-10 flex cursor-pointer flex-col items-center text-center"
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
                        <span
                          className={cn(
                            "font-mono-tech mt-2 text-xs font-medium transition-colors",
                            reached ? "text-teal-900" : "text-muted-foreground"
                          )}
                        >
                          {slide.number}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Horizontal 5-Card Track */}
          <div className="mt-10 px-4 sm:px-6 lg:mt-12 lg:px-0">
            <div
              ref={trackRef}
              className="flex flex-col gap-6 lg:w-max lg:flex-row lg:items-stretch lg:gap-7 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-16 lg:will-change-transform"
              style={{
                transform: `translate3d(-${translateX}px, 0, 0)`,
              }}
            >
              {slides.map((slide, idx) => {
                const Icon = SLIDE_ICONS[idx] ?? Sparkles;
                return (
                  <article
                    key={slide.id}
                    className={cn(
                      "glass-card flex flex-col justify-between p-7 text-[#1D323A] sm:p-9 lg:w-[44rem] lg:shrink-0",
                      idx === 0 && "bg-grad-mint-sky"
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 text-sm font-medium text-teal-700">
                          <Icon className="h-4 w-4 shrink-0" />
                          <span>{slide.category}</span>
                        </span>
                        <span className="font-mono-tech text-xs font-medium text-muted-foreground">
                          {slide.number} / 0{slides.length}
                        </span>
                      </div>

                      <h3 className="font-heading mt-5 text-[1.65rem] font-medium leading-[1.15] tracking-[-0.025em] text-[#1D323A] sm:text-[1.95rem]">
                        {slide.headline}
                      </h3>

                      <div className="mt-4 space-y-3 text-[15px] leading-[1.62] text-ink-secondary">
                        {slide.body.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 space-y-4">
                      {slide.stats && (
                        <div className="grid gap-2.5 sm:grid-cols-2">
                          {slide.stats.map((s) => (
                            <div
                              key={s.label}
                              className="rounded-2xl bg-white/75 px-4 py-3 text-sm font-medium text-teal-900"
                            >
                              {s.label}
                            </div>
                          ))}
                        </div>
                      )}

                      {slide.steps && (
                        <div className="grid gap-2.5 sm:grid-cols-2">
                          {slide.steps.map((st) => (
                            <div
                              key={st.title}
                              className="rounded-2xl bg-white/75 p-4"
                            >
                              <p className="text-sm font-semibold text-teal-900">
                                {st.title}
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                                {st.detail}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {slide.highlights && (
                        <div className="grid gap-2.5 sm:grid-cols-2">
                          {slide.highlights.map((h) => (
                            <div
                              key={h}
                              className="rounded-2xl bg-white/75 px-4 py-3 text-sm font-medium text-teal-900"
                            >
                              {h}
                            </div>
                          ))}
                        </div>
                      )}

                      {slide.tags && (
                        <div className="flex flex-wrap gap-2">
                          {slide.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-teal-800"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {slide.footerLine && (
                        <p className="border-t border-teal-900/10 pt-3.5 font-heading text-sm font-semibold text-teal-800 sm:text-[15px]">
                          {slide.footerLine}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* [07] Who We Work With — 3 Equal-Height Glass Cards */}
      <div
        id="who-we-work-with"
        className="relative z-10 border-t border-teal-900/10 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="gridora-eyebrow">
              {HOME_WHO_WE_WORK_WITH_INTRO.eyebrow}
            </span>
            <h2 className="font-heading mt-4 text-[2.15rem] font-medium leading-[1.08] tracking-[-0.03em] text-[#1D323A] sm:text-[2.75rem] lg:text-[3.1rem]">
              {HOME_WHO_WE_WORK_WITH_INTRO.heading}
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-ink-secondary sm:text-[17px]">
              {HOME_WHO_WE_WORK_WITH_INTRO.body}
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {WHO_WE_WORK_WITH.map((seg, idx) => {
              const Icon = AUDIENCE_ICONS[idx] ?? Sparkles;
              return (
                <article
                  key={seg.id}
                  className="glass-card glass-card--interactive flex h-full flex-col justify-between !border-[1.5px] !border-white/90 p-7 !shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_4px_16px_-10px_rgba(7,72,82,0.09)] hover:!shadow-[inset_0_1px_0_rgba(255,255,255,0.96),0_10px_24px_-14px_rgba(7,72,82,0.14)] sm:p-8"
                >
                  <div>
                    <Icon
                      className="h-6 w-6 text-teal-700"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <h3 className="font-heading mt-5 text-2xl font-medium tracking-[-0.02em] text-teal-900">
                      {seg.title}
                    </h3>
                    <p className="mt-1.5 text-sm italic font-medium text-teal-700">
                      {seg.subtitle}
                    </p>
                    <p className="mt-4 text-[15px] font-medium leading-[1.6] text-teal-900">
                      {seg.question}
                    </p>
                    <p className="mt-3 text-[15px] leading-[1.65] text-ink-secondary">
                      {seg.body}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-teal-900/10 pt-5">
                    <Link
                      href={seg.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-900"
                    >
                      <span>{seg.ctaLabel}</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
