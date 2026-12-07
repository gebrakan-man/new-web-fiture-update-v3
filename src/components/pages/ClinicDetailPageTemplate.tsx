"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Search,
  Sparkles,
} from "lucide-react";
import type { ClinicSpecialtyData } from "@/data/clinics-data";
import { CLINIC_SPECIALTY_LIST } from "@/data/clinics-data";
import { CASE_STUDIES } from "@/data/case-studies-data";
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

export function ClinicDetailPageTemplate({
  data,
}: {
  data: ClinicSpecialtyData;
}) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const relatedCases = CASE_STUDIES.filter((cs) =>
    data.relatedCaseSlugs.includes(cs.slug)
  );
  const siblingClinics = CLINIC_SPECIALTY_LIST.filter(
    (c) => c.slug !== data.slug
  ).slice(0, 3);

  return (
    <div className="bg-background pt-[var(--header-height)] text-[#1D323A]">
      {/* ================================================================
       * BAND 1 — EXACT XWEATHER INDUSTRY DETAIL HERO (renewable_0.png)
       * Asymmetric [1.15fr_0.85fr] light header + wide edge-rounded photo
       * ================================================================ */}
      <section
        data-nav-theme="light"
        className="bg-background pt-12 pb-16 sm:pt-18 sm:pb-24"
      >
        <div className="xweather-container">
          <Link
            href="/clinics"
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#07A3B1] transition-colors hover:text-[#1D323A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Clinics / {data.shortLabel}</span>
          </Link>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div>
              <h1 className="font-heading text-[2.35rem] font-light leading-[1.06] tracking-[-0.04em] text-[#1D323A] sm:text-[3.5rem] 2xl:text-[4.1rem]">
                {data.heroHeadline}
              </h1>
            </div>

            <div className="space-y-6 lg:max-w-md lg:justify-self-end">
              <p className="text-[15.5px] leading-[1.68] text-ink-secondary">
                {data.heroSummary}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <TactileButton href="/contact" variant="primary" size="md">
                  Request a Strategy Session
                </TactileButton>
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#07A3B1] hover:text-[#1D323A]"
                >
                  <span>Explore services</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 overflow-hidden rounded-xl bg-[#E9F2F0] sm:mt-16">
            <img
              src={data.heroImage}
              alt={data.label}
              className="aspect-[16/8] w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 2 — XWEATHER EDITORIAL LEAD-IN + 4-STAGE PATIENT JOURNEY TIMELINE
       * Exact renewable_1.png geometry
       * ================================================================ */}
      <section data-nav-theme="light" className="bg-background pb-20 sm:pb-28">
        <div className="xweather-container">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <XweatherLabel>{data.leadEyebrow}</XweatherLabel>
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-heading max-w-3xl text-[2rem] font-light leading-[1.1] tracking-[-0.035em] text-[#1D323A] sm:text-[2.7rem]">
                {data.leadHeading}
              </h2>
              <div className="mt-6 max-w-2xl space-y-4 text-[15.5px] leading-[1.7] text-ink-secondary">
                {data.leadParagraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-20 grid gap-10 border-t border-[#D9E2E0] pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {data.patientJourneyStages.map((stage) => (
              <div key={stage.step} className="relative flex flex-col">
                <span
                  aria-hidden="true"
                  className="mb-5 hidden h-2 w-2 -translate-y-[36px] bg-white ring-1 ring-[#07A3B1] lg:block"
                />
                <div className="inline-flex w-fit items-center overflow-hidden rounded-[4px] border border-[#CFE5E2] bg-white text-xs">
                  <span className="border-r border-[#CFE5E2] px-2.5 py-1.5 font-mono-tech text-[#07A3B1]">
                    {stage.step}
                  </span>
                  <span className="px-3 py-1.5 font-medium text-[#1D323A]">
                    {stage.title}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-[1.68] text-[#5C7278]">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 3 — HOW PATIENTS SEARCH (GOOGLE VS AI) — BORDERLESS LEDGER
       * ================================================================ */}
      <section data-nav-theme="light" className="bg-white py-20 sm:py-28">
        <div className="xweather-container">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <XweatherLabel>Patient search intent</XweatherLabel>
              <h2 className="font-heading mt-4 text-3xl font-light leading-[1.12] tracking-[-0.03em] text-[#1D323A]">
                Where patients discover {data.shortLabel.toLowerCase()} care in
                Singapore.
              </h2>
            </div>

            <div className="grid gap-10 lg:col-span-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2 font-mono-tech text-xs text-[#07A3B1]">
                  <Search className="h-3.5 w-3.5" />
                  <span>Google Search &amp; Maps</span>
                </div>
                <ul className="mt-5 divide-y divide-[#D9E2E0] border-t border-b border-[#D9E2E0]">
                  {data.searchQueries.google.map((q, idx) => (
                    <li
                      key={q}
                      className="flex items-baseline justify-between gap-4 py-3.5 text-sm text-[#1D323A]"
                    >
                      <span>{q}</span>
                      <span className="font-mono-tech text-[11px] text-[#5C7278]">
                        0{idx + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-[#EAF7F5] via-[#DFF2F0] to-[#CBE8F3]/75 p-7 lg:col-span-7">
                <div className="flex items-center gap-2 font-mono-tech text-xs text-[#07A3B1]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>AI Search (ChatGPT, Gemini, Perplexity)</span>
                </div>
                <ul className="mt-5 divide-y divide-[#07A3B1]/15 border-t border-[#07A3B1]/15">
                  {data.searchQueries.ai.map((q) => (
                    <li
                      key={q}
                      className="py-4 text-[15px] leading-[1.55] text-[#1D323A]"
                    >
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 4 — XWEATHER "OFFERING" 2-COLUMN UNBOXED HAIRLINE GRID
       * Recommended connected services for this specialty (renewable_7.png)
       * ================================================================ */}
      <section
        data-nav-theme="light"
        className="bg-grad-mint-sky py-20 text-[#1D323A] sm:py-28"
      >
        <div className="xweather-container">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:sticky lg:top-28 lg:col-span-4">
              <XweatherLabel>Recommended offering</XweatherLabel>
              <h2 className="font-heading mt-4 text-3xl font-light leading-[1.12] tracking-[-0.03em] text-[#1D323A] sm:text-[2.35rem]">
                Integrated channels tailored for {data.shortLabel.toLowerCase()}{" "}
                growth.
              </h2>
              <div className="mt-7">
                <TactileButton href="/contact" variant="primary" size="md">
                  Build your clinic plan
                </TactileButton>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
              {data.coreServices.map((svc) => (
                <Link
                  key={svc.title}
                  href={svc.href}
                  className="glass-card glass-card--interactive group flex h-full flex-col justify-between p-6 sm:p-7"
                >
                  <div>
                    <h3 className="font-heading text-xl font-normal tracking-[-0.02em] text-[#1D323A] group-hover:text-teal-700">
                      {svc.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.65] text-ink-secondary">
                      {svc.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#1D323A] group-hover:text-teal-700">
                    <span>Explore service</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-teal-700/30 transition-all group-hover:border-teal-700 group-hover:bg-teal-700 group-hover:text-white">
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
       * BAND 5 — XWEATHER "VALIDATION" COMPLIANCE & GOVERNANCE LEDGER
       * ================================================================ */}
      <section data-nav-theme="light" className="bg-white py-20 sm:py-28">
        <div className="xweather-container">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <XweatherLabel>Singapore governance</XweatherLabel>
              <h2 className="font-heading mt-4 text-3xl font-light leading-[1.12] tracking-[-0.03em] text-[#1D323A] sm:text-[2.4rem]">
                Clinical credibility and regulatory care built into every asset.
              </h2>
            </div>

            <div className="divide-y divide-[#D9E2E0] border-t border-b border-[#D9E2E0] lg:col-span-7">
              {data.complianceNotes.map((note) => (
                <div key={note.title} className="py-6">
                  <h3 className="font-heading text-xl font-normal tracking-[-0.02em] text-[#1D323A]">
                    {note.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.65] text-[#5C7278]">
                    {note.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 6 — RELATED CLINIC CASE STUDIES (Xweather 3-Col Unboxed Strip)
       * ================================================================ */}
      {relatedCases.length > 0 && (
        <section
          data-nav-theme="light"
          className="border-t border-[#E3ECEA] bg-background py-20 sm:py-24"
        >
          <div className="xweather-container">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <XweatherLabel>Selected clinic work</XweatherLabel>
                <h2 className="font-heading mt-3 text-3xl font-light tracking-[-0.03em] text-[#1D323A]">
                  Documented Singapore healthcare engagements.
                </h2>
              </div>
              <Link
                href="/case-studies"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 hover:text-[#1D323A]"
              >
                <span>All 16 case studies</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-10 grid gap-8 sm:grid-cols-3">
              {relatedCases.map((cs) => {
                const imgSrc =
                  cs.named && cs.media?.images?.[0]
                    ? cs.media.images[0]
                    : cs.named && cs.media?.videos?.[0]?.poster
                      ? cs.media.videos[0].poster
                      : cs.neutralImage ?? "/images/clinics/specialist-clinic.jpg";
                const imgAlt = cs.named
                  ? `${cs.brand ?? cs.title} healthcare case study`
                  : cs.neutralAlt ?? "Singapore medical clinic environment";
                return (
                  <Link
                    key={cs.slug}
                    href={`/case-studies/${cs.slug}`}
                    className="group flex flex-col border-b border-[#D9E2E0] pb-6 transition-colors hover:border-[#07A3B1]"
                  >
                    <div className="mb-3 flex items-center justify-between text-xs">
                      <span className="rounded-[4px] border border-[#D4E4E1] bg-white px-2.5 py-0.5 font-mono-tech text-teal-700">
                        {cs.industry}
                      </span>
                    </div>
                    <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[#E9F2F0]">
                      <img
                        src={imgSrc}
                        alt={imgAlt}
                        className="h-full w-full object-cover object-center transition-transform duration-600 group-hover:scale-[1.03]"
                      />
                    </div>
                    <h3 className="font-heading mt-4 text-lg font-normal leading-snug text-[#1D323A] group-hover:text-teal-700">
                      {cs.title}
                    </h3>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ================================================================
       * BAND 7 — PEPPERMINT 2-COLUMN STICKY FAQ + SIBLING SPECIALTIES
       * ================================================================ */}
      <section data-nav-theme="light" className="bg-white py-20 sm:py-28">
        <div className="xweather-container">
          <div className="grid items-start gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
            <div className="lg:sticky lg:top-28">
              <XweatherLabel>Specialty FAQs</XweatherLabel>
              <h2 className="font-heading mt-4 text-[2rem] font-light leading-[1.08] tracking-[-0.035em] text-[#1D323A] sm:text-[2.6rem]">
                Questions {data.shortLabel.toLowerCase()} owners ask us.
              </h2>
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
                      "overflow-hidden rounded-[1.25rem] border transition-colors",
                      isOpen
                        ? "border-[#8FD6C6] bg-background"
                        : "border-[#DCEAE7] bg-white hover:border-[#BCE0EE]"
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
                          "mt-1 h-5 w-5 shrink-0 transition-transform duration-300",
                          isOpen
                            ? "rotate-0 text-[#07A3B1]"
                            : "rotate-180 text-[#1D323A]"
                        )}
                      />
                      <span className="font-heading text-base font-medium leading-snug text-[#1D323A] sm:text-lg">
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

          {/* Other Specialties Unboxed Hairline Strip */}
          <div className="mt-20 border-t border-[#D9E2E0] pt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h3 className="font-heading text-2xl font-light tracking-[-0.03em] text-[#1D323A]">
                Explore other medical specialties
              </h3>
              <Link
                href="/clinics"
                className="text-sm font-medium text-[#07A3B1] hover:text-[#1D323A]"
              >
                All specialties →
              </Link>
            </div>
            <div className="mt-8 grid gap-x-10 gap-y-2 border-t border-[#D9E2E0] md:grid-cols-3">
              {siblingClinics.map((sib) => (
                <Link
                  key={sib.slug}
                  href={`/clinics/${sib.slug}`}
                  className="group flex flex-col justify-between border-b border-[#D9E2E0] py-6 transition-colors hover:border-[#07A3B1]"
                >
                  <div>
                    <h4 className="font-heading text-xl font-normal text-[#1D323A] group-hover:text-[#07A3B1]">
                      {sib.label}
                    </h4>
                    <p className="mt-2 line-clamp-2 text-sm text-[#5C7278]">
                      {sib.heroSummary}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#1D323A] group-hover:text-[#07A3B1]">
                    <span>View playbook</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Xweather Horizontal Bottom Feature Strip */}
          <div className="mt-20 grid items-center gap-8 border-t border-[#D9E2E0] pt-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <XweatherLabel>Next step</XweatherLabel>
            </div>
            <div className="grid items-center gap-7 border-b border-[#D9E2E0] pb-12 sm:grid-cols-[240px_1fr] lg:col-span-8">
              <div className="overflow-hidden rounded-xl bg-[#E9F2F0]">
                <img
                  src={data.secondaryImage}
                  alt={data.label}
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
              <div>
                <h2 className="font-heading text-2xl font-light leading-snug tracking-[-0.025em] text-[#1D323A] sm:text-[1.85rem]">
                  Plan a tailored {data.shortLabel.toLowerCase()} growth
                  strategy.
                </h2>
                <p className="mt-2.5 text-sm leading-[1.65] text-[#5C7278]">
                  Meet our Singapore healthcare strategists to review search
                  demand, competitive positioning and compliant patient
                  acquisition opportunities.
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
