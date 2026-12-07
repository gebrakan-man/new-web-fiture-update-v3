"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Info,
  Search,
  Sparkles,
} from "lucide-react";
import type { ServiceDetailPageData } from "@/data/services-detail-data";
import { VERIFIED_CLIENTS } from "@/data/site-data";
import { TactileButton } from "@/components/ui/TactileButton";
import { PatientDiscoveryMap } from "@/components/shared/PatientDiscoveryMap";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const CAPABILITY_VISUAL_FALLBACKS = [
  { src: "/images/portfolio/ezra-full.jpg", client: "EZRA Clinic" },
  { src: "/images/portfolio/illumia-full.jpg", client: "Illumia Medical" },
  { src: "/images/portfolio/dermally-full.jpg", client: "DermAlly Specialist Skin" },
  { src: "/images/portfolio/papilia-full.jpg", client: "Papilla Hair Care" },
  { src: "/images/portfolio/tsc-full.jpg", client: "The Skincare Clinic" },
  { src: "/images/portfolio/msd-full.jpg", client: "MSDermatology" },
];

function XweatherLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono-tech inline-flex items-center gap-2 text-xs text-[#07A3B1]">
      <span className="h-1.5 w-1.5 shrink-0 bg-[#07A3B1]" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export function ServiceDetailPageTemplate({
  data,
}: {
  data: ServiceDetailPageData;
}) {
  const [activeCapIdx, setActiveCapIdx] = useState(0);
  const [capDir, setCapDir] = useState<"down" | "up" | "none">("none");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveCapIdx(0);
    setCapDir("none");
    setOpenFaqIdx(0);
  }, [data.slug]);

  // Subtle non-blocking GSAP entrance (never locks elements at opacity: 0)
  useEffect(() => {
    const scope = rootRef.current;
    if (!scope) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".gsap-svc-hero", {
        y: 14,
        duration: 0.55,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.utils.toArray<HTMLElement>(".gsap-svc-lift").forEach((el) => {
        gsap.from(el, {
          y: 16,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        });
      });
    }, scope);

    return () => ctx.revert();
  }, [data.slug]);

  const handleSelectCapability = (idx: number) => {
    if (idx === activeCapIdx) return;
    setCapDir(idx > activeCapIdx ? "down" : "up");
    setActiveCapIdx(idx);
  };

  const heroImage = data.heroImage ?? "/images/clinics/specialist-clinic.jpg";
  const showcaseImage = data.showcaseImage ?? "/images/portfolio/ezra-full.jpg";
  const repeatedClients = [...VERIFIED_CLIENTS, ...VERIFIED_CLIENTS];
  const useAlternatingSplits = data.capabilities.items.length <= 3;
  const activeCap =
    data.capabilities.items[activeCapIdx] ?? data.capabilities.items[0];
  const activeCapFallback =
    CAPABILITY_VISUAL_FALLBACKS[
      activeCapIdx % CAPABILITY_VISUAL_FALLBACKS.length
    ];
  const activeCapVisual =
    activeCap?.image ??
    (activeCapIdx === 0 ? showcaseImage : activeCapFallback.src);
  const activeCapClient =
    activeCapIdx === 0
      ? (data.showcaseClient ?? activeCapFallback.client)
      : activeCapFallback.client;

  return (
    <div ref={rootRef} className="bg-background text-[#1D323A]">
      {/* ================================================================
       * BAND 1 — XWEATHER PROTECT FULL-BLEED BRIGHT HERO (Asymmetric Bottom Split)
       * Exact geometry of new-web-fiture.vercel.app/services + xweather.com
       * ================================================================ */}
      <section
        data-nav-theme="light"
        className="relative z-10 flex min-h-[76svh] w-full flex-col justify-end overflow-clip bg-gradient-to-br from-[#F9FDFC] via-[#EAF6F4] to-[#CBE8F3] pt-[calc(var(--header-height)+3rem)] pb-14 text-[#1D323A] sm:min-h-[80svh] sm:pb-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <img
            src={heroImage}
            alt=""
            className="h-full w-full object-cover object-center opacity-20 mix-blend-multiply"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(249,253,252,0.48) 0%, rgba(233,242,240,0.78) 58%, #E9F2F0 100%)",
            }}
          />
        </div>

        <div className="xweather-container">
          <div className="flex flex-col justify-between gap-8 pt-6 lg:flex-row lg:items-end lg:gap-12 lg:pt-10">
            {/* Left column: quiet breadcrumb + light display H1 + proof checks */}
            <div className="max-w-[740px] space-y-5">
              <div className="gsap-svc-hero flex flex-wrap items-center gap-2 font-mono-tech text-xs text-[#07A3B1]">
                <Link
                  href="/services"
                  className="transition-colors hover:text-[#1D323A]"
                >
                  Services
                </Link>
                <span className="text-[#07A3B1]/50">/</span>
                <span>{data.eyebrow}</span>
              </div>

              <h1 className="gsap-svc-hero font-heading text-[2.35rem] font-light leading-[1.06] tracking-[-0.04em] text-balance text-[#1D323A] sm:text-[3.25rem] lg:text-[3.85rem]">
                {data.heroHeadline}
              </h1>

              <p className="gsap-svc-hero font-heading max-w-2xl text-base font-normal text-[#07A3B1] sm:text-lg">
                {data.heroSubheadline}
              </p>

              <ul className="gsap-svc-hero flex flex-col gap-x-6 gap-y-2 pt-1 text-sm font-medium text-[#1D323A] sm:flex-row sm:flex-wrap">
                {data.highlightsBar.map((item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <Check
                      className="h-4 w-4 shrink-0 text-[#07A3B1]"
                      strokeWidth={2.2}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right column: concise editorial brief + CTA + inline link */}
            <div className="gsap-svc-hero flex flex-col gap-6 lg:max-w-[420px]">
              <p className="text-[15.5px] leading-[1.65] text-ink-secondary">
                {data.heroBody}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <TactileButton
                  href={data.primaryCta.href}
                  variant="primary"
                  size="md"
                >
                  {data.primaryCta.label}
                </TactileButton>
                <Link
                  href={data.secondaryCta.href}
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#07A3B1] transition-colors hover:text-[#1D323A]"
                >
                  <span>{data.secondaryCta.label}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 1B — BORDERLESS METRICS STRIP (OPTIONAL) + CLIENT MARQUEE
       * ================================================================ */}
      <section
        data-nav-theme="light"
        className="border-b border-[#E3ECEA] bg-white"
      >
        {data.featuredStats && data.featuredStats.length > 0 && (
          <div className="xweather-container border-b border-[#E3ECEA] py-12 sm:py-16">
            <div className="grid gap-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#D9E2E0]">
              {data.featuredStats.map((st, idx) => (
                <div
                  key={st.label}
                  className={cn(
                    "py-1",
                    idx === 0
                      ? "sm:pr-10"
                      : idx === data.featuredStats!.length - 1
                        ? "sm:pl-10"
                        : "sm:px-10"
                  )}
                >
                  <p className="font-heading tabular-nums text-4xl font-light tracking-[-0.035em] text-[#1D323A] sm:text-5xl">
                    {st.value}
                  </p>
                  <p className="mt-2 text-sm font-medium text-[#5C7278]">
                    {st.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="xweather-container py-7">
          <div className="marquee-mask overflow-hidden">
            <div className="marquee-track items-center gap-12 sm:gap-16">
              {repeatedClients.map((client, idx) => (
                <div
                  key={`${client.name}-${idx}`}
                  className="flex shrink-0 items-center justify-center px-2 opacity-65 transition-opacity hover:opacity-100"
                >
                  <img
                    src={client.logo}
                    alt={client.name}
                    className={`${client.heightClass} w-auto max-w-[130px] object-contain brightness-0`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
       * CLIENT BRIEF: SQUARE PATIENT DISCOVERY MAP ON SEO, GEO & AEO PAGE
       * ================================================================ */}
      {data.showSquareDiscoveryMap && (
        <section
          data-nav-theme="light"
          className="border-b border-[#E3ECEA] bg-white py-16 sm:py-24"
        >
          <div className="xweather-container">
            <PatientDiscoveryMap variant="square" />
          </div>
        </section>
      )}

      {/* ================================================================
       * BAND 2 — XWEATHER EDITORIAL LEAD-IN + HORIZONTAL HAIRLINE TIMELINE
       * Modeled 1:1 on Xweather Renewable Energy editorial band
       * ================================================================ */}
      <section data-nav-theme="light" className="bg-background py-20 sm:py-28">
        <div className="xweather-container">
          {/* Asymmetric 12-col Xweather editorial narrative */}
          <div className="gsap-svc-lift grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <XweatherLabel>{data.opportunity.eyebrow}</XweatherLabel>
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-heading max-w-3xl text-[2rem] font-light leading-[1.1] tracking-[-0.035em] text-[#1D323A] sm:text-[2.75rem]">
                {data.opportunity.heading}
              </h2>
              <div className="mt-6 max-w-2xl space-y-4 text-[15.5px] leading-[1.7] text-ink-secondary">
                {data.opportunity.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <p className="mt-6 font-heading text-base font-medium text-[#07A3B1]">
                {data.opportunity.closingLine}
              </p>
            </div>
          </div>

          {/* Optional Search Intent Comparison — Borderless Editorial Ledger */}
          {data.opportunity.searchComparisons && (
            <div className="gsap-svc-lift mt-16 border-t border-[#D9E2E0] pt-12">
              <div
                className={cn(
                  "grid gap-10 lg:gap-14",
                  data.opportunity.searchComparisons.rightItems
                    ? "lg:grid-cols-12"
                    : "lg:grid-cols-12"
                )}
              >
                <div
                  className={cn(
                    data.opportunity.searchComparisons.rightItems
                      ? "lg:col-span-5"
                      : "lg:col-start-5 lg:col-span-8"
                  )}
                >
                  <div className="flex items-center gap-2 font-mono-tech text-xs text-[#07A3B1]">
                    <Search className="h-3.5 w-3.5" />
                    <span>{data.opportunity.searchComparisons.leftTitle}</span>
                  </div>
                  <ul className="mt-5 divide-y divide-[#D9E2E0] border-t border-b border-[#D9E2E0]">
                    {data.opportunity.searchComparisons.leftItems.map(
                      (q, idx) => (
                        <li
                          key={q}
                          className="flex items-baseline justify-between gap-4 py-3.5 text-[15px] text-[#1D323A]"
                        >
                          <span>{q}</span>
                          <span className="font-mono-tech text-[11px] text-[#5C7278]">
                            0{idx + 1}
                          </span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                {data.opportunity.searchComparisons.rightItems && (
                  <div className="rounded-2xl bg-gradient-to-br from-[#EAF7F5] via-[#DFF2F0] to-[#CBE8F3]/75 p-7 sm:p-9 lg:col-span-7">
                    <div className="flex items-center gap-2 font-mono-tech text-xs text-[#07A3B1]">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>
                        {data.opportunity.searchComparisons.rightTitle}
                      </span>
                    </div>
                    <ul className="mt-5 divide-y divide-[#07A3B1]/15 border-t border-[#07A3B1]/15">
                      {data.opportunity.searchComparisons.rightItems.map(
                        (q) => (
                          <li
                            key={q}
                            className="py-4 text-[15px] leading-[1.55] text-[#1D323A]"
                          >
                            {q}
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Optional Opportunity Pillars — Exact Xweather Horizontal Hairline Timeline */}
          {data.opportunity.cards && data.opportunity.cards.length > 0 && (
            <div className="gsap-svc-lift mt-20">
              <div
                className={cn(
                  "grid gap-10 border-t border-[#D9E2E0] pt-8 sm:grid-cols-2 lg:gap-8",
                  data.opportunity.cards.length === 3
                    ? "lg:grid-cols-3"
                    : "lg:grid-cols-4"
                )}
              >
                {data.opportunity.cards.map((pillar, idx) => (
                  <div key={pillar.title} className="relative flex flex-col">
                    <span
                      aria-hidden="true"
                      className="mb-5 hidden h-2 w-2 -translate-y-[36px] bg-white ring-1 ring-[#07A3B1] lg:block"
                    />
                    <div className="inline-flex w-fit items-center overflow-hidden rounded-[4px] border border-[#CFE5E2] bg-white text-xs">
                      <span className="border-r border-[#CFE5E2] px-2.5 py-1.5 font-mono-tech text-[#07A3B1]">
                        0{idx + 1}
                      </span>
                      <span className="px-3 py-1.5 font-medium text-[#1D323A]">
                        {pillar.title}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-[1.68] text-[#5C7278]">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================
       * OPTIONAL LANDSCAPE NOTICE (ChatGPT & AI Advertising Eligibility)
       * Exact Xweather Unboxed 2-Column Hairline Grid on Bright Brand Tint
       * ================================================================ */}
      {data.landscapeNotice && (
        <section
          data-nav-theme="light"
          className="bg-gradient-to-br from-[#E9F2F0] via-[#DCF1EE] to-[#CBE8F3] py-20 text-[#1D323A] sm:py-28"
        >
          <div className="xweather-container">
            <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="lg:sticky lg:top-28 lg:col-span-4">
                <XweatherLabel>{data.landscapeNotice.eyebrow}</XweatherLabel>
                <h2 className="font-heading mt-4 text-3xl font-light leading-[1.12] tracking-[-0.03em] text-[#1D323A] sm:text-[2.35rem]">
                  {data.landscapeNotice.heading}
                </h2>
                {data.landscapeNotice.updatedLabel && (
                  <p className="mt-4 inline-flex items-center gap-1.5 rounded-[4px] border border-[#07A3B1]/25 bg-white/80 px-3 py-1 font-mono-tech text-xs text-[#1D323A]">
                    <Info className="h-3.5 w-3.5 text-[#07A3B1]" />
                    <span>{data.landscapeNotice.updatedLabel}</span>
                  </p>
                )}
                <div className="mt-5 space-y-3 text-sm leading-[1.68] text-ink-secondary">
                  {data.landscapeNotice.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {data.landscapeNotice.ctaLabel &&
                  data.landscapeNotice.ctaHref && (
                    <div className="mt-7">
                      <TactileButton
                        href={data.landscapeNotice.ctaHref}
                        variant="primary"
                        size="md"
                      >
                        {data.landscapeNotice.ctaLabel}
                      </TactileButton>
                    </div>
                  )}
              </div>

              <div className="lg:col-span-8">
                <div className="grid gap-x-10 gap-y-1 border-t border-[#07A3B1]/20 sm:grid-cols-2">
                  {data.landscapeNotice.platforms.map((pl) => (
                    <div
                      key={pl.name}
                      className="border-b border-[#07A3B1]/20 py-7"
                    >
                      <h3 className="font-heading text-xl font-normal tracking-[-0.02em] text-[#1D323A]">
                        {pl.name}
                      </h3>
                      <p className="mt-2.5 text-sm leading-[1.65] text-ink-secondary">
                        {pl.status}
                      </p>
                    </div>
                  ))}
                </div>
                {data.landscapeNotice.footnote && (
                  <p className="mt-6 text-xs text-[#5C7278]">
                    {data.landscapeNotice.footnote}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ================================================================
       * BAND 3 — CORE CAPABILITIES
       * <= 3 items: Exact /services#video-content Alternating Borderless Splits
       * >= 4 items: Exact Xweather Interactive Left Hairline Index + Stage Split
       * ZERO repetitive bordered box grids!
       * ================================================================ */}
      <section data-nav-theme="light" className="bg-white py-20 sm:py-28">
        <div className="xweather-container">
          <div className="gsap-svc-lift grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <XweatherLabel>{data.capabilities.eyebrow}</XweatherLabel>
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-heading max-w-3xl text-[2rem] font-light leading-[1.1] tracking-[-0.035em] text-[#1D323A] sm:text-[2.75rem]">
                {data.capabilities.heading}
              </h2>
              <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.68] text-[#5C7278]">
                {data.capabilities.intro}
              </p>
            </div>
          </div>

          {useAlternatingSplits ? (
            /* Exact new-web-fiture.vercel.app/services#video-content Alternating Borderless Splits */
            <div className="mt-16 space-y-20 border-t border-[#E3ECEA] pt-16 sm:mt-20 sm:space-y-28">
              {data.capabilities.items.map((item, idx) => {
                const reversed = idx % 2 === 1;
                const fallbackItem =
                  CAPABILITY_VISUAL_FALLBACKS[
                    idx % CAPABILITY_VISUAL_FALLBACKS.length
                  ];
                const visual =
                  item.image ?? (idx === 0 ? showcaseImage : fallbackItem.src);
                const visualClient =
                  idx === 0
                    ? (data.showcaseClient ?? fallbackItem.client)
                    : fallbackItem.client;
                return (
                  <div
                    key={item.title}
                    className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
                  >
                    <div
                      className={cn("lg:col-span-6", reversed && "lg:order-2")}
                    >
                      <p className="font-mono-tech text-xs text-[#07A3B1]">
                        0{idx + 1}
                        {item.subtitle ? ` · ${item.subtitle}` : ""}
                      </p>
                      <h3 className="font-heading mt-3 text-[1.85rem] font-light leading-[1.12] tracking-[-0.03em] text-[#1D323A] sm:text-[2.35rem]">
                        {item.title}
                      </h3>
                      <p className="mt-4 text-[15.5px] leading-[1.68] text-ink-secondary">
                        {item.description}
                      </p>

                      {item.bullets && (
                        <ul className="mt-7 grid gap-x-6 gap-y-3 border-t border-[#E3ECEA] pt-6 sm:grid-cols-2">
                          {item.bullets.map((b) => (
                            <li
                              key={b}
                              className="flex items-start gap-2.5 text-sm text-[#1D323A]"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#07A3B1]" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {item.ctaLabel && item.ctaHref && (
                        <div className="mt-7">
                          <Link
                            href={item.ctaHref}
                            className="group inline-flex items-center gap-2 text-sm font-medium text-[#07A3B1] transition-colors hover:text-[#1D323A]"
                          >
                            <span>{item.ctaLabel}</span>
                            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#07A3B1]/25 transition-all group-hover:border-[#07A3B1] group-hover:bg-[#07A3B1] group-hover:text-white">
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </span>
                          </Link>
                        </div>
                      )}
                    </div>

                    <div
                      className={cn("lg:col-span-6", reversed && "lg:order-1")}
                    >
                      <div className="group overflow-hidden rounded-2xl bg-background">
                        <div className="aspect-[16/10] w-full overflow-hidden">
                          <img
                            src={visual}
                            alt={item.title}
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="px-6 py-4">
                          <p className="font-mono-tech text-xs text-[#07A3B1]">
                            {visualClient}
                          </p>
                          <p className="mt-1 text-sm text-[#5C7278]">
                            {idx === 0
                              ? data.showcaseCaption
                              : item.subtitle ?? item.title}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Exact Xweather Interactive Left Hairline Index + Right Split Stage */
            <div className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="border-t border-[#D9E2E0] lg:col-span-5">
                {data.capabilities.items.map((item, idx) => {
                  const isSelected = idx === activeCapIdx;
                  const cleanTitle = item.title.replace(/^\d+\.\s*/, "");
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => handleSelectCapability(idx)}
                      className={cn(
                        "group flex w-full cursor-pointer items-center justify-between gap-4 border-b border-[#D9E2E0] py-4 text-left transition-all duration-200",
                        isSelected
                          ? "text-[#1D323A]"
                          : "text-[#5C7278] hover:translate-x-1 hover:text-[#1D323A]"
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={cn(
                            "mt-2 h-2 w-2 shrink-0 transition-colors duration-200",
                            isSelected
                              ? "bg-[#07A3B1]"
                              : "bg-[#CBD7D4] group-hover:bg-[#07A3B1]/60"
                          )}
                        />
                        <div>
                          <p
                            className={cn(
                              "font-heading text-lg leading-snug tracking-[-0.02em]",
                              isSelected ? "font-medium" : "font-normal"
                            )}
                          >
                            {cleanTitle}
                          </p>
                          {item.subtitle && (
                            <p className="mt-0.5 text-xs text-[#5C7278]">
                              {item.subtitle}
                            </p>
                          )}
                        </div>
                      </div>
                      <span className="font-mono-tech shrink-0 text-xs text-[#5C7278]">
                        0{idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>

              {activeCap && (
                <div
                  key={activeCap.title}
                  className={cn(
                    "overflow-hidden rounded-2xl bg-background lg:col-span-7",
                    capDir === "down" && "blur-enter-down",
                    capDir === "up" && "blur-enter-up"
                  )}
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#E9F2F0]">
                    <img
                      src={activeCapVisual}
                      alt={activeCap.title}
                      className="h-full w-full object-cover object-[center_22%]"
                    />
                  </div>
                  <div className="p-7 sm:p-9">
                    <p className="font-mono-tech text-xs text-[#07A3B1]">
                      0{activeCapIdx + 1} · {activeCap.subtitle ?? activeCapClient}
                    </p>
                    <h3 className="font-heading mt-3 text-2xl font-light leading-snug tracking-[-0.025em] text-[#1D323A] sm:text-3xl">
                      {activeCap.title.replace(/^\d+\.\s*/, "")}
                    </h3>
                    <p className="mt-4 text-[15.5px] leading-[1.68] text-ink-secondary">
                      {activeCap.description}
                    </p>

                    {activeCap.bullets && (
                      <ul className="mt-6 grid gap-2.5 border-t border-[#D9E2E0] pt-5 sm:grid-cols-2">
                        {activeCap.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2 text-sm text-[#1D323A]"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#07A3B1]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#D9E2E0] pt-5">
                      <p className="text-xs leading-relaxed text-[#5C7278]">
                        {data.showcaseCaption}
                      </p>
                      {activeCap.ctaHref && activeCap.ctaLabel && (
                        <Link
                          href={activeCap.ctaHref}
                          className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#07A3B1] hover:text-[#1D323A]"
                        >
                          <span>{activeCap.ctaLabel}</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {(data.capabilities.closingLine || data.capabilities.ctaLabel) && (
            <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#E3ECEA] pt-8">
              {data.capabilities.closingLine && (
                <p className="font-heading text-base font-medium text-[#07A3B1]">
                  {data.capabilities.closingLine}
                </p>
              )}
              {data.capabilities.ctaLabel && data.capabilities.ctaHref && (
                <TactileButton
                  href={data.capabilities.ctaHref}
                  variant="primary"
                  size="md"
                >
                  {data.capabilities.ctaLabel}
                </TactileButton>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ================================================================
       * BAND 4 — OPTIONAL STRATEGIC PROCESS (Exact Xweather Horizontal Timeline)
       * Zero boxes, zero circular numbered badges
       * ================================================================ */}
      {data.processSteps && (
        <section
          data-nav-theme="light"
          className="border-t border-[#E3ECEA] bg-background py-20 sm:py-28"
        >
          <div className="xweather-container">
            <div className="gsap-svc-lift grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <XweatherLabel>{data.processSteps.eyebrow}</XweatherLabel>
              </div>
              <div className="lg:col-span-8">
                <h2 className="font-heading max-w-3xl text-[2rem] font-light leading-[1.1] tracking-[-0.035em] text-[#1D323A] sm:text-[2.65rem]">
                  {data.processSteps.heading}
                </h2>
                {data.processSteps.intro && (
                  <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.68] text-[#5C7278]">
                    {data.processSteps.intro}
                  </p>
                )}
              </div>
            </div>

            <div className="gsap-svc-lift mt-16 grid gap-x-8 gap-y-12 border-t border-[#D9E2E0] pt-8 sm:grid-cols-2 lg:grid-cols-3">
              {data.processSteps.steps.map((st) => (
                <div key={st.number} className="flex flex-col">
                  <div className="inline-flex w-fit items-center overflow-hidden rounded-[4px] border border-[#CFE5E2] bg-white text-xs">
                    <span className="border-r border-[#CFE5E2] px-2.5 py-1.5 font-mono-tech text-[#07A3B1]">
                      {st.number}
                    </span>
                    <span className="px-3 py-1.5 font-medium text-[#1D323A]">
                      {st.title}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-[1.68] text-[#5C7278]">
                    {st.description}
                  </p>
                </div>
              ))}
            </div>

            {data.processSteps.closingLine && (
              <p className="mt-12 font-heading text-base font-medium text-[#07A3B1]">
                {data.processSteps.closingLine}
              </p>
            )}
          </div>
        </section>
      )}

      {/* ================================================================
       * BAND 5 — WHO WE WORK WITH (Exact Xweather "Offering" 2-Col Unboxed Hairline Grid)
       * Bright Fiture Mint-Sky Surface, border-b dividers only
       * ================================================================ */}
      <section
        data-nav-theme="light"
        className="bg-gradient-to-br from-[#E9F2F0] via-[#DCF1EE] to-[#CBE8F3] py-20 text-[#1D323A] sm:py-28"
      >
        <div className="xweather-container">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:sticky lg:top-28 lg:col-span-4">
              <XweatherLabel>{data.whoWeWorkWith.eyebrow}</XweatherLabel>
              <h2 className="font-heading mt-4 text-3xl font-light leading-[1.12] tracking-[-0.03em] text-[#1D323A] sm:text-[2.35rem]">
                {data.whoWeWorkWith.heading}
              </h2>
              <p className="mt-4 text-sm leading-[1.68] text-ink-secondary">
                {data.whoWeWorkWith.intro}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <TactileButton
                  href={data.whoWeWorkWith.ctaHref ?? "/contact"}
                  variant="primary"
                  size="md"
                >
                  {data.whoWeWorkWith.ctaLabel ?? "Speak to our strategists"}
                </TactileButton>
                <Link
                  href="/clinics"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#07A3B1] hover:text-[#1D323A]"
                >
                  <span>Browse clinic specialties</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="grid gap-x-10 gap-y-1 border-t border-[#07A3B1]/20 sm:grid-cols-2 lg:col-span-8">
              {data.whoWeWorkWith.segments.map((seg) => (
                <div
                  key={seg.title}
                  className="border-b border-[#07A3B1]/20 py-7"
                >
                  <h3 className="font-heading text-xl font-normal tracking-[-0.02em] text-[#1D323A]">
                    {seg.title}
                  </h3>
                  {seg.subtitle && (
                    <p className="mt-1.5 text-xs font-medium text-[#07A3B1]">
                      {seg.subtitle}
                    </p>
                  )}
                  <p className="mt-2.5 text-sm leading-[1.65] text-ink-secondary">
                    {seg.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 6 — PERFORMANCE & ATTRIBUTION (Exact Xweather "Validation" Vertical Ledger)
       * Pure white surface, Left 5-col intro, Right 7-col divide-y ledger
       * ================================================================ */}
      <section data-nav-theme="light" className="bg-white py-20 sm:py-28">
        <div className="xweather-container">
          <div className="gsap-svc-lift grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <XweatherLabel>{data.performance.eyebrow}</XweatherLabel>
              <h2 className="font-heading mt-4 text-3xl font-light leading-[1.12] tracking-[-0.03em] text-[#1D323A] sm:text-[2.45rem]">
                {data.performance.heading}
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.68] text-[#5C7278]">
                {data.performance.intro}
              </p>
              {data.performance.closingLine && (
                <p className="mt-6 font-heading text-sm font-medium text-[#07A3B1]">
                  {data.performance.closingLine}
                </p>
              )}
            </div>

            <div className="divide-y divide-[#D9E2E0] border-t border-b border-[#D9E2E0] lg:col-span-7">
              {data.performance.metrics.map((m) => (
                <div key={m.title} className="py-6">
                  <h3 className="font-heading text-xl font-normal tracking-[-0.02em] text-[#1D323A]">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.65] text-[#5C7278]">
                    {m.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 7 — PEPPERMINT 2-COLUMN STICKY FAQ (Exact /services pattern)
       * ================================================================ */}
      <section
        data-nav-theme="light"
        className="border-t border-[#E3ECEA] bg-background py-20 sm:py-28"
      >
        <div className="xweather-container">
          <div className="grid items-start gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
            <div className="lg:sticky lg:top-28">
              <XweatherLabel>Frequently asked questions</XweatherLabel>
              <h2 className="font-heading mt-4 text-[2rem] font-light leading-[1.08] tracking-[-0.035em] text-[#1D323A] sm:text-[2.65rem]">
                {data.faqHeading}
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5C7278]">
                Have specific questions on HCSA boundaries, timelines, or how
                this connects with your clinic&apos;s wider growth channels?
              </p>
              <div className="mt-6">
                <TactileButton href="/contact" variant="primary" size="md">
                  Speak to Our Team
                </TactileButton>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {data.faqs.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={item.question}
                    className={cn(
                      "overflow-hidden rounded-[1.25rem] border transition-colors duration-200",
                      isOpen
                        ? "border-[#8FD6C6] bg-white"
                        : "border-[#DCEAE7] bg-white/85 hover:border-[#BCE0EE]"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-start gap-5 px-6 py-5 text-left sm:px-7 sm:py-6"
                    >
                      <ArrowUp
                        strokeWidth={1.6}
                        className={cn(
                          "mt-1 h-5 w-5 shrink-0 transition-transform duration-300 ease-out",
                          isOpen
                            ? "rotate-0 text-[#07A3B1]"
                            : "rotate-180 text-[#1D323A]"
                        )}
                      />
                      <span className="font-heading text-base font-medium leading-snug tracking-[-0.015em] text-[#1D323A] sm:text-lg">
                        {item.question}
                      </span>
                    </button>

                    <div
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="pr-6 pb-6 pl-[4rem] text-sm leading-[1.68] text-ink-secondary sm:pr-10 sm:pl-[4.25rem] sm:text-[15px]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 8 — CONNECTED SERVICES (Xweather Unboxed Hairline Row) +
       * HORIZONTAL NEXT-STEP FEATURE STRIP (Exact Xweather renewable_9.png)
       * ================================================================ */}
      <section data-nav-theme="light" className="bg-white py-20 sm:py-24">
        <div className="xweather-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <XweatherLabel>Connected services</XweatherLabel>
              <h2 className="font-heading mt-3 text-2xl font-light tracking-[-0.03em] text-[#1D323A] sm:text-3xl">
                Build an integrated healthcare marketing system.
              </h2>
            </div>
            <Link
              href="/services"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#07A3B1] hover:text-[#1D323A]"
            >
              <span>All healthcare services</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10 grid gap-x-10 gap-y-2 border-t border-[#D9E2E0] md:grid-cols-3">
            {data.relatedLinks.map((rl) => (
              <Link
                key={rl.href}
                href={rl.href}
                className="group flex flex-col justify-between border-b border-[#D9E2E0] py-7 transition-colors hover:border-[#07A3B1]"
              >
                <div>
                  <h3 className="font-heading text-xl font-normal tracking-[-0.02em] text-[#1D323A] transition-colors group-hover:text-[#07A3B1]">
                    {rl.label}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.65] text-[#5C7278]">
                    {rl.description}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#1D323A] group-hover:text-[#07A3B1]">
                  <span>Learn more</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4E4E1] transition-all group-hover:border-[#07A3B1] group-hover:bg-[#07A3B1] group-hover:text-white">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </span>
              </Link>
            ))}
          </div>

          {/* Exact Xweather Bottom Horizontal Feature Strip (Zero Centered Gradient Box!) */}
          <div className="mt-20 grid items-center gap-8 border-t border-[#D9E2E0] pt-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <XweatherLabel>Next step</XweatherLabel>
              <p className="mt-3 text-sm font-medium text-[#07A3B1]">
                {data.finalCta.tagline}
              </p>
            </div>

            <div className="grid items-center gap-7 border-b border-[#D9E2E0] pb-12 sm:grid-cols-[240px_1fr] lg:col-span-8">
              <div className="overflow-hidden rounded-xl bg-[#E9F2F0]">
                <img
                  src={showcaseImage}
                  alt={data.finalCta.heading}
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
              <div>
                <h2 className="font-heading text-2xl font-light leading-snug tracking-[-0.025em] text-[#1D323A] sm:text-[1.85rem]">
                  {data.finalCta.heading}
                </h2>
                <p className="mt-2.5 text-sm leading-[1.65] text-[#5C7278]">
                  {data.finalCta.body}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <TactileButton href="/contact" variant="primary" size="md">
                    {data.finalCta.primaryLabel}
                  </TactileButton>
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#07A3B1] hover:text-[#1D323A]"
                  >
                    <span>{data.finalCta.secondaryLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
