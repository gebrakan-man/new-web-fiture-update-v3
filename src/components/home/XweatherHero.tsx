"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Play } from "lucide-react";
import { FEATURED_VIDEOS } from "@/data/site-data";
import { HOME_HERO } from "@/data/home-data";
import { MEDIA_ASSETS } from "@/data/assets";
import { useVideoModal } from "@/components/providers/VideoModalProvider";
import { TactileButton } from "@/components/ui/TactileButton";

export function XweatherHero() {
  const { openVideo } = useVideoModal();
  const heroContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scope = heroContentRef.current;
    if (!scope) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-gsap-item", {
        y: 16,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, scope);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      data-nav-theme="light"
      className="relative z-10 flex min-h-[100svh] w-full flex-col overflow-clip bg-[#E9F2F0] pt-12 pb-10 text-[#1D323A] before:pointer-events-none before:block before:h-[var(--header-height)] before:w-full md:pt-18 md:pb-16"
    >
      {/* Xweather Sticky Curtain-Reveal Full-Bleed Bright Brand Atmospheric Backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-20 h-[200%]">
        <div className="sticky top-0 h-1/2 w-full overflow-hidden">
          <img
            src={MEDIA_ASSETS.heroAtmosphere.fallbackSrc}
            alt={MEDIA_ASSETS.heroAtmosphere.alt}
            className="hero-ambient-motion h-full w-full object-cover object-[center_20%] opacity-80 saturate-[0.95] brightness-[1.06]"
          />

          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full opacity-55"
          >
            <defs>
              <linearGradient id="ribSheen" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8FD6C6" stopOpacity="0" />
                <stop offset="45%" stopColor="#07A3B1" stopOpacity="0.22" />
                <stop offset="68%" stopColor="#BCE0EE" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="ribFace" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#8FD6C6" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            {Array.from({ length: 14 }).map((_, i) => {
              const yStart = 210 + i * 44;
              return (
                <g key={i}>
                  <path
                    d={`M -120 ${yStart + 190} Q 540 ${yStart - 20} 1560 ${yStart - 135}`}
                    fill="none"
                    stroke="url(#ribSheen)"
                    strokeWidth={i % 3 === 0 ? "2" : "1.15"}
                  />
                  <path
                    d={`M -120 ${yStart + 190} Q 540 ${yStart - 20} 1560 ${yStart - 135} L 1560 ${yStart - 110} Q 540 ${yStart + 6} -120 ${yStart + 216} Z`}
                    fill="url(#ribFace)"
                    opacity={0.28 + (i % 4) * 0.07}
                  />
                </g>
              );
            })}
          </svg>

          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(255, 255, 255, 0.42) 0%, rgba(233, 242, 240, 0.32) 34%, rgba(233, 242, 240, 0.88) 68%, #E9F2F0 92%, #F3F8F7 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 75% 55% at 80% 15%, rgba(188, 224, 238, 0.45) 0%, transparent 65%), radial-gradient(ellipse 65% 50% at 15% 85%, rgba(143, 214, 198, 0.35) 0%, transparent 65%)",
            }}
          />
        </div>
      </div>

      {/* Main Content Frame — Xweather Desktop Bottom-Aligned / Mobile Split Geometry */}
      <div
        ref={heroContentRef}
        className="xweather-container flex flex-1 flex-col justify-between lg:flex-row lg:items-end"
      >
        <div className="flex w-full flex-1 flex-col justify-between gap-x-10 gap-y-8 lg:mt-auto lg:flex-none lg:flex-row lg:items-end lg:border-t lg:border-[#1D323A]/15 lg:pt-7">
          {/* Left Block: Eyebrow + H1 + Subhead */}
          <div className="flex max-w-[820px] flex-col gap-4">
            <p className="hero-gsap-item font-heading text-xs font-semibold tracking-[0.14em] uppercase text-teal-700 sm:text-[13px]">
              {HOME_HERO.eyebrow}
            </p>

            <h1 className="hero-gsap-item font-heading text-[2.25rem] font-medium leading-[1.08] tracking-[-0.035em] text-balance text-[#1D323A] sm:text-[3rem] md:text-[3.5rem] lg:text-[4rem] 2xl:text-[4.5rem]">
              {HOME_HERO.h1}
            </h1>

            <p className="hero-gsap-item font-heading text-lg font-medium tracking-[-0.015em] text-teal-800 sm:text-xl 2xl:text-2xl">
              {HOME_HERO.subhead}
            </p>
          </div>

          {/* Right Block: Body Paragraph + 3 Verbatim CTAs */}
          <div className="hero-gsap-item flex flex-col gap-6 border-t border-[#1D323A]/15 pt-6 lg:max-w-[480px] lg:border-t-0 lg:pt-0 2xl:max-w-[540px]">
            <p className="text-base leading-[1.6] text-ink-secondary sm:text-[17px] 2xl:text-lg">
              {HOME_HERO.body}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <TactileButton
                href={HOME_HERO.primaryCta.href}
                variant="primary"
                size="md"
              >
                {HOME_HERO.primaryCta.label}
              </TactileButton>

              <TactileButton
                href={HOME_HERO.secondaryCta.href}
                variant="secondary"
                size="md"
              >
                {HOME_HERO.secondaryCta.label}
              </TactileButton>

              <button
                type="button"
                onClick={() => openVideo(FEATURED_VIDEOS[0])}
                className="glass-chip inline-flex h-11 cursor-pointer items-center gap-2 px-4 text-sm font-medium text-teal-900 transition-colors hover:bg-white/75"
              >
                <Play className="h-3.5 w-3.5 fill-current text-teal-700" />
                <span>{HOME_HERO.videoCta.label}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
