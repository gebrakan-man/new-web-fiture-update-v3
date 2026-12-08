"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import {
  CLINIC_SPECIALTY_LIST,
  FIVE_SPECIALTY_CLINICS,
  PRACTICE_ARCHETYPES,
} from "@/data/clinics-data";
import { WHO_WE_WORK_WITH, VERIFIED_CLIENTS } from "@/data/site-data";
import { TactileButton } from "@/components/ui/TactileButton";
import { cn } from "@/lib/utils";

function XweatherLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono-tech inline-flex items-center gap-2 text-xs text-[#07A3B1]">
      <span className="h-1.5 w-1.5 shrink-0 bg-[#07A3B1]" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

const SPECIALTY_TIMELINE = [
  {
    step: "01",
    title: "Specialty search intent",
    detail:
      "Every medical discipline carries distinct patient urgency, terminology and decision timelines — from urgent local dental or paediatric visits to high-consideration surgery.",
  },
  {
    step: "02",
    title: "Doctor-led clinical clarity",
    detail:
      "We tailor scripts, visual tone and patient-facing education so specialists speak with authentic clinical authority.",
  },
  {
    step: "03",
    title: "Singapore HCSA stewardship",
    detail:
      "Each specialty's advertising boundaries, device claims, practitioner profiles and review hygiene are handled responsibly before launch.",
  },
  {
    step: "04",
    title: "Commercial clinic growth",
    detail:
      "Campaigns map directly to priority treatments, appointment conversion rates and sustainable practice revenue.",
  },
];

export function ClinicsOverview() {
  const [activeSlug, setActiveSlug] = useState(FIVE_SPECIALTY_CLINICS[0].slug);
  const [dir, setDir] = useState<"down" | "up" | "none">("none");

  const activeClinic =
    CLINIC_SPECIALTY_LIST.find((c) => c.slug === activeSlug) ??
    FIVE_SPECIALTY_CLINICS[0];

  const handleSelect = (slug: string) => {
    if (slug === activeSlug) return;
    const prevIdx = FIVE_SPECIALTY_CLINICS.findIndex(
      (c) => c.slug === activeSlug
    );
    const nextIdx = FIVE_SPECIALTY_CLINICS.findIndex((c) => c.slug === slug);
    setDir(nextIdx > prevIdx ? "down" : "up");
    setActiveSlug(slug);
  };

  const repeatedClients = [...VERIFIED_CLIENTS, ...VERIFIED_CLIENTS];

  return (
    <div className="bg-background pt-[var(--header-height)] text-[#1D323A]">
      {/* ================================================================
       * BAND 1 — EXACT XWEATHER INDUSTRY HERO (renewable_0.png)
       * Light asymmetric [1.15fr_0.85fr] top header + wide edge-rounded photo
       * ================================================================ */}
      <section
        data-nav-theme="light"
        className="bg-background pt-14 pb-16 sm:pt-20 sm:pb-24"
      >
        <div className="xweather-container">
          <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div>
              <XweatherLabel>Who We Work With</XweatherLabel>
              <h1 className="font-heading mt-4 text-[2.45rem] font-light leading-[1.06] tracking-[-0.04em] text-[#1D323A] sm:text-[3.6rem] 2xl:text-[4.25rem]">
                Different Healthcare Businesses. Different Growth Strategies.
              </h1>
            </div>

            <div className="space-y-6 lg:max-w-md lg:justify-self-end">
              <p className="text-[15.5px] leading-[1.68] text-ink-secondary">
                Healthcare is not one uniform industry. The marketing strategy
                required to position an individual specialist doctor is
                different from the strategy required to grow a multi-branch
                clinic group or launch a pharmaceutical product. We tailor our
                strategies around the structure, goals and growth stage of your
                healthcare business.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <TactileButton href="/contact" variant="primary" size="md">
                  Let&apos;s Strategise Your Growth ↗
                </TactileButton>
                <Link
                  href="/portfolio"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#07A3B1] hover:text-[#1D323A]"
                >
                  <span>Explore Our Work</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 overflow-hidden rounded-xl bg-[#E9F2F0] sm:mt-16">
            <img
              src="/images/clinics/medical-group.jpg"
              alt="Modern Singapore medical clinic environment"
              className="aspect-[16/8] w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 2 — XWEATHER EDITORIAL LEAD-IN + 4-STAGE HORIZONTAL TIMELINE
       * Exact renewable_1.png geometry
       * ================================================================ */}
      <section data-nav-theme="light" className="bg-background pb-20 sm:pb-28">
        <div className="xweather-container">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <XweatherLabel>Clinical specialisation</XweatherLabel>
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-heading max-w-3xl text-[2rem] font-light leading-[1.1] tracking-[-0.035em] text-[#1D323A] sm:text-[2.75rem]">
                Different medical specialties. Different patient decision
                journeys.
              </h2>
              <div className="mt-6 max-w-2xl space-y-4 text-[15.5px] leading-[1.7] text-ink-secondary">
                <p>
                  A patient comparing aesthetic treatments in Orchard searches,
                  evaluates and books very differently from a parent looking for
                  a nearby paediatrician or a caregiver researching cataract
                  surgery.
                </p>
                <p>
                  With a decade working exclusively across 100+ healthcare
                  brands, we design specialty-specific positioning, content,
                  search and paid acquisition strategies around how your exact
                  patients decide.
                </p>
              </div>
            </div>
          </div>

          {/* 4-Stage Horizontal Hairline Timeline */}
          <div className="mt-20 grid gap-10 border-t border-[#D9E2E0] pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {SPECIALTY_TIMELINE.map((st) => (
              <div key={st.step} className="relative flex flex-col">
                <span
                  aria-hidden="true"
                  className="mb-5 hidden h-2 w-2 -translate-y-[36px] bg-white ring-1 ring-[#07A3B1] lg:block"
                />
                <div className="inline-flex w-fit items-center overflow-hidden rounded-[4px] border border-[#CFE5E2] bg-white text-xs">
                  <span className="border-r border-[#CFE5E2] px-2.5 py-1.5 font-mono-tech text-[#07A3B1]">
                    {st.step}
                  </span>
                  <span className="px-3 py-1.5 font-medium text-[#1D323A]">
                    {st.title}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-[1.68] text-[#5C7278]">
                  {st.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 3 — INTERACTIVE 5-SPECIALTY CLINIC INDEX (Xweather Renewable Pattern)
       * Aesthetic, Orthopedic, Dental, Eye & Paediatric Clinics
       * ================================================================ */}
      <section data-nav-theme="light" className="bg-white py-20 sm:py-28">
        <div className="xweather-container">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <XweatherLabel>Clinic specialties</XweatherLabel>
              <h2 className="font-heading mt-3 text-[2rem] font-light leading-[1.1] tracking-[-0.035em] text-[#1D323A] sm:text-[2.75rem]">
                Explore strategies by medical specialty.
              </h2>
            </div>
            <p className="font-mono-tech text-xs text-[#5C7278]">
              5 dedicated Singapore clinic playbooks
            </p>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left 4-col Clickable Hairline Specialty List */}
            <div className="border-t border-[#D9E2E0] lg:col-span-4">
              {FIVE_SPECIALTY_CLINICS.map((clinic, idx) => {
                const isSelected = clinic.slug === activeClinic.slug;
                return (
                  <button
                    key={clinic.slug}
                    type="button"
                    onClick={() => handleSelect(clinic.slug)}
                    className={cn(
                      "group flex w-full cursor-pointer items-center justify-between gap-4 border-b border-[#D9E2E0] py-5 text-left transition-all duration-200",
                      isSelected
                        ? "text-[#1D323A]"
                        : "text-[#5C7278] hover:translate-x-1 hover:text-[#1D323A]"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "h-2 w-2 shrink-0 transition-colors duration-200",
                          isSelected
                            ? "bg-[#07A3B1]"
                            : "bg-[#CBD7D4] group-hover:bg-[#07A3B1]/60"
                        )}
                      />
                      <div>
                        <p
                          className={cn(
                            "font-heading text-xl leading-tight tracking-[-0.02em]",
                            isSelected ? "font-medium" : "font-normal"
                          )}
                        >
                          {clinic.shortLabel}
                        </p>
                        <p className="mt-1 text-xs text-[#5C7278]">
                          {clinic.leadEyebrow}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono-tech text-xs text-[#5C7278]">
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right 8-col 2-Column Editorial Detail Stage */}
            <div
              key={activeClinic.slug}
              className={cn(
                "grid gap-8 md:grid-cols-2 lg:col-span-8",
                dir === "down" && "blur-enter-down",
                dir === "up" && "blur-enter-up"
              )}
            >
              <div className="flex flex-col justify-between">
                <div className="overflow-hidden rounded-2xl bg-[#E9F2F0]">
                  <img
                    src={activeClinic.heroImage}
                    alt={activeClinic.label}
                    className="aspect-[16/11] w-full object-cover"
                  />
                </div>

                <div className="mt-6 divide-y divide-[#D9E2E0] border-t border-[#D9E2E0]">
                  <div className="py-4">
                    <p className="font-mono-tech text-xs text-[#07A3B1]">
                      How patients search
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      {activeClinic.searchQueries.google
                        .slice(0, 3)
                        .join(" · ")}
                    </p>
                  </div>
                  <div className="py-4">
                    <p className="font-mono-tech text-xs text-[#07A3B1]">
                      Strategic focus
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5C7278]">
                      {activeClinic.heroSummary}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#EAF7F5] via-[#DCF1EE] to-[#CBE8F3]/85 p-7 sm:p-8">
                <div>
                  <p className="font-mono-tech text-xs text-[#07A3B1]">
                    Recommended channels
                  </p>
                  <h3 className="font-heading mt-2 text-2xl font-light tracking-[-0.025em] text-[#1D323A] sm:text-3xl">
                    {activeClinic.label}
                  </h3>

                  <ul className="mt-6 space-y-3 border-t border-[#07A3B1]/15 pt-6 text-sm text-[#1D323A]">
                    {activeClinic.coreServices.map((svc) => (
                      <li key={svc.title} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#07A3B1]" />
                        <span>{svc.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col gap-3">
                  <TactileButton
                    href={`/clinics/${activeClinic.slug}`}
                    variant="primary"
                    size="md"
                    className="w-full"
                  >
                    Explore {activeClinic.shortLabel} playbook
                  </TactileButton>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-[#1D323A] hover:text-[#07A3B1]"
                  >
                    <span>Discuss your clinic&apos;s specialty</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 4 — XWEATHER "OFFERING" UNBOXED 2-COLUMN HAIRLINE DIRECTORY
       * Practice Archetypes + Healthcare & Pharma Brands (renewable_7.png)
       * ================================================================ */}
      <section
        data-nav-theme="light"
        className="bg-gradient-to-br from-[#E9F2F0] via-[#DCF1EE] to-[#CBE8F3] py-20 text-[#1D323A] sm:py-28"
      >
        <div className="xweather-container">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:sticky lg:top-28 lg:col-span-4">
              <XweatherLabel>Practice stages &amp; groups</XweatherLabel>
              <h2 className="font-heading mt-4 text-3xl font-light leading-[1.12] tracking-[-0.03em] text-[#1D323A] sm:text-[2.4rem]">
                Structured for every stage of healthcare growth.
              </h2>
              <p className="mt-4 text-sm leading-[1.68] text-ink-secondary">
                Whether you are an individual specialist building authority, a
                newly opening clinic, a multi-branch group or a regional
                pharmaceutical brand.
              </p>
              <div className="mt-7">
                <TactileButton href="/contact" variant="primary" size="md">
                  Book a strategy session
                </TactileButton>
              </div>
            </div>

            <div className="grid gap-x-10 gap-y-1 border-t border-[#07A3B1]/20 sm:grid-cols-2 lg:col-span-8">
              {PRACTICE_ARCHETYPES.map((arch) => (
                <Link
                  key={arch.slug}
                  href={`/clinics/${arch.slug}`}
                  className="group flex flex-col justify-between border-b border-[#07A3B1]/20 py-7 transition-colors hover:border-[#07A3B1]"
                >
                  <div>
                    <h3 className="font-heading text-xl font-normal tracking-[-0.02em] text-[#1D323A] group-hover:text-[#07A3B1]">
                      {arch.label}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.65] text-ink-secondary">
                      {arch.heroSummary}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#1D323A] group-hover:text-[#07A3B1]">
                    <span>Learn more</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#07A3B1]/30 transition-all group-hover:border-[#07A3B1] group-hover:bg-[#07A3B1] group-hover:text-white">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </span>
                </Link>
              ))}

              {/* Fourth card completes symmetrical 2x2 grid cleanly: Healthcare & Pharma Brands */}
              {WHO_WE_WORK_WITH[2] && (
                <Link
                  href={WHO_WE_WORK_WITH[2].href}
                  className="group flex flex-col justify-between border-b border-[#07A3B1]/20 py-7 transition-colors hover:border-[#07A3B1]"
                >
                  <div>
                    <h3 className="font-heading text-xl font-normal tracking-[-0.02em] text-[#1D323A] group-hover:text-[#07A3B1]">
                      {WHO_WE_WORK_WITH[2].title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.65] text-ink-secondary">
                      {WHO_WE_WORK_WITH[2].body}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#1D323A] group-hover:text-[#07A3B1]">
                    <span>Learn more</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#07A3B1]/30 transition-all group-hover:border-[#07A3B1] group-hover:bg-[#07A3B1] group-hover:text-white">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 5 — PARTNER MARQUEE + XWEATHER HORIZONTAL NEXT-STEP BANNER
       * ================================================================ */}
      <section data-nav-theme="light" className="bg-white py-20 sm:py-24">
        <div className="xweather-container">
          <p className="font-mono-tech text-xs text-[#5C7278]">
            Trusted across 100+ doctors, clinics &amp; healthcare brands
          </p>
          <div className="marquee-mask mt-7 overflow-hidden">
            <div className="marquee-track items-center gap-12 sm:gap-16">
              {repeatedClients.map((client, idx) => (
                <div
                  key={`${client.name}-${idx}`}
                  className="group flex shrink-0 items-center justify-center px-2 opacity-60 transition-all duration-300 hover:opacity-100"
                >
                  <img
                    src={client.logo}
                    alt={client.name}
                    decoding="async"
                    className={`${client.heightClass} w-auto max-w-[130px] object-contain grayscale contrast-125 transition-all duration-300 group-hover:grayscale-0 group-hover:contrast-100`}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-20 grid items-center gap-8 border-t border-[#D9E2E0] pt-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <XweatherLabel>Strategy session</XweatherLabel>
            </div>

            <div className="grid items-center gap-7 border-b border-[#D9E2E0] pb-12 sm:grid-cols-[240px_1fr] lg:col-span-8">
              <div className="overflow-hidden rounded-xl bg-[#E9F2F0]">
                <img
                  src="/images/clinics/aesthetic-clinic.jpg"
                  alt="Fiture Health clinic strategy consultation"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div>
                <h2 className="font-heading text-2xl font-light leading-snug tracking-[-0.025em] text-[#1D323A] sm:text-[1.85rem]">
                  Not sure which mix of channels fits your clinic&apos;s
                  specialty?
                </h2>
                <p className="mt-2.5 text-sm leading-[1.65] text-[#5C7278]">
                  Meet our Singapore healthcare strategists for a confidential
                  30-minute review of your treatment demand, local search
                  competition and growth opportunities.
                </p>
                <div className="mt-5">
                  <TactileButton href="/contact" variant="primary" size="md">
                    Request a Strategy Session
                  </TactileButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
