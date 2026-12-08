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
import type {
  ServiceDetailPageData,
  ServiceExtraSection,
} from "@/data/services/types";
import { SITE_META, VERIFIED_CLIENTS } from "@/data/site-data";
import { PORTFOLIO_VIDEOS, PORTFOLIO_WEBSITES } from "@/data/portfolio-data";
import { TactileButton } from "@/components/ui/TactileButton";
import { PatientDiscoveryMap } from "@/components/shared/PatientDiscoveryMap";
import { ServiceFeaturedStatsBand } from "@/components/services/ServiceFeaturedStatsBand";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const CAPABILITY_VISUAL_FALLBACKS = [
  "/images/portfolio/ezra-full.jpg",
  "/images/portfolio/illumia-full.jpg",
  "/images/portfolio/dermally-full.jpg",
  "/images/portfolio/papilia-full.jpg",
  "/images/portfolio/tsc-full.jpg",
  "/images/portfolio/msd-full.jpg",
];

function XweatherLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono-tech inline-flex items-center gap-2 text-xs text-teal-700">
      <span className="h-1.5 w-1.5 shrink-0 bg-teal-700" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

function ExtraSectionBand({ sec }: { sec: ServiceExtraSection }) {
  return (
    <section
      data-nav-theme="light"
      className="bg-grad-ice relative overflow-hidden border-t border-[#E3ECEA] py-20 sm:py-28"
    >
      <div className="xweather-container relative z-10">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            {sec.eyebrow && <XweatherLabel>{sec.eyebrow}</XweatherLabel>}
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-heading max-w-3xl text-[2rem] font-light leading-[1.1] tracking-[-0.035em] text-[#1D323A] sm:text-[2.65rem]">
              {sec.heading}
            </h2>
            {sec.paragraphs && sec.paragraphs.length > 0 && (
              <div className="mt-5 max-w-3xl space-y-4 text-[15.5px] leading-[1.7] text-ink-secondary">
                {sec.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            )}
          </div>
        </div>

        {sec.questions && sec.questions.length > 0 && (
          <div className="glass-card mt-10 p-6 sm:p-8">
            <ul className="grid gap-3 sm:grid-cols-2">
              {sec.questions.map((q, idx) => (
                <li
                  key={q}
                  className="flex items-start gap-3 rounded-2xl bg-white/75 px-4 py-3 text-[15px] text-teal-900"
                >
                  <span className="font-mono-tech mt-0.5 text-xs font-semibold text-teal-700">
                    0{idx + 1}
                  </span>
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {sec.chips && sec.chips.length > 0 && (
          <div className="mt-12 border-t border-teal-900/10 pt-10">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {sec.chips.map((c, idx) => (
                <div
                  key={c}
                  className="flex items-center justify-between gap-4 rounded-2xl border-[1.5px] border-white/90 bg-gradient-to-br from-white/75 via-white/55 to-ice/40 px-5 py-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.92),0_4px_16px_-10px_rgba(7,72,82,0.09)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.96),0_10px_22px_-12px_rgba(7,72,82,0.14)]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-700/10 text-teal-700">
                      <Check className="h-3.5 w-3.5 stroke-[2.4]" />
                    </span>
                    <span className="font-heading text-[15px] font-medium tracking-[-0.01em] text-teal-900">
                      {c}
                    </span>
                  </div>
                  <span className="font-mono-tech shrink-0 text-xs font-medium text-teal-700/70">
                    0{idx + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {sec.items && sec.items.length > 0 && (
          <div
            className={cn(
              "mt-12 grid gap-6",
              sec.items.length === 1
                ? "grid-cols-1"
                : sec.items.length === 2 || sec.items.length === 4
                  ? "md:grid-cols-2"
                  : "sm:grid-cols-2 lg:grid-cols-3"
            )}
          >
            {sec.items.map((item) => (
              <div
                key={item.title + (item.subtitle ?? "")}
                className={cn(
                  "glass-card flex h-full flex-col justify-between !border-[1.5px] !border-white/90 !shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_4px_16px_-10px_rgba(7,72,82,0.09)]",
                  sec.items && sec.items.length === 2
                    ? "p-7 sm:p-9"
                    : "p-6 sm:p-7"
                )}
              >
                <div>
                  <h3 className="font-heading text-xl font-medium tracking-[-0.02em] text-teal-900">
                    {item.title}
                  </h3>
                  {item.subtitle && (
                    <p className="mt-1 text-xs font-medium text-teal-700">
                      {item.subtitle}
                    </p>
                  )}
                  {item.description && (
                    <p className="mt-3 text-sm leading-[1.65] text-ink-secondary">
                      {item.description}
                    </p>
                  )}
                  {item.extraParagraphs &&
                    item.extraParagraphs.map((ep) => (
                      <p
                        key={ep}
                        className="mt-2.5 text-sm leading-[1.65] text-ink-secondary"
                      >
                        {ep}
                      </p>
                    ))}
                  {item.bullets && item.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2 border-t border-teal-900/10 pt-4">
                      {item.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-sm text-teal-900"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {item.ctaLabel && item.ctaHref && (
                  <div className="mt-5 pt-2">
                    <Link
                      href={item.ctaHref}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 hover:text-teal-900"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {sec.steps && sec.steps.length > 0 && (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sec.steps.map((st) => (
              <div key={st.number + st.title} className="glass-card p-6">
                <p className="font-mono-tech text-xs font-semibold text-teal-700">
                  {st.number}
                </p>
                <h3 className="font-heading mt-2 text-lg font-medium text-teal-900">
                  {st.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-ink-secondary">
                  {st.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {(sec.closingLine || sec.ctaLabel) && (
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-teal-900/10 pt-7">
            {sec.closingLine && (
              <p className="font-heading text-base font-medium text-teal-800">
                {sec.closingLine}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-3">
              {sec.ctaLabel && sec.ctaHref && (
                <TactileButton href={sec.ctaHref} variant="primary" size="md">
                  {sec.ctaLabel}
                </TactileButton>
              )}
              {sec.secondaryCtaLabel && sec.secondaryCtaHref && (
                <TactileButton
                  href={sec.secondaryCtaHref}
                  variant="secondary"
                  size="md"
                >
                  {sec.secondaryCtaLabel}
                </TactileButton>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function ServiceDetailPageTemplate({
  data,
}: {
  data: ServiceDetailPageData;
}) {
  const [activeCapIdx, setActiveCapIdx] = useState(0);
  const [capDir, setCapDir] = useState<"down" | "up" | "none">("none");
  const capCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveCapIdx(0);
    setCapDir("none");
    setOpenFaqIdx(0);
  }, [data.slug]);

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

  const handleSelectCapability = (idx: number, shouldScroll = false) => {
    if (idx !== activeCapIdx) {
      setCapDir(idx > activeCapIdx ? "down" : "up");
      setActiveCapIdx(idx);
    }
    if (shouldScroll) {
      const target = capCardRefs.current[idx];
      if (target) {
        const prefersReduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        const rect = target.getBoundingClientRect();
        const top = Math.max(0, rect.top + window.scrollY - 120);
        window.scrollTo({
          top,
          behavior: prefersReduced ? "auto" : "smooth",
        });
      }
    }
  };

  const heroImage = data.heroImage ?? "/images/clinics/specialist-clinic.jpg";
  const showcaseImage = data.showcaseImage ?? "/images/portfolio/ezra-full.jpg";
  const repeatedClients = [...VERIFIED_CLIENTS, ...VERIFIED_CLIENTS];
  const useAlternatingSplits = data.capabilities.items.length <= 3;
  const activeCap =
    data.capabilities.items[activeCapIdx] ?? data.capabilities.items[0];
  const activeCapVisual =
    activeCap?.image ??
    (activeCapIdx === 0
      ? showcaseImage
      : CAPABILITY_VISUAL_FALLBACKS[
          activeCapIdx % CAPABILITY_VISUAL_FALLBACKS.length
        ]);

  const extraAfter = (field: ServiceExtraSection["afterField"]) =>
    (data.extraSections ?? []).filter((s) => s.afterField === field);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://fiturehealth.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: "https://fiturehealth.com/services",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: data.eyebrow,
        item: `https://fiturehealth.com/services/${data.slug}`,
      },
    ],
  };

  return (
    <div ref={rootRef} className="bg-background text-[#1D323A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* BAND 1 — HERO */}
      <section
        data-nav-theme="light"
        className="bg-grad-mint-sky relative z-10 flex min-h-[76svh] w-full flex-col justify-end overflow-clip pt-[calc(var(--header-height)+3rem)] pb-14 text-[#1D323A] sm:min-h-[80svh] sm:pb-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <img
            src={heroImage}
            alt=""
            className="h-full w-full object-cover object-center opacity-18 mix-blend-multiply"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(245,255,255,0.52) 0%, rgba(229,255,255,0.72) 58%, rgba(243,248,247,0.92) 100%)",
            }}
          />
        </div>

        <div className="xweather-container">
          <div className="flex flex-col justify-between gap-8 pt-6 lg:flex-row lg:items-end lg:gap-12 lg:pt-10">
            <div className="max-w-[760px] space-y-5">
              <div className="gsap-svc-hero flex flex-wrap items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.06em] uppercase text-teal-800">
                <Link
                  href="/services"
                  className="transition-colors hover:text-[#1D323A]"
                >
                  Services
                </Link>
                <span className="text-teal-700/50">/</span>
                <span>{data.eyebrow}</span>
              </div>

              <h1 className="gsap-svc-hero font-heading text-[2.35rem] font-light leading-[1.06] tracking-[-0.04em] text-balance text-[#1D323A] sm:text-[3.25rem] lg:text-[3.85rem]">
                {data.heroHeadline}
              </h1>

              {data.heroSubheadline && (
                <p className="gsap-svc-hero font-heading max-w-2xl text-base font-medium text-teal-800 sm:text-lg">
                  {data.heroSubheadline}
                </p>
              )}

              {data.highlightsBar.length > 0 && (
                <ul className="gsap-svc-hero flex flex-col gap-x-6 gap-y-2 pt-1 text-sm font-medium text-[#1D323A] sm:flex-row sm:flex-wrap">
                  {data.highlightsBar.map((item) => (
                    <li key={item} className="inline-flex items-center gap-2">
                      <Check
                        className="h-4 w-4 shrink-0 text-teal-700"
                        strokeWidth={2.2}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="gsap-svc-hero flex flex-col gap-5 lg:max-w-[460px]">
              <p className="text-[15.5px] leading-[1.65] text-ink-secondary">
                {data.heroBody}
              </p>

              {data.heroExtraParagraphs?.map((p) => (
                <p
                  key={p}
                  className="text-[15px] leading-[1.65] text-ink-secondary"
                >
                  {p}
                </p>
              ))}

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <TactileButton
                  href={data.primaryCta.href}
                  variant="primary"
                  size="md"
                >
                  {data.primaryCta.label}
                </TactileButton>
                <Link
                  href={data.secondaryCta.href}
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-teal-800 transition-colors hover:text-[#1D323A]"
                >
                  <span>{data.secondaryCta.label}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 1B — FEATURED STATS (OPTIONAL) + CLIENT MARQUEE */}
      <section
        data-nav-theme="light"
        className="border-b border-[#E3ECEA] bg-white"
      >
        {data.featuredStats && data.featuredStats.length > 0 && (
          <ServiceFeaturedStatsBand
            stats={data.featuredStats}
            disclaimer={data.featuredStatsDisclaimer}
          />
        )}

        <div className="xweather-container py-7">
          <div className="marquee-mask overflow-hidden">
            <div className="marquee-track items-center gap-12 sm:gap-16">
              {repeatedClients.map((client, idx) => (
                <div
                  key={`${client.name}-${idx}`}
                  className="flex shrink-0 items-center justify-center px-2 opacity-60 transition-opacity hover:opacity-100"
                >
                  <img
                    src={client.logo}
                    alt={client.name}
                    className={`${client.heightClass} w-auto max-w-[130px] object-contain`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SQUARE PATIENT DISCOVERY MAP (SEO/GEO/AEO page) */}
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

      {/* BAND 2 — OPPORTUNITY / EXPERIENCE / DIFFERENCE */}
      <section data-nav-theme="light" className="bg-background py-20 sm:py-28">
        <div className="xweather-container">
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
              {data.opportunity.closingLine && (
                <p className="mt-6 font-heading text-base font-medium text-teal-800">
                  {data.opportunity.closingLine}
                </p>
              )}
              {data.opportunity.ctaLabel && data.opportunity.ctaHref && (
                <div className="mt-6">
                  <TactileButton
                    href={data.opportunity.ctaHref}
                    variant="secondary"
                    size="md"
                  >
                    {data.opportunity.ctaLabel}
                  </TactileButton>
                </div>
              )}
            </div>
          </div>

          {data.opportunity.searchComparisons && (
            <div className="gsap-svc-lift mt-16 border-t border-[#D9E2E0] pt-12">
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
                <div
                  className={cn(
                    data.opportunity.searchComparisons.rightItems
                      ? "lg:col-span-5"
                      : "lg:col-start-5 lg:col-span-8"
                  )}
                >
                  <div className="flex items-center gap-2 font-mono-tech text-xs text-teal-700">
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
                  <div className="bg-grad-mint-sky rounded-3xl p-7 sm:p-9 lg:col-span-7">
                    <div className="flex items-center gap-2 font-mono-tech text-xs text-teal-800">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>
                        {data.opportunity.searchComparisons.rightTitle}
                      </span>
                    </div>
                    <ul className="mt-5 divide-y divide-teal-900/15 border-t border-teal-900/15">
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

          {data.opportunity.cards && data.opportunity.cards.length > 0 && (
            <div className="gsap-svc-lift mt-16 grid gap-10 border-t border-[#D9E2E0] pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {data.opportunity.cards.map((card, idx) => (
                <div key={card.title} className="relative flex flex-col">
                  <div className="inline-flex w-fit items-center overflow-hidden rounded-lg border border-[#CFE5E2] bg-white text-xs">
                    <span className="border-r border-[#CFE5E2] px-2.5 py-1.5 font-mono-tech text-teal-700">
                      0{idx + 1}
                    </span>
                    <span className="px-3 py-1.5 font-medium text-[#1D323A]">
                      {card.title}
                    </span>
                  </div>
                  {card.subtitle && (
                    <p className="mt-3 text-xs font-medium text-teal-700">
                      {card.subtitle}
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-[1.68] text-ink-secondary">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {extraAfter("opportunity").map((sec) => (
        <ExtraSectionBand key={sec.heading} sec={sec} />
      ))}

      {/* OPTIONAL LANDSCAPE NOTICE (ChatGPT / AI Ads) */}
      {data.landscapeNotice && (
        <section
          data-nav-theme="light"
          className="bg-grad-mint-sky py-20 sm:py-24"
        >
          <div className="xweather-container">
            <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <XweatherLabel>{data.landscapeNotice.eyebrow}</XweatherLabel>
                <h2 className="font-heading mt-4 text-3xl font-light leading-[1.12] tracking-[-0.03em] text-[#1D323A] sm:text-[2.45rem]">
                  {data.landscapeNotice.heading}
                </h2>
                {data.landscapeNotice.updatedLabel && (
                  <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-xs font-medium text-teal-900">
                    <Info className="h-3.5 w-3.5 text-teal-700" />
                    <span>{data.landscapeNotice.updatedLabel}</span>
                  </p>
                )}
                <div className="mt-5 space-y-3 text-sm leading-[1.68] text-ink-secondary">
                  {data.landscapeNotice.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {data.landscapeNotice.footnote && (
                  <p className="mt-4 text-xs leading-relaxed text-teal-900">
                    {data.landscapeNotice.footnote}
                  </p>
                )}
                {data.landscapeNotice.ctaLabel &&
                  data.landscapeNotice.ctaHref && (
                    <div className="mt-6">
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

              <div className="lg:col-span-7">
                {data.landscapeNotice.subHeading && (
                  <h3 className="font-heading mb-4 text-xl font-medium text-teal-900">
                    {data.landscapeNotice.subHeading}
                  </h3>
                )}
                <div className="grid gap-4">
                  {data.landscapeNotice.platforms.map((pl) => (
                    <div key={pl.name} className="glass-card p-5 sm:p-6">
                      <h4 className="font-heading text-lg font-medium text-teal-900">
                        {pl.name}
                      </h4>
                      <p className="mt-2 text-sm leading-[1.65] text-ink-secondary">
                        {pl.status}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* BAND 3 — CORE CAPABILITIES */}
      <section
        data-nav-theme="light"
        className="border-t-2 border-teal-900/10 bg-white pt-24 pb-24 sm:pt-32 sm:pb-32"
      >
        <div className="xweather-container">
          {useAlternatingSplits ? (
            <>
              <div className="gsap-svc-lift grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <XweatherLabel>{data.capabilities.eyebrow}</XweatherLabel>
                </div>
                <div className="lg:col-span-8">
                  <h2 className="font-heading max-w-3xl text-[2rem] font-light leading-[1.1] tracking-[-0.035em] text-[#1D323A] sm:text-[2.75rem]">
                    {data.capabilities.heading}
                  </h2>
                  {data.capabilities.intro && (
                    <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.68] text-ink-secondary">
                      {data.capabilities.intro}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-16 space-y-20 border-t border-[#E3ECEA] pt-16 sm:mt-20 sm:space-y-28">
              {data.capabilities.items.map((item, idx) => {
                const reversed = idx % 2 === 1;
                const visual =
                  item.image ??
                  (idx === 0
                    ? showcaseImage
                    : CAPABILITY_VISUAL_FALLBACKS[
                        idx % CAPABILITY_VISUAL_FALLBACKS.length
                      ]);
                return (
                  <div
                    key={item.title}
                    className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
                  >
                    <div
                      className={cn("lg:col-span-6", reversed && "lg:order-2")}
                    >
                      <p className="font-mono-tech text-xs text-teal-700">
                        0{idx + 1}
                        {item.subtitle ? ` · ${item.subtitle}` : ""}
                      </p>
                      <h3 className="font-heading mt-3 text-[1.85rem] font-light leading-[1.12] tracking-[-0.03em] text-[#1D323A] sm:text-[2.35rem]">
                        {item.title}
                      </h3>
                      <p className="mt-4 text-[15.5px] leading-[1.68] text-ink-secondary">
                        {item.description}
                      </p>
                      {item.extraParagraphs?.map((ep) => (
                        <p
                          key={ep}
                          className="mt-3 text-[15px] leading-[1.68] text-ink-secondary"
                        >
                          {ep}
                        </p>
                      ))}

                      {item.bullets && (
                        <ul className="mt-7 grid gap-x-6 gap-y-3 border-t border-[#E3ECEA] pt-6 sm:grid-cols-2">
                          {item.bullets.map((b) => (
                            <li
                              key={b}
                              className="flex items-start gap-2.5 text-sm text-[#1D323A]"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {(item.ctaLabel || item.secondaryCtaLabel) && (
                        <div className="mt-7 flex flex-wrap items-center gap-4">
                          {item.ctaLabel && item.ctaHref && (
                            <Link
                              href={item.ctaHref}
                              className="group inline-flex items-center gap-2 text-sm font-medium text-teal-700 transition-colors hover:text-[#1D323A]"
                            >
                              <span>{item.ctaLabel}</span>
                              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-teal-700/25 transition-all group-hover:border-teal-700 group-hover:bg-teal-700 group-hover:text-white">
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </span>
                            </Link>
                          )}
                          {item.secondaryCtaLabel && item.secondaryCtaHref && (
                            <Link
                              href={item.secondaryCtaHref}
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-800 underline underline-offset-4 hover:text-[#1D323A]"
                            >
                              <span>{item.secondaryCtaLabel}</span>
                            </Link>
                          )}
                        </div>
                      )}
                    </div>

                    <div
                      className={cn("lg:col-span-6", reversed && "lg:order-1")}
                    >
                      <div className="group overflow-hidden rounded-3xl bg-background">
                        <div className="aspect-[16/10] w-full overflow-hidden">
                          <img
                            src={visual}
                            alt={item.title}
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            </>
          ) : (
            /* Sticky Left Brand Header + Quick Selector locked while browsing/clicking 01..N on Right */
            <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left 5 Cols: Locked Sticky Header + Compact Numbered Selector */}
              <div className="lg:sticky lg:top-24 lg:col-span-5">
                <XweatherLabel>{data.capabilities.eyebrow}</XweatherLabel>
                <h2 className="font-heading mt-4 text-[2rem] font-light leading-[1.1] tracking-[-0.035em] text-[#1D323A] sm:text-[2.55rem]">
                  {data.capabilities.heading}
                </h2>
                {data.capabilities.intro && (
                  <p className="mt-4 text-[15.5px] leading-[1.68] text-ink-secondary">
                    {data.capabilities.intro}
                  </p>
                )}

                <nav
                  aria-label={data.capabilities.heading}
                  className="mt-8 border-t border-[#D9E2E0] pt-3"
                >
                  {data.capabilities.items.map((item, idx) => {
                    const isSelected = idx === activeCapIdx;
                    return (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => handleSelectCapability(idx, true)}
                        className={cn(
                          "group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-200",
                          isSelected
                            ? "bg-ice/80 text-teal-900 ring-1 ring-teal-700/20"
                            : "text-ink-secondary hover:bg-secondary/70 hover:text-teal-900"
                        )}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={cn(
                              "h-2 w-2 shrink-0 rounded-full transition-colors",
                              isSelected
                                ? "bg-teal-700"
                                : "bg-[#CBD7D4] group-hover:bg-teal-700/60"
                            )}
                          />
                          <span className="truncate font-heading text-sm font-medium sm:text-[15px]">
                            {item.title}
                          </span>
                        </div>
                        <span
                          className={cn(
                            "font-mono-tech shrink-0 text-xs",
                            isSelected
                              ? "font-semibold text-teal-700"
                              : "text-muted-foreground"
                          )}
                        >
                          0{idx + 1}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Right 7 Cols: Active Visual Spotlight + All Capability Detail Cards */}
              <div className="space-y-8 lg:col-span-7">
                {activeCap && (
                  <div
                    key={activeCap.title}
                    className={cn(
                      "overflow-hidden rounded-3xl border border-[#D9E2E0]/80 bg-background",
                      capDir === "down" && "blur-enter-down",
                      capDir === "up" && "blur-enter-up"
                    )}
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-ice">
                      <img
                        src={activeCapVisual}
                        alt={activeCap.title}
                        className="h-full w-full object-cover object-[center_22%]"
                      />
                    </div>
                    <div className="p-6 sm:p-7">
                      <p className="font-mono-tech text-xs text-teal-700">
                        0{activeCapIdx + 1}
                        {activeCap.subtitle ? ` · ${activeCap.subtitle}` : ""}
                      </p>
                      <h3 className="font-heading mt-2 text-2xl font-light leading-snug tracking-[-0.025em] text-[#1D323A]">
                        {activeCap.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-[1.68] text-ink-secondary">
                        {activeCap.description}
                      </p>
                    </div>
                  </div>
                )}

                <div className="divide-y divide-[#D9E2E0] border-t border-b border-[#D9E2E0]">
                  {data.capabilities.items.map((item, idx) => {
                    const isSelected = idx === activeCapIdx;
                    return (
                      <div
                        key={item.title}
                        ref={(el) => {
                          capCardRefs.current[idx] = el;
                        }}
                        onClick={() => handleSelectCapability(idx, false)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handleSelectCapability(idx, false);
                          }
                        }}
                        className={cn(
                          "cursor-pointer px-4 py-6 transition-colors duration-200 sm:px-5",
                          isSelected
                            ? "bg-ice/45"
                            : "hover:bg-secondary/40"
                        )}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3">
                            <span
                              className={cn(
                                "mt-2 h-2 w-2 shrink-0 rounded-full transition-colors",
                                isSelected ? "bg-teal-700" : "bg-[#CBD7D4]"
                              )}
                            />
                            <div>
                              <p className="font-heading text-lg font-medium leading-snug tracking-[-0.02em] text-teal-900">
                                {item.title}
                              </p>
                              {item.subtitle && (
                                <p className="mt-1 text-xs font-medium text-teal-700">
                                  {item.subtitle}
                                </p>
                              )}
                            </div>
                          </div>
                          <span className="font-mono-tech shrink-0 text-xs text-muted-foreground">
                            0{idx + 1}
                          </span>
                        </div>

                        <p className="mt-2.5 pl-5 text-sm leading-[1.65] text-ink-secondary">
                          {item.description}
                        </p>

                        {item.extraParagraphs?.map((ep) => (
                          <p
                            key={ep}
                            className="mt-2 pl-5 text-sm leading-[1.6] text-ink-secondary"
                          >
                            {ep}
                          </p>
                        ))}

                        {item.bullets && item.bullets.length > 0 && (
                          <ul className="mt-3.5 grid gap-1.5 pl-5 sm:grid-cols-2">
                            {item.bullets.map((b) => (
                              <li
                                key={b}
                                className="flex items-start gap-2 text-xs text-teal-900"
                              >
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {(data.capabilities.closingLine || data.capabilities.ctaLabel) && (
            <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#E3ECEA] pt-8">
              {data.capabilities.closingLine && (
                <p className="font-heading text-base font-medium text-teal-800">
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

      {extraAfter("capabilities").map((sec) => (
        <ExtraSectionBand key={sec.heading} sec={sec} />
      ))}

      {/* BAND 4 — OPTIONAL PROCESS / STRATEGY STEPS */}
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
                  <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.68] text-ink-secondary">
                    {data.processSteps.intro}
                  </p>
                )}
                {data.processSteps.introParagraphs?.map((p) => (
                  <p
                    key={p}
                    className="mt-3 max-w-2xl text-[15.5px] leading-[1.68] text-ink-secondary"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {data.processSteps.questions &&
              data.processSteps.questions.length > 0 && (
                <ul className="mt-10 grid gap-3 sm:grid-cols-2">
                  {data.processSteps.questions.map((q) => (
                    <li
                      key={q}
                      className="rounded-2xl border border-[#D5E6E3] bg-white px-5 py-4 text-[15px] font-medium text-teal-900"
                    >
                      {q}
                    </li>
                  ))}
                </ul>
              )}

            <div className="gsap-svc-lift mt-14 grid gap-x-8 gap-y-12 border-t border-[#D9E2E0] pt-8 sm:grid-cols-2 lg:grid-cols-3">
              {data.processSteps.steps.map((st) => {
                const hasNumberPrefix = st.title
                  .trim()
                  .startsWith(`${st.number}.`);
                return (
                  <div key={st.number + st.title} className="flex flex-col">
                    <div className="inline-flex w-fit items-center overflow-hidden rounded-lg border border-[#CFE5E2] bg-white text-xs">
                      {!hasNumberPrefix && (
                        <span className="border-r border-[#CFE5E2] px-2.5 py-1.5 font-mono-tech text-teal-700">
                          {st.number}
                        </span>
                      )}
                      <span className="px-3 py-1.5 font-medium text-[#1D323A]">
                        {st.title}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-[1.68] text-ink-secondary">
                      {st.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {(data.processSteps.closingLine || data.processSteps.ctaLabel) && (
              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#D9E2E0] pt-6">
                {data.processSteps.closingLine && (
                  <p className="font-heading text-base font-medium text-teal-800">
                    {data.processSteps.closingLine}
                  </p>
                )}
                {data.processSteps.ctaLabel && data.processSteps.ctaHref && (
                  <TactileButton
                    href={data.processSteps.ctaHref}
                    variant="primary"
                    size="md"
                  >
                    {data.processSteps.ctaLabel}
                  </TactileButton>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {extraAfter("processSteps").map((sec) => (
        <ExtraSectionBand key={sec.heading} sec={sec} />
      ))}

      {/* BAND 5 — WHO WE WORK WITH (Strong Frosted Glass Cards over --grad-mint-sky) */}
      <section
        data-nav-theme="light"
        className="bg-grad-mint-sky relative overflow-hidden py-20 text-[#1D323A] sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[12%] h-96 w-96 rounded-full bg-white/55 blur-[75px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-[35%] h-96 w-[440px] rounded-full bg-[#07A3B1]/18 blur-[85px]"
        />
        <div className="xweather-container relative z-10">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:sticky lg:top-28 lg:col-span-4">
              <XweatherLabel>{data.whoWeWorkWith.eyebrow}</XweatherLabel>
              <h2 className="font-heading mt-4 text-3xl font-light leading-[1.12] tracking-[-0.03em] text-[#1D323A] sm:text-[2.35rem]">
                {data.whoWeWorkWith.heading}
              </h2>
              <p className="mt-4 text-sm leading-[1.68] text-ink-secondary">
                {data.whoWeWorkWith.intro}
              </p>
              {data.whoWeWorkWith.closingLine && (
                <p className="mt-4 text-sm font-medium text-teal-900">
                  {data.whoWeWorkWith.closingLine}
                </p>
              )}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <TactileButton
                  href={data.whoWeWorkWith.ctaHref ?? "/contact"}
                  variant="primary"
                  size="md"
                >
                  {data.whoWeWorkWith.ctaLabel ?? "Speak to Our Team"}
                </TactileButton>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
              {data.whoWeWorkWith.segments.map((seg) => (
                <div
                  key={seg.title}
                  className="flex h-full flex-col rounded-3xl border-[1.5px] border-white/85 bg-gradient-to-br from-white/62 via-white/36 to-ice/28 p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.92),inset_0_-1px_0_rgba(255,255,255,0.35),0_4px_18px_-12px_rgba(7,72,82,0.09)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.96),0_10px_24px_-14px_rgba(7,72,82,0.14)] sm:p-7"
                >
                  <h3 className="font-heading text-xl font-normal tracking-[-0.02em] text-[#1D323A]">
                    {seg.title}
                  </h3>
                  {seg.subtitle && (
                    <p className="mt-1.5 text-xs font-medium text-teal-700">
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

      {extraAfter("whoWeWorkWith").map((sec) => (
        <ExtraSectionBand key={sec.heading} sec={sec} />
      ))}

      {/* BAND 6 — PERFORMANCE & PORTFOLIO */}
      <section data-nav-theme="light" className="bg-white py-20 sm:py-28">
        <div className="xweather-container">
          <div className="gsap-svc-lift grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <XweatherLabel>{data.performance.eyebrow}</XweatherLabel>
              <h2 className="font-heading mt-4 text-3xl font-light leading-[1.12] tracking-[-0.03em] text-[#1D323A] sm:text-[2.45rem]">
                {data.performance.heading}
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.68] text-ink-secondary">
                {data.performance.intro}
              </p>
              {data.performance.closingLine && (
                <p className="mt-6 font-heading text-sm font-medium text-teal-800">
                  {data.performance.closingLine}
                </p>
              )}
              {data.performance.ctaLabel && data.performance.ctaHref && (
                <div className="mt-6">
                  <TactileButton
                    href={data.performance.ctaHref}
                    variant="secondary"
                    size="md"
                  >
                    {data.performance.ctaLabel}
                  </TactileButton>
                </div>
              )}
              {data.performance.highlightsBar && (
                <p className="mt-5 text-xs font-medium text-muted-foreground">
                  {data.performance.highlightsBar.join(" · ")}
                </p>
              )}
            </div>

            <div className="divide-y divide-[#D9E2E0] border-t border-b border-[#D9E2E0] lg:col-span-7">
              {data.performance.metrics.map((m) => (
                <div key={m.title} className="py-6">
                  <h3 className="font-heading text-xl font-normal tracking-[-0.02em] text-[#1D323A]">
                    {m.title}
                  </h3>
                  {m.description && (
                    <p className="mt-2 text-sm leading-[1.65] text-ink-secondary">
                      {m.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {extraAfter("performance").map((sec) => (
        <ExtraSectionBand key={sec.heading} sec={sec} />
      ))}

      {/* BAND 6.5 — SELECTED PORTFOLIO STRIP (07 §6: real Drive clips / website screenshots) */}
      <section
        data-nav-theme="light"
        className="bg-grad-ice border-t border-[#D9E2E0] py-16 sm:py-24"
      >
        <div className="xweather-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <XweatherLabel>Our Portfolio</XweatherLabel>
              <h2 className="font-heading mt-3 text-2xl font-light tracking-[-0.03em] text-[#1D323A] sm:text-3xl">
                {data.slug === "medical-clinic-healthcare-website-design"
                  ? "Healthcare Websites We Have Built"
                  : "Real Campaigns Across Healthcare Brands"}
              </h2>
            </div>
            <Link
              href={
                data.slug === "medical-clinic-healthcare-website-design"
                  ? "/portfolio/web-design-development"
                  : "/portfolio/social-media-marketing"
              }
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 hover:text-[#1D323A]"
            >
              <span>View Our Portfolio ↗</span>
            </Link>
          </div>

          {data.slug === "medical-clinic-healthcare-website-design" ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PORTFOLIO_WEBSITES.slice(0, 4).map((site) => (
                <Link
                  key={site.id}
                  href={site.href ?? "/portfolio/web-design-development"}
                  className="glass-card glass-card--interactive group flex h-full flex-col overflow-hidden p-4"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-ice">
                    <img
                      src={site.image}
                      alt={`${site.brand} — ${site.category}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-3 font-mono-tech text-[11px] text-teal-700">
                    {site.category}
                  </p>
                  <p className="font-heading mt-0.5 text-base font-medium text-[#1D323A]">
                    {site.brand}
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {(data.slug === "healthcare-pharmaceutical-brand-marketing"
                ? ["crystal-tomato", "linerase", "visiopro", "eu-yan-sang"]
                : ["ezra-clinic", "cove-ortho", "elevate-dental", "arte"]
              )
                .map((slug) =>
                  PORTFOLIO_VIDEOS.find((v) => v.brandSlug === slug)
                )
                .filter((v): v is NonNullable<typeof v> => Boolean(v))
                .map((clip) => (
                  <div
                    key={clip.id}
                    className="glass-card flex h-full flex-col overflow-hidden p-3.5"
                  >
                    <div className="aspect-[9/14] overflow-hidden rounded-2xl bg-teal-950">
                      <video
                        src={clip.src}
                        poster={clip.poster}
                        muted
                        playsInline
                        loop
                        controls
                        preload="none"
                        aria-label={`${clip.brand} — ${clip.contentType}`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-2 px-1">
                      <p className="font-heading text-base font-medium text-[#1D323A]">
                        {clip.brand}
                      </p>
                      <span className="glass-chip px-2.5 py-0.5 text-[11px] font-medium text-teal-800">
                        {clip.contentType}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </section>

      {/* BAND 7 — FAQ */}
      <section
        data-nav-theme="light"
        className="border-t border-[#E3ECEA] bg-background py-20 sm:py-28"
      >
        <div className="xweather-container">
          <div className="grid items-start gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
            <div className="lg:sticky lg:top-28">
              <XweatherLabel>Frequently Asked Questions</XweatherLabel>
              <h2 className="font-heading mt-4 text-[2rem] font-light leading-[1.08] tracking-[-0.035em] text-[#1D323A] sm:text-[2.65rem]">
                {data.faqHeading}
              </h2>
              <div className="mt-6">
                <TactileButton href="/contact" variant="primary" size="md">
                  Let&apos;s Strategise Your Growth ↗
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
                      "overflow-hidden rounded-3xl border transition-colors duration-200",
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
                            ? "rotate-0 text-teal-700"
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

      {extraAfter("faqs").map((sec) => (
        <ExtraSectionBand key={sec.heading} sec={sec} />
      ))}

      {/* BAND 8 — CONNECTED SERVICES + FINAL CTA */}
      <section data-nav-theme="light" className="bg-white py-20 sm:py-24">
        <div className="xweather-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <XweatherLabel>Related Services</XweatherLabel>
              <h2 className="font-heading mt-3 text-2xl font-light tracking-[-0.03em] text-[#1D323A] sm:text-3xl">
                Everything Your Healthcare Brand Needs to Grow.
              </h2>
            </div>
            <Link
              href="/services"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 hover:text-[#1D323A]"
            >
              <span>All services</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10 grid gap-x-10 gap-y-2 border-t border-[#D9E2E0] md:grid-cols-3">
            {data.relatedLinks.map((rl) => (
              <Link
                key={rl.href}
                href={rl.href}
                className="group flex flex-col justify-between border-b border-[#D9E2E0] py-7 transition-colors hover:border-teal-700"
              >
                <div>
                  <h3 className="font-heading text-xl font-normal tracking-[-0.02em] text-[#1D323A] transition-colors group-hover:text-teal-700">
                    {rl.label}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.65] text-ink-secondary">
                    {rl.description}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#1D323A] group-hover:text-teal-700">
                  <span>Explore</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4E4E1] transition-all group-hover:border-teal-700 group-hover:bg-teal-700 group-hover:text-white">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </span>
              </Link>
            ))}
          </div>

          {/* Final CTA Strip */}
          <div className="mt-20 grid items-center gap-8 border-t border-[#D9E2E0] pt-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              {data.finalCta.eyebrow && (
                <XweatherLabel>{data.finalCta.eyebrow}</XweatherLabel>
              )}
              {data.finalCta.brandLine && (
                <p className="mt-3 font-heading text-sm font-semibold text-teal-900">
                  {data.finalCta.brandLine}
                </p>
              )}
              <p className="mt-2 text-sm font-medium text-teal-700">
                {data.finalCta.tagline}
              </p>
            </div>

            <div className="grid items-center gap-7 border-b border-[#D9E2E0] pb-12 sm:grid-cols-[240px_1fr] lg:col-span-8">
              <div className="overflow-hidden rounded-2xl bg-ice">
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
                <p className="mt-2.5 text-sm leading-[1.65] text-ink-secondary">
                  {data.finalCta.body}
                </p>
                {data.finalCta.extraParagraphs?.map((p) => (
                  <p
                    key={p}
                    className="mt-2 text-sm leading-[1.65] text-ink-secondary"
                  >
                    {p}
                  </p>
                ))}
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <TactileButton href="/contact" variant="primary" size="md">
                    {data.finalCta.primaryLabel}
                  </TactileButton>
                  <a
                    href={SITE_META.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 hover:text-[#1D323A]"
                  >
                    <span>{data.finalCta.secondaryLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
