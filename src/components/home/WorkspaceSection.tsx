"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Film,
  Globe2,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { HOMEPAGE_CORE_SERVICES } from "@/data/site-data";
import { HOME_GROWTH_STAGES, HOME_SERVICES_INTRO } from "@/data/home-data";
import { PatientDiscoveryMap } from "@/components/shared/PatientDiscoveryMap";
import { cn } from "@/lib/utils";

const STAGES = HOME_GROWTH_STAGES.stages;

export function WorkspaceSection() {
  const [activeId, setActiveId] = useState<(typeof STAGES)[number]["id"]>(
    STAGES[0].id
  );
  const [slideDir, setSlideDir] = useState<"right" | "left" | "none">("none");

  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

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

        {/* Desktop Glass Tab Bar */}
        <div className="mt-9 flex justify-center">
          <div
            className="glass-chip relative hidden items-center gap-1 p-1.5 sm:inline-flex"
            role="tablist"
            aria-label="Growth stages"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1.5 bottom-1.5 left-0 rounded-full bg-teal-700 shadow-[0_6px_18px_-4px_rgba(7,72,82,0.4)] transition-[transform,width] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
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
                      : "text-ink-secondary hover:text-teal-900"
                  )}
                >
                  {stage.tabLabel}
                </button>
              );
            })}
          </div>

          {/* Mobile Stepper */}
          <div
            className="glass-chip inline-flex w-full max-w-[21rem] items-center justify-between gap-2 p-1.5 sm:hidden"
            role="group"
            aria-label="Switch growth stage"
          >
            <button
              type="button"
              onClick={() => stepStage(-1)}
              aria-label="Previous stage"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/80 text-teal-800 transition-colors hover:bg-teal-700 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <span className="truncate text-sm font-medium text-teal-900">
              {activeStage.tabLabel}
            </span>

            <button
              type="button"
              onClick={() => stepStage(1)}
              aria-label="Next stage"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-teal-700 text-white transition-colors hover:bg-teal-800"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Active Stage Glass Panel + All 3 Stages accessible for SSR/SEO */}
        <div className="glass-card relative z-10 mt-8 overflow-hidden p-6 sm:p-10">
          <div
            key={activeStage.id}
            className={cn(
              "grid items-center gap-8 lg:grid-cols-12",
              slideDir === "right" && "workspace-smooth-right",
              slideDir === "left" && "workspace-smooth-left"
            )}
          >
            <div className="lg:col-span-7">
              <p className="font-mono-tech text-xs font-semibold tracking-[0.12em] uppercase text-teal-700">
                {activeStage.tabLabel}
              </p>
              <h3 className="font-heading mt-3 text-3xl font-medium tracking-[-0.025em] text-teal-900 sm:text-[2.25rem]">
                {activeStage.headline}
              </h3>
              <p className="mt-4 text-base leading-[1.68] text-ink-secondary sm:text-[17px]">
                {activeStage.body}
              </p>
            </div>

            <div className="rounded-2xl bg-white/75 p-6 lg:col-span-5">
              <ul className="space-y-3.5">
                {activeStage.audiences.map((aud) => (
                  <li
                    key={aud}
                    className="flex items-start gap-3 text-[15.5px] font-medium text-teal-900"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-700 text-white">
                      <Check className="h-3 w-3 stroke-[2.5]" />
                    </span>
                    <span>{aud}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* All 3 stages summary strip so every stage's verbatim copy is rendered & scannable */}
          <div className="mt-8 grid gap-4 border-t border-teal-900/10 pt-6 md:grid-cols-3">
            {STAGES.map((stage) => {
              const isSelected = stage.id === activeStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => switchStage(stage.id)}
                  className={cn(
                    "cursor-pointer rounded-2xl p-5 text-left transition-colors",
                    isSelected
                      ? "bg-white/85 ring-1 ring-teal-700/30"
                      : "bg-white/45 hover:bg-white/70"
                  )}
                >
                  <p className="font-mono-tech text-xs font-semibold text-teal-700">
                    {stage.tabLabel}
                  </p>
                  <p className="font-heading mt-1.5 text-lg font-medium text-teal-900">
                    {stage.headline}
                  </p>
                  <ul className="mt-2.5 space-y-1 text-xs text-ink-secondary">
                    {stage.audiences.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                  <p className="mt-2.5 text-xs leading-relaxed text-ink-secondary">
                    {stage.body}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-7 flex flex-col justify-between gap-2 border-t border-teal-900/10 pt-5 text-center sm:flex-row sm:text-left">
            <p className="font-heading text-base font-medium text-teal-900">
              {HOME_GROWTH_STAGES.closingLine1}
            </p>
            <p className="text-sm font-medium text-teal-700">
              {HOME_GROWTH_STAGES.closingLine2}
            </p>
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
                className="glass-card glass-card--interactive group flex h-full flex-col justify-between p-6 sm:p-7"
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
