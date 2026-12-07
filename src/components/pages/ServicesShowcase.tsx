"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  CalendarCheck,
  Check,
  Compass,
  Rocket,
  TrendingUp,
} from "lucide-react";
import {
  FAQ_ITEMS,
  ONBOARDING_STEPS,
  SERVICE_GROUPS,
  VERIFIED_CLIENTS,
} from "@/data/site-data";
import { MEDIA_ASSETS } from "@/data/assets";
import { TactileButton } from "@/components/ui/TactileButton";
import { LiquidTabGroup } from "@/components/ui/LiquidTabGroup";
import { PatientDiscoveryMap } from "@/components/shared/PatientDiscoveryMap";
import { cn } from "@/lib/utils";

const HERO_CHECKS = [
  "10 Years Healthcare Experience",
  "100+ Healthcare Brands Worked With",
  "90% Client Retention Rate",
];

const SHORT_TAB_LABELS = [
  "Clinic Social Media",
  "Patient Acquisition",
  "Healthcare & Pharma",
  "Creative Production",
  "Medical Websites",
  "SEO, GEO & AEO",
];

// Preserve deep-link anchor aliases (including /services#video-content)
const LEGACY_ANCHOR_ALIASES: Record<string, string> = {
  "clinic-social-media": "social-media",
  "patient-acquisition": "paid-campaigns",
  "healthcare-brand-marketing": "doctor-partnerships",
  "creative-production": "video-content",
  "seo-geo-aeo": "medical-seo",
};

const DEDICATED_SERVICE_DIRECTORY = [
  {
    title: "Clinic Social Media Marketing",
    description:
      "Instagram, Facebook, TikTok & doctor-led educational videos built around patient acquisition and clinic growth.",
    href: "/services/clinic-social-media-marketing",
  },
  {
    title: "Google Ads for Clinics",
    description:
      "High-intent Medical SEM capturing Singapore patients actively searching for treatments and specialists.",
    href: "/services/google-ads-for-clinics",
  },
  {
    title: "Meta Ads for Clinics",
    description:
      "Revenue-led Facebook & Instagram advertising powered by original in-house medical creatives.",
    href: "/services/meta-ads-for-clinics",
  },
  {
    title: "Medical SEO, GEO & AEO",
    description:
      "Organic search visibility across Google, ChatGPT, Gemini, Perplexity & Microsoft Copilot.",
    href: "/services/medical-seo-geo-aeo",
  },
  {
    title: "Google Business Profile",
    description:
      "Google Maps Local Pack optimisation, photography and multi-branch directory consistency.",
    href: "/services/google-business-profile-for-clinics",
  },
  {
    title: "ChatGPT & AI Advertising",
    description:
      "Singapore healthcare AI policy readiness, organic AI citations & eligible Google AI Overviews campaigns.",
    href: "/services/chatgpt-ai-advertising-for-clinics",
  },
  {
    title: "Healthcare & Pharmaceutical Brands",
    description:
      "Integrated B2B doctor collaborations, medical workshops and compliant B2C consumer campaigns.",
    href: "/services/healthcare-pharmaceutical-brand-marketing",
  },
  {
    title: "Medical Website Design & Development",
    description:
      "Custom mobile-first clinic and pharmaceutical websites engineered for search visibility and enquiries.",
    href: "/services/medical-clinic-healthcare-website-design",
  },
];

const FINCE_PLANS = [
  {
    name: "Foundation",
    description:
      "For newly established clinics building credible patient visibility and HCSA compliance.",
    quarterlyDisplay: "Sprint",
    annualDisplay: "Retainer",
    unit: "/clinic",
    ctaLabel: "Get started",
    featured: false,
    inherits: "",
    features: [
      "Monthly on-site doctor video shoot",
      "HCSA-reviewed reels & carousels",
      "Google Profile & review hygiene",
      "Dedicated Singapore account lead",
    ],
  },
  {
    name: "Growth Partner",
    description:
      "For growing clinics seeking predictable patient enquiries across search and social.",
    quarterlyDisplay: "Full-funnel",
    annualDisplay: "Growth",
    unit: "/clinic",
    ctaLabel: "Get started",
    featured: true,
    inherits: "Everything in Foundation",
    features: [
      "Condition-level Medical SEO, GEO & AEO",
      "Google & Meta Ads + WhatsApp routing",
      "Optimised treatment landing pages",
      "Multilingual EN, ZH, MS & ID team",
      "Monthly commercial KPI attribution",
    ],
  },
  {
    name: "Medical Group",
    description:
      "For multi-branch medical groups and regional launches with unified governance.",
    quarterlyDisplay: "Custom",
    annualDisplay: "Custom",
    unit: "/group",
    ctaLabel: "Contact our team",
    featured: false,
    inherits: "Everything in Growth Partner",
    features: [
      "Multi-branch brand & HCSA governance",
      "Doctor collaborations & KOL network",
      "Pharmaceutical workshop facilitation",
      "Day-one pre-launch clinic systems",
      "Principal strategist & creative pod",
    ],
  },
];

const ONBOARDING_ICONS = [CalendarCheck, Compass, Rocket, TrendingUp];

export function ServicesShowcase() {
  const [activeGroupIdx, setActiveGroupIdx] = useState(0);
  const [groupDir, setGroupDir] = useState<"right" | "left" | "none">("none");
  const [cadence, setCadence] = useState<"quarterly" | "annual">("annual");
  const [cadenceDir, setCadenceDir] = useState<"right" | "left" | "none">(
    "none"
  );
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const cadenceTabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [cadencePill, setCadencePill] = useState<{
    left: number;
    width: number;
  }>({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const updateCadencePill = () => {
      const el = cadenceTabRefs.current[cadence];
      if (el) {
        setCadencePill({ left: el.offsetLeft, width: el.offsetWidth });
      }
    };
    updateCadencePill();
    window.addEventListener("resize", updateCadencePill);
    return () => window.removeEventListener("resize", updateCadencePill);
  }, [cadence]);

  const activeGroup = SERVICE_GROUPS[activeGroupIdx] ?? SERVICE_GROUPS[0];
  const repeatedClients = [...VERIFIED_CLIENTS, ...VERIFIED_CLIENTS];

  const switchGroup = (nextIdx: number) => {
    if (nextIdx === activeGroupIdx) return;
    setGroupDir(nextIdx > activeGroupIdx ? "right" : "left");
    setActiveGroupIdx(nextIdx);
  };

  const switchCadence = (next: "quarterly" | "annual") => {
    if (next === cadence) return;
    setCadenceDir(next === "annual" ? "right" : "left");
    setCadence(next);
  };

  return (
    <div className="bg-background text-[#1D323A]">
      {/* ================================================================
       * BAND 1: BRIGHT FITURE BRAND HERO (Exact Xweather Protect geometry)
       * ================================================================ */}
      <section
        data-nav-theme="light"
        className="relative z-10 flex min-h-[78svh] w-full flex-col justify-end overflow-clip bg-gradient-to-br from-[#F9FDFC] via-[#EAF6F4] to-[#CBE8F3] pt-28 pb-14 text-[#1D323A] sm:min-h-[82svh] sm:pb-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <img
            src={MEDIA_ASSETS.solutionsStage1Bg.src}
            alt=""
            className="h-full w-full object-cover object-center opacity-22 mix-blend-multiply"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(249,253,252,0.45) 0%, rgba(233,242,240,0.75) 60%, #E9F2F0 100%)",
            }}
          />
        </div>

        <div className="xweather-container">
          <div className="flex flex-col justify-between gap-8 pt-4 lg:flex-row lg:items-end lg:pt-8">
            <div className="max-w-[760px] space-y-5">
              <p className="font-mono-tech inline-flex items-center gap-2 text-xs text-[#07A3B1]">
                <span className="h-1.5 w-1.5 bg-[#07A3B1]" aria-hidden="true" />
                <span>Fiture Health Services</span>
              </p>

              <h1 className="font-heading text-[2.25rem] font-light leading-[1.08] tracking-[-0.04em] text-balance text-[#1D323A] sm:text-[3.1rem] lg:text-[3.8rem]">
                Everything Your Healthcare Brand Needs to Grow.
              </h1>

              <ul className="flex flex-col gap-x-6 gap-y-2 pt-1 text-sm font-medium text-[#1D323A] sm:flex-row sm:flex-wrap">
                {HERO_CHECKS.map((item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-[#07A3B1]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-5 lg:max-w-[410px]">
              <p className="text-[15px] leading-relaxed text-ink-secondary">
                From patient acquisition and brand positioning to creative
                production and AI-powered digital visibility — integrated under
                one healthcare marketing strategy.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <TactileButton href="/contact" variant="primary" size="md">
                  Let&apos;s Strategise Your Growth
                </TactileButton>
                <Link
                  href="/case-studies"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#07A3B1] transition-colors hover:text-[#1D323A]"
                >
                  <span>Explore our work</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 2: XWEATHER PROTECT TABBED SHOWCASE + ALTERNATING BORDERLESS SPLITS
       * Exact architecture of new-web-fiture.vercel.app/services#video-content
       * ================================================================ */}
      <section data-nav-theme="light" className="bg-background py-20 sm:py-28">
        <div className="xweather-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-mono-tech inline-flex items-center gap-2 text-xs text-[#07A3B1]">
              <span className="h-1.5 w-1.5 bg-[#07A3B1]" aria-hidden="true" />
              <span>Six integrated healthcare services</span>
            </p>
            <h2 className="font-heading mt-3 text-[2rem] font-light leading-[1.12] tracking-[-0.035em] text-[#1D323A] sm:text-[2.75rem]">
              Every channel connected to real consultation demand.
            </h2>

            <LiquidTabGroup
              variant="light"
              ariaLabel="Service priorities"
              className="mt-8 justify-center"
              value={String(activeGroupIdx)}
              onChange={(val) => switchGroup(Number(val))}
              options={SERVICE_GROUPS.map((group, idx) => ({
                value: String(idx),
                label: SHORT_TAB_LABELS[idx] ?? group.buyerNeed,
              }))}
            />
          </div>

          <div className="mt-10 overflow-hidden rounded-[1.75rem] bg-white p-6 sm:p-10 lg:p-12">
            <div
              key={activeGroup.id}
              className={cn(
                "grid items-center gap-10 lg:grid-cols-12 lg:gap-14",
                groupDir === "right" && "workspace-enter-right",
                groupDir === "left" && "workspace-enter-left"
              )}
            >
              <div className="lg:col-span-6">
                <p className="font-mono-tech text-xs text-[#07A3B1]">
                  {activeGroup.buyerNeed}
                </p>
                <h3 className="font-heading mt-3 text-[1.75rem] font-light leading-[1.15] tracking-[-0.03em] text-[#1D323A] sm:text-[2.25rem]">
                  {activeGroup.headline}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-ink-secondary">
                  {activeGroup.summary}
                </p>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {activeGroup.services.map((svc) => (
                    <li
                      key={svc}
                      className="flex items-start gap-2.5 text-sm text-[#1D323A]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#07A3B1]" />
                      <span>{svc}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <TactileButton
                    href={activeGroup.href}
                    variant="primary"
                    size="md"
                  >
                    {activeGroup.ctaLabel}
                  </TactileButton>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative overflow-hidden rounded-2xl border border-[#CFE5E2] bg-[#E9F2F0]">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={activeGroup.exampleImage}
                      alt={activeGroup.exampleClient}
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="bg-[#E9F2F0] px-6 py-5 text-[#1D323A]">
                    <p className="font-mono-tech text-xs font-medium text-[#07A3B1]">
                      Client example · {activeGroup.exampleClient}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                      {activeGroup.exampleOutput}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Anchor-linked Clean Borderless 2-Column Splits (Exact /services#video-content rhythm) */}
          <div className="mt-20 space-y-20 sm:mt-24 sm:space-y-28">
            {SERVICE_GROUPS.map((group, idx) => {
              const reversed = idx % 2 === 1;
              const legacyAnchor = LEGACY_ANCHOR_ALIASES[group.id];
              return (
                <div
                  key={group.id}
                  id={group.id}
                  className="relative grid scroll-mt-28 items-center gap-10 lg:grid-cols-12 lg:gap-16"
                >
                  {legacyAnchor && (
                    <span
                      id={legacyAnchor}
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-28 left-0"
                    />
                  )}
                  <div
                    className={cn("lg:col-span-6", reversed && "lg:order-2")}
                  >
                    <p className="font-mono-tech text-xs text-[#07A3B1]">
                      {group.buyerNeed}
                    </p>
                    <h3 className="font-heading mt-3 text-[1.85rem] font-light leading-[1.12] tracking-[-0.03em] text-[#1D323A] sm:text-[2.4rem]">
                      {group.headline}
                    </h3>
                    <p className="mt-4 text-[15.5px] leading-relaxed text-ink-secondary">
                      {group.summary}
                    </p>

                    <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                      {group.services.map((svc) => (
                        <li
                          key={svc}
                          className="flex items-start gap-2.5 text-sm text-[#1D323A]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#07A3B1]" />
                          <span>{svc}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7">
                      <Link
                        href={group.href}
                        className="group inline-flex items-center gap-2.5 text-sm font-medium text-[#1D323A] transition-colors hover:text-[#07A3B1]"
                      >
                        <span>{group.ctaLabel}</span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4E4E1] transition-all group-hover:border-[#07A3B1] group-hover:bg-[#07A3B1] group-hover:text-white">
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </Link>
                    </div>
                  </div>

                  <div
                    className={cn("lg:col-span-6", reversed && "lg:order-1")}
                  >
                    <Link
                      href={group.href}
                      className="group block overflow-hidden rounded-2xl bg-white"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={group.exampleImage}
                          alt={group.exampleClient}
                          className="h-full w-full object-cover transition-transform duration-600 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="px-6 py-5">
                        <p className="text-sm font-medium text-[#1D323A]">
                          {group.exampleClient}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[#5C7278]">
                          {group.exampleOutput}
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Wide Patient Discovery Ecosystem Map */}
          <div className="mt-24">
            <PatientDiscoveryMap variant="wide" />
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 2B: XWEATHER "OFFERING" UNBOXED 2-COLUMN SERVICE DIRECTORY
       * Direct deep links into ALL 8 dedicated /services/[slug] pages
       * ================================================================ */}
      <section data-nav-theme="light" className="bg-white py-20 sm:py-28">
        <div className="xweather-container">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:sticky lg:top-28 lg:col-span-4">
              <p className="font-mono-tech inline-flex items-center gap-2 text-xs text-[#07A3B1]">
                <span className="h-1.5 w-1.5 bg-[#07A3B1]" aria-hidden="true" />
                <span>Service directory</span>
              </p>
              <h2 className="font-heading mt-4 text-3xl font-light leading-[1.12] tracking-[-0.03em] text-[#1D323A] sm:text-[2.4rem]">
                Explore each specialised discipline in depth.
              </h2>
              <p className="mt-4 text-sm leading-[1.68] text-[#5C7278]">
                Inspect channel strategy, Singapore healthcare policy readiness,
                attribution models, and FAQs for every Fiture Health practice
                area.
              </p>
              <div className="mt-7">
                <TactileButton href="/contact" variant="primary" size="md">
                  Book a strategy session
                </TactileButton>
              </div>
            </div>

            <div className="grid gap-x-10 gap-y-1 border-t border-[#D9E2E0] sm:grid-cols-2 lg:col-span-8">
              {DEDICATED_SERVICE_DIRECTORY.map((svc) => (
                <Link
                  key={svc.href}
                  href={svc.href}
                  className="group flex flex-col justify-between border-b border-[#D9E2E0] py-7 transition-colors hover:border-[#07A3B1]"
                >
                  <div>
                    <h3 className="font-heading text-xl font-normal tracking-[-0.02em] text-[#1D323A] transition-colors group-hover:text-[#07A3B1]">
                      {svc.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.65] text-[#5C7278]">
                      {svc.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#1D323A] group-hover:text-[#07A3B1]">
                    <span>Learn more</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4E4E1] transition-all group-hover:border-[#07A3B1] group-hover:bg-[#07A3B1] group-hover:text-white">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 3: BRIGHT FITURE BRAND RETAINERS, ROADMAP & FAQ
       * ================================================================ */}
      <section
        id="engagement"
        data-nav-theme="light"
        className="relative overflow-hidden bg-gradient-to-b from-[#E9F2F0] via-[#F2F9F8] to-[#E5F3F7] py-24 text-[#1D323A] sm:py-32"
      >
        <div className="xweather-container relative z-10">
          {/* Centered Hero Header */}
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono-tech inline-flex items-center gap-2 text-xs text-[#07A3B1]">
              <span className="h-1.5 w-1.5 bg-[#07A3B1]" aria-hidden="true" />
              <span>Partnerships</span>
            </p>
            <h2 className="font-heading mt-3 text-[2.2rem] font-light leading-[1.1] tracking-[-0.035em] text-[#1D323A] sm:text-[3.25rem]">
              Simple retainers for
              <span className="block font-medium text-[#07A3B1]">
                growing clinics
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#5C7278] sm:text-[15px]">
              Choose the scope that fits your clinic&apos;s stage of growth —
              all backed by our in-house Singapore healthcare team.
            </p>

            {/* Illuminated Pill Cadence Toggle */}
            <div className="relative mt-8 inline-flex items-center rounded-full border border-[#CFE5E2] bg-white p-1">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-[#07A3B1] transition-[transform,width] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `translate3d(${cadencePill.left}px, 0, 0)`,
                  width:
                    cadencePill.width > 0 ? `${cadencePill.width}px` : undefined,
                  opacity: cadencePill.width > 0 ? 1 : 0,
                }}
              />
              <button
                ref={(node) => {
                  cadenceTabRefs.current.quarterly = node;
                }}
                type="button"
                onClick={() => switchCadence("quarterly")}
                className={cn(
                  "relative z-10 cursor-pointer rounded-full px-5 py-2 text-xs font-medium transition-colors duration-300 focus:outline-none",
                  cadence === "quarterly"
                    ? "text-white"
                    : "text-[#5C7278] hover:text-[#1D323A]"
                )}
              >
                Quarterly
              </button>
              <button
                ref={(node) => {
                  cadenceTabRefs.current.annual = node;
                }}
                type="button"
                onClick={() => switchCadence("annual")}
                className={cn(
                  "relative z-10 inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-xs font-medium transition-colors duration-300 focus:outline-none",
                  cadence === "annual"
                    ? "text-white"
                    : "text-[#5C7278] hover:text-[#1D323A]"
                )}
              >
                <span>Annual</span>
                <span className="rounded-full bg-[#E9F2F0] px-2.5 py-0.5 text-xs text-[#07A3B1]">
                  Priority shoots
                </span>
              </button>
            </div>
          </div>

          {/* 3 Equal-Height Symmetrical Pricing Columns */}
          <div
            key={cadence}
            className={cn(
              "mx-auto mt-12 grid max-w-[1040px] gap-5 lg:grid-cols-3",
              cadenceDir === "right" && "pricing-enter-right",
              cadenceDir === "left" && "pricing-enter-left"
            )}
          >
            {FINCE_PLANS.map((plan, idx) => {
              const cardBody = (
                <div
                  className={cn(
                    "relative flex h-full flex-col justify-between overflow-hidden rounded-[15px] p-7 sm:p-8",
                    plan.featured
                      ? "bg-gradient-to-b from-white via-[#F6FCFB] to-[#E6F5F3]"
                      : "bg-white"
                  )}
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-heading text-lg font-semibold text-[#1D323A]">
                        {plan.name}
                      </h3>
                      {plan.featured && (
                        <span className="rounded-full bg-teal-700 px-2.5 py-0.5 text-[11px] font-medium text-white">
                          Popular
                        </span>
                      )}
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-[#5C7278] sm:text-[13px]">
                      {plan.description}
                    </p>

                    <div className="mt-6 flex items-baseline gap-1.5">
                      <span
                        className={cn(
                          "font-heading text-4xl font-light tracking-[-0.03em] text-[#1D323A]",
                          idx === 2 && "italic"
                        )}
                      >
                        {cadence === "annual"
                          ? plan.annualDisplay
                          : plan.quarterlyDisplay}
                      </span>
                      <span className="text-xs text-[#5C7278]">{plan.unit}</span>
                    </div>

                    <ul className="mt-7 space-y-3 text-[13px] text-ink-secondary">
                      {plan.inherits && (
                        <li className="flex items-start gap-2.5 font-semibold text-[#07A3B1]">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#07A3B1]" />
                          <span>{plan.inherits}</span>
                        </li>
                      )}
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#07A3B1]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 mt-9">
                    <TactileButton
                      href="/contact"
                      variant={plan.featured ? "primary" : "secondary"}
                      size="md"
                      className="w-full"
                    >
                      {plan.ctaLabel}
                    </TactileButton>
                  </div>
                </div>
              );

              if (plan.featured) {
                return (
                  <div
                    key={plan.name}
                    className="rounded-2xl bg-gradient-to-b from-[#07A3B1] via-[#8FD6C6] to-[#BCE0EE] p-[1.5px] shadow-[0_24px_48px_-28px_rgba(7,163,177,0.35)]"
                  >
                    {cardBody}
                  </div>
                );
              }

              return (
                <div
                  key={plan.name}
                  className="rounded-2xl border border-[#CFE5E2]"
                >
                  {cardBody}
                </div>
              );
            })}
          </div>

          <div className="mx-auto mt-16 max-w-5xl">
            <p className="text-center text-xs text-[#5C7278]">
              Trusted by 100+ doctors, medical clinics, and healthcare brands
              across Singapore &amp; Malaysia
            </p>
            <div className="marquee-mask mt-7 overflow-hidden">
              <div className="marquee-track items-center gap-12 sm:gap-16">
                {repeatedClients.map((client, i) => (
                  <div
                    key={`${client.name}-${i}`}
                    className="flex shrink-0 items-center justify-center px-2 opacity-65 transition-opacity duration-300 hover:opacity-100"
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

          <div className="mx-auto mt-24 max-w-6xl">
            <div className="max-w-xl">
              <p className="font-mono-tech inline-flex items-center gap-2 text-xs text-[#07A3B1]">
                <span className="h-1.5 w-1.5 bg-[#07A3B1]" aria-hidden="true" />
                <span>Our approach</span>
              </p>
              <h3 className="font-heading mt-3 text-2xl font-light tracking-[-0.03em] text-[#1D323A] sm:text-3xl">
                How we work with your healthcare brand
              </h3>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#CFE5E2]">
              {ONBOARDING_STEPS.map((step, idx) => {
                const Icon =
                  ONBOARDING_ICONS[idx % ONBOARDING_ICONS.length] ?? Rocket;
                return (
                  <div
                    key={step.number}
                    className={cn(
                      "flex flex-col py-2",
                      idx === 0
                        ? "lg:pr-8"
                        : idx === ONBOARDING_STEPS.length - 1
                          ? "lg:pl-8"
                          : "lg:px-8"
                    )}
                  >
                    <Icon
                      className="h-6 w-6 text-[#07A3B1]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <h4 className="font-heading mt-6 text-lg font-medium tracking-[-0.02em] text-[#1D323A]">
                      {step.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5C7278]">
                      {step.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mx-auto mt-28 max-w-6xl">
            <div className="grid items-start gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
              <div className="lg:sticky lg:top-28">
                <p className="font-mono-tech inline-flex items-center gap-2 text-xs text-[#07A3B1]">
                  <span
                    className="h-1.5 w-1.5 bg-[#07A3B1]"
                    aria-hidden="true"
                  />
                  <span>Frequently asked questions</span>
                </p>
                <h3 className="font-heading mt-3 text-[2rem] font-light leading-[1.08] tracking-[-0.035em] text-[#1D323A] sm:text-[2.75rem]">
                  Questions clinic owners ask us first.
                </h3>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5C7278] sm:text-base">
                  Anything else you want to know about HCSA rules, clinic
                  filming, or SEO, GEO &amp; AEO — ask us directly on a session.
                </p>
                <Link
                  href="/contact"
                  className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#07A3B1] transition-colors hover:text-[#1D323A]"
                >
                  <span>Talk to a healthcare strategist</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>

              <div className="flex flex-col gap-3">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={item.question}
                      className="overflow-hidden rounded-[1.25rem] border border-[#CFE5E2] bg-white transition-colors duration-300"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full cursor-pointer items-start gap-5 px-6 py-6 text-left sm:px-7 sm:py-7"
                      >
                        <span className="mt-1 shrink-0">
                          <ArrowUp
                            strokeWidth={1.6}
                            className={cn(
                              "h-6 w-6 transition-transform duration-300 ease-out",
                              isOpen
                                ? "rotate-0 text-[#07A3B1]"
                                : "rotate-180 text-[#1D323A]"
                            )}
                          />
                        </span>
                        <span className="font-heading text-lg font-medium leading-[1.35] tracking-[-0.02em] text-[#1D323A] sm:text-[1.25rem]">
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
                          <p className="pr-6 pb-6 pl-[4.25rem] text-sm leading-[1.6] text-ink-secondary sm:pr-10 sm:pb-7 sm:pl-[4.5rem] sm:text-[15px]">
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
        </div>
      </section>
    </div>
  );
}
