"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Film,
  Search,
  ShieldCheck,
} from "lucide-react";
import { ONBOARDING_STEPS } from "@/data/site-data";
import { MEDIA_ASSETS } from "@/data/assets";
import { cn } from "@/lib/utils";

const CORE_CAPABILITIES = [
  {
    id: "video",
    icon: Film,
    title: "Doctor-led creative & video production",
    body: "In-clinic scripting, filming, 3D animations and multilingual reels produced by our Singapore creative team around real patient questions.",
    badgeTitle: "In-House Medical Production",
    badgeSub: "Approx. 40 productions every month",
    status: "In-House Team",
    summary:
      "We plan, script, film and edit directly with your doctors — building credible patient education aligned with Singapore HCSA guidelines.",
    metricLine: "~2,880 videos & ~7,200 social pieces produced annually",
    ctaLabel: "Explore Clinic Social Media",
    ctaHref: "/services/clinic-social-media-marketing",
  },
  {
    id: "seo",
    icon: Search,
    title: "Medical SEO, GEO & AEO search visibility",
    body: "Condition-level medical landing pages, Google Business Profile management, and AI search discoverability across Google, ChatGPT, Gemini & Perplexity.",
    badgeTitle: "Search & AI Discoverability",
    badgeSub: "Google · ChatGPT · Gemini · Perplexity",
    status: "E-E-A-T Driven",
    summary:
      "Structured medical content and technical SEO foundations built around how Singapore patients search and ask AI platforms.",
    metricLine: "Doctor-reviewed topical authority & local map visibility",
    ctaLabel: "Explore Medical SEO, GEO & AEO",
    ctaHref: "/services/medical-seo-geo-aeo",
  },
  {
    id: "paid",
    icon: ShieldCheck,
    title: "Revenue-led paid campaigns & attribution",
    body: "Dedicated Google Ads and Meta Ads creatives connected to clear enquiry pathways, appointment conversions and commercial KPIs.",
    badgeTitle: "Performance & Patient Acquisition",
    badgeSub: "Google Ads · Meta Ads · WhatsApp",
    status: "Commercial KPIs",
    summary:
      "Original in-house advertising creatives engineered around priority treatments — measured beyond vanity clicks.",
    metricLine: "Evaluated on enquiries, acquisition cost & attributable revenue",
    ctaLabel: "Explore Meta & Google Ads",
    ctaHref: "/services/meta-ads-for-clinics",
  },
];

export function HowItWorksSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [lineProgress, setLineProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  const [selectedCapId, setSelectedCapId] = useState(CORE_CAPABILITIES[0].id);
  const [capDir, setCapDir] = useState<"down" | "up" | "none">("none");

  const selectCapability = (nextId: string) => {
    if (nextId === selectedCapId) return;
    const prevIdx = CORE_CAPABILITIES.findIndex((c) => c.id === selectedCapId);
    const nextIdx = CORE_CAPABILITIES.findIndex((c) => c.id === nextId);
    setCapDir(nextIdx > prevIdx ? "down" : "up");
    setSelectedCapId(nextId);
  };

  const activeCap =
    CORE_CAPABILITIES.find((c) => c.id === selectedCapId) ??
    CORE_CAPABILITIES[0];

  // True 60fps frame-by-frame scroll-linked vertical timeline progress (Gridora style)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setLineProgress(1);
      setActiveStep(ONBOARDING_STEPS.length - 1);
      return;
    }

    let rafId = 0;

    const updateTimeline = () => {
      rafId = 0;
      const firstNode = nodeRefs.current[0];
      const lastNode = nodeRefs.current[ONBOARDING_STEPS.length - 1];
      if (!firstNode || !lastNode) return;

      const triggerY = window.innerHeight * 0.58;
      const firstCenter =
        firstNode.getBoundingClientRect().top + firstNode.offsetHeight / 2;
      const lastCenter =
        lastNode.getBoundingClientRect().top + lastNode.offsetHeight / 2;
      const totalSpan = Math.max(1, lastCenter - firstCenter);

      const raw = (triggerY - firstCenter) / totalSpan;
      const clamped = Math.min(1, Math.max(0, raw));
      setLineProgress(clamped);

      let reachedIndex = 0;
      nodeRefs.current.forEach((node, idx) => {
        if (!node) return;
        const center =
          node.getBoundingClientRect().top + node.offsetHeight / 2;
        if (center <= triggerY + 12) {
          reachedIndex = idx;
        }
      });
      setActiveStep(reachedIndex);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateTimeline);
    };

    updateTimeline();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      id="how-it-works"
      data-nav-theme="light"
      className="bg-grad-ice relative overflow-hidden py-24 sm:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute top-20 right-1/4 h-80 w-80 rounded-full bg-glass-teal/35 blur-[60px]" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-20 left-12 h-72 w-72 rounded-full bg-sky/45 blur-[60px]" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="gridora-eyebrow">Our approach</span>
          <h2 className="font-heading mt-4 text-[2.15rem] font-medium leading-[1.08] tracking-[-0.03em] text-[#1D323A] sm:text-[2.75rem] lg:text-[3.25rem]">
            Your Business Objectives Come Before Your Content Calendar.
          </h2>
          <p className="mt-5 text-base leading-[1.6] text-[#5C7278] sm:text-[17px]">
            We believe effective healthcare marketing starts with asking the
            right questions — aligning services, audiences, differentiation and
            revenue opportunities.
          </p>
        </div>

        {/* Exact Gridora Frame-by-Frame Scroll-Linked Alternating Vertical Timeline */}
        <div
          ref={timelineRef}
          className="relative mx-auto mt-16 max-w-5xl space-y-10 sm:mt-20 sm:space-y-14"
        >
          {/* Base vertical hairline spanning center of node 01 to center of node 03 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-12 bottom-12 left-6 w-px bg-[#D9E2E0] md:left-1/2 md:-translate-x-1/2"
          />

          {/* Frame-by-frame GPU-scaled teal progress spine (0 CSS lag, 60fps scroll scrub) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-12 bottom-12 left-6 w-[2px] -translate-x-[0.5px] origin-top rounded-full bg-[#0A7B88] will-change-transform md:left-1/2 md:-translate-x-1/2"
            style={{
              transform: `scaleY(${lineProgress})`,
            }}
          />

          {/* Glowing travelling teal bead riding the exact leading tip of the vertical spine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-12 bottom-12 left-6 md:left-1/2"
          >
            <span
              className="absolute left-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0A7B88] shadow-[0_0_12px_4px_rgba(10,123,136,0.55)] will-change-transform"
              style={{
                top: `${lineProgress * 100}%`,
                opacity: lineProgress > 0.01 && lineProgress < 0.99 ? 1 : 0,
              }}
            />
          </div>

          {ONBOARDING_STEPS.map((step, index) => {
            const isLeft = index % 2 === 0;
            const isReached = index <= activeStep;
            const isCurrent = index === activeStep;

            return (
              <div
                key={step.number}
                className="relative grid items-center gap-6 pl-16 md:grid-cols-[1fr_auto_1fr] md:gap-10 md:pl-0"
              >
                {/* Left side */}
                <div
                  className={
                    isLeft
                      ? "md:order-1"
                      : "hidden md:order-1 md:block md:text-right"
                  }
                >
                  {isLeft ? (
                    <div
                      className={cn(
                        "glass-card p-6 transition-[opacity,transform,filter,border-color,box-shadow] duration-700 ease-out sm:p-7",
                        isReached
                          ? "translate-y-0 border-white/75 opacity-100 blur-0"
                          : "translate-y-3 border-white/40 opacity-35 blur-[6px] shadow-none"
                      )}
                    >
                      <span className="font-mono-tech text-[13px] font-medium text-[#0A7B88] md:hidden">
                        {step.phase}
                      </span>
                      <h3 className="mt-1 text-xl font-semibold tracking-[-0.015em] text-teal-900 md:mt-0">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-[1.6] text-[#506C73] sm:text-base">
                        {step.body}
                      </p>
                    </div>
                  ) : (
                    <p
                      className={cn(
                        "font-heading text-4xl font-light tracking-[-0.04em] transition-[color,opacity,filter] duration-700 ease-out lg:text-5xl",
                        isReached
                          ? "text-teal-900 opacity-100 blur-0"
                          : "text-[#CBD7D4] opacity-40 blur-[4px]"
                      )}
                    >
                      {step.phase}
                    </p>
                  )}
                </div>

                {/* Center Node */}
                <div
                  ref={(el) => {
                    nodeRefs.current[index] = el;
                  }}
                  className="absolute top-6 left-0 flex flex-col items-center md:static md:order-2"
                >
                  <div className="relative flex h-12 w-12 items-center justify-center">
                    {isCurrent && (
                      <span className="animate-gridora-ping absolute inset-0 rounded-full bg-[#0A7B88]/30" />
                    )}
                    <span
                      className={cn(
                        "font-mono-tech relative z-10 flex h-12 w-12 items-center justify-center rounded-full text-sm font-medium transition-all duration-300",
                        isReached
                          ? "bg-[#0A7B88] text-white shadow-[0_0_0_6px_rgba(215,239,233,0.9)]"
                          : "border border-[#D9E2E0] bg-white text-[#506C73]"
                      )}
                    >
                      {step.number}
                    </span>
                  </div>
                </div>

                {/* Right side */}
                <div
                  className={isLeft ? "hidden md:order-3 md:block" : "md:order-3"}
                >
                  {isLeft ? (
                    <p
                      className={cn(
                        "font-heading text-4xl font-light tracking-[-0.04em] transition-[color,opacity,filter] duration-700 ease-out lg:text-5xl",
                        isReached
                          ? "text-teal-900 opacity-100 blur-0"
                          : "text-[#CBD7D4] opacity-40 blur-[4px]"
                      )}
                    >
                      {step.phase}
                    </p>
                  ) : (
                    <div
                      className={cn(
                        "glass-card p-6 transition-[opacity,transform,filter,border-color,box-shadow] duration-700 ease-out sm:p-7",
                        isReached
                          ? "translate-y-0 border-white/75 opacity-100 blur-0"
                          : "translate-y-3 border-white/40 opacity-35 blur-[6px] shadow-none"
                      )}
                    >
                      <span className="font-mono-tech text-[13px] font-medium text-[#0A7B88] md:hidden">
                        {step.phase}
                      </span>
                      <h3 className="mt-1 text-xl font-semibold tracking-[-0.015em] text-teal-900 md:mt-0">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-[1.6] text-[#506C73] sm:text-base">
                        {step.body}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Fieldhand "Human in the loop" Inspired 3 Core Capabilities Section (Click-Only Blur + Inviting Hover Pop-Up) */}
        <div className="mt-24 grid items-center gap-12 pt-8 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Clean Title + 3 Most Powerful Capabilities */}
          <div className="lg:col-span-6">
            <span className="gridora-eyebrow">Human in the loop</span>

            <h3 className="font-heading mt-4 text-[2rem] font-medium leading-[1.08] tracking-[-0.03em] text-teal-900 sm:text-[2.65rem] lg:text-[2.95rem]">
              Three core pillars,
              <br />
              one clinical team.
            </h3>

            <p className="mt-4 max-w-lg text-base leading-[1.6] text-[#506C73] sm:text-[17px]">
              Every campaign runs with senior healthcare strategists and doctors
              in the loop—so nothing goes live without clinical accuracy and
              Singapore HCSA sign-off.
            </p>

            {/* 3 Powerhouse Capabilities — click to switch, tactile pop-up lift on hover */}
            <div className="mt-8 space-y-2.5">
              {CORE_CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                const isSelected = cap.id === selectedCapId;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    onClick={() => selectCapability(cap.id)}
                    className={cn(
                      "group flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ease-out active:scale-[0.99]",
                      isSelected
                        ? "border-[#0A7B88]/30 bg-white shadow-[0_18px_38px_-24px_rgba(7,72,82,0.24)]"
                        : "border-transparent bg-transparent hover:-translate-y-1 hover:border-[#D9E2E0] hover:bg-white hover:shadow-[0_16px_32px_-22px_rgba(7,72,82,0.18)]"
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-300",
                        isSelected
                          ? "bg-teal-800 text-white"
                          : "bg-[#E8F1EF] text-[#324E55] group-hover:bg-[#D7EFE9] group-hover:text-teal-800"
                      )}
                    >
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                    </span>
                    <div>
                      <h4
                        className={cn(
                          "text-[17px] font-semibold tracking-[-0.015em] transition-colors duration-200",
                          isSelected
                            ? "text-teal-900"
                            : "text-[#324E55] group-hover:text-teal-900"
                        )}
                      >
                        {cap.title}
                      </h4>
                      <p className="mt-1.5 text-[15px] leading-[1.55] text-[#506C73]">
                        {cap.body}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Bright Scenic Brand Backdrop + Authentic Agency Execution Card (NO workflow software simulation) */}
          <div className="lg:col-span-6">
            <div className="relative flex min-h-[450px] w-full flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-[#CFE5E2] p-5 sm:min-h-[500px] sm:p-8">
              <img
                src={MEDIA_ASSETS.solutionsStage1Bg.src}
                alt="Singapore medical clinic environment"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-22 saturate-[0.8]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-all duration-700"
                style={{
                  background:
                    activeCap.id === "video"
                      ? "linear-gradient(155deg, rgba(233, 242, 240, 0.85) 0%, rgba(188, 224, 238, 0.78) 52%, rgba(143, 214, 198, 0.68) 100%)"
                      : activeCap.id === "seo"
                        ? "linear-gradient(155deg, rgba(237, 247, 245, 0.88) 0%, rgba(170, 216, 221, 0.78) 52%, rgba(188, 224, 238, 0.76) 100%)"
                        : "linear-gradient(155deg, rgba(233, 242, 240, 0.86) 0%, rgba(143, 214, 198, 0.72) 50%, rgba(188, 224, 238, 0.78) 100%)",
                }}
              />

              {/* Subtle floating decorative glass tiles */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-10 left-8 h-16 w-16 rounded-2xl border border-white/55 bg-white/30 backdrop-blur-[2px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-28 left-4 h-12 w-12 rounded-xl border border-white/45 bg-white/25 backdrop-blur-[2px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-8 bottom-8 h-14 w-14 rounded-2xl border border-white/55 bg-white/30 backdrop-blur-[2px]"
              />

              {/* Directional 0.85s Blur Wrapper */}
              <div
                key={activeCap.id}
                className={cn(
                  "relative z-10 flex w-full flex-col items-center",
                  capDir === "down" && "blur-enter-down",
                  capDir === "up" && "blur-enter-up"
                )}
              >
                {/* Clean Authentic Agency Capability & Results Card (NO simulated approval buttons) */}
                <div className="fieldhand-float-main w-full max-w-[405px] rounded-[1.5rem] border border-white bg-white/95 p-5 shadow-[0_26px_60px_-24px_rgba(7,123,136,0.28)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E9F2F0] text-[#07A3B1]">
                        {activeCap.id === "video" ? (
                          <Film className="h-4.5 w-4.5" />
                        ) : activeCap.id === "seo" ? (
                          <Search className="h-4.5 w-4.5" />
                        ) : (
                          <ShieldCheck className="h-4.5 w-4.5" />
                        )}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#1D323A]">
                          {activeCap.badgeTitle}
                        </p>
                        <p className="text-xs text-[#5C7278]">
                          {activeCap.badgeSub}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#E9F2F0] px-2.5 py-1 text-[11px] font-medium text-[#07A3B1]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#07A3B1]" />
                      {activeCap.status}
                    </span>
                  </div>

                  <p className="mt-4 text-[15px] leading-relaxed text-ink-secondary">
                    {activeCap.summary}
                  </p>

                  {/* Distinct Visual Strip per Capability */}
                  {activeCap.id === "video" && (
                    <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#F4FAF8] px-3.5 py-2.5 text-xs font-medium text-[#1D323A]">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#07A3B1]" />
                      <span>{activeCap.metricLine}</span>
                    </div>
                  )}

                  {activeCap.id === "seo" && (
                    <div className="mt-4 space-y-2 rounded-xl bg-[#F4FAF8] p-3">
                      {[
                        { label: "Google Search & Maps", rank: "SEO + Local Pack", w: "92%" },
                        { label: "ChatGPT, Gemini & Perplexity", rank: "GEO & AEO", w: "86%" },
                      ].map((row) => (
                        <div key={row.label} className="space-y-1">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-medium text-[#1D323A]">
                              {row.label}
                            </span>
                            <span className="font-mono-tech text-[#07A3B1]">
                              {row.rank}
                            </span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#DCECE9]">
                            <div
                              className="h-full rounded-full bg-[#07A3B1]"
                              style={{ width: row.w }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeCap.id === "paid" && (
                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      <div className="rounded-xl bg-[#F4FAF8] px-3.5 py-2.5">
                        <p className="font-heading text-lg font-semibold text-[#1D323A] tabular-nums">
                          762
                        </p>
                        <p className="text-[11px] text-[#5C7278]">
                          Messaging enquiries
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#F4FAF8] px-3.5 py-2.5">
                        <p className="font-heading text-lg font-semibold text-[#07A3B1] tabular-nums">
                          $14.88
                        </p>
                        <p className="text-[11px] text-[#5C7278]">
                          Cost per enquiry
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="mt-5 border-t border-[#E5F0EE] pt-4">
                    <Link
                      href={activeCap.ctaHref}
                      className="tactile-btn tactile-btn-primary h-10 w-full px-4 text-xs sm:text-sm"
                    >
                      <span>{activeCap.ctaLabel}</span>
                      <span className="tactile-btn-arrow" aria-hidden="true">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
