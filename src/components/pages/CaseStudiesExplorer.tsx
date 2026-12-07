"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  CASE_STUDIES,
  CASE_STUDY_INDUSTRIES,
  type CaseStudy,
} from "@/data/case-studies-data";
import { TactileButton } from "@/components/ui/TactileButton";
import { cn } from "@/lib/utils";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono-tech inline-flex items-center gap-2 text-xs text-teal-700">
      <span className="h-1.5 w-1.5 shrink-0 bg-[#07A3B1]" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

function getCardImage(cs: CaseStudy): { src: string; alt: string } {
  if (cs.named && cs.media?.images && cs.media.images.length > 0) {
    return {
      src: cs.media.images[0],
      alt: `${cs.brand ?? cs.title} healthcare marketing case study`,
    };
  }
  if (cs.named && cs.media?.videos && cs.media.videos.length > 0) {
    return {
      src: cs.media.videos[0].poster,
      alt: `${cs.brand ?? cs.title} campaign frame`,
    };
  }
  return {
    src: cs.neutralImage ?? "/images/clinics/specialist-clinic.jpg",
    alt: cs.neutralAlt ?? "Singapore specialist medical clinic environment",
  };
}

export function CaseStudiesExplorer() {
  const [selectedIndustry, setSelectedIndustry] = useState<string>("All");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ind = params.get("industry");
    if (ind && CASE_STUDY_INDUSTRIES.includes(ind)) {
      setSelectedIndustry(ind);
    }
  }, []);

  const filtered = useMemo(
    () =>
      selectedIndustry === "All"
        ? CASE_STUDIES
        : CASE_STUDIES.filter((cs) => cs.industry === selectedIndustry),
    [selectedIndustry]
  );

  return (
    <div className="bg-background text-[#1D323A]">
      {/* Editorial Header Band */}
      <section
        data-nav-theme="light"
        className="bg-grad-ice relative overflow-hidden pt-32 pb-16 text-[#1D323A] sm:pt-40 sm:pb-20"
      >
        <div className="xweather-container relative z-10">
          <div className="pt-4 lg:pt-8">
            <SectionLabel>Case Studies</SectionLabel>
            <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <h1 className="font-heading max-w-3xl text-[2.35rem] font-light leading-[1.06] tracking-[-0.04em] text-[#1D323A] sm:text-[3.6rem]">
                Real Campaigns. Real Healthcare Brands. Real Results.
              </h1>
              <p className="max-w-md text-[15px] leading-relaxed text-ink-secondary">
                Behind every campaign is a business objective, a marketing
                challenge and a story worth communicating.
              </p>
            </div>

            {/* Industry Filter Chips */}
            <div
              role="tablist"
              aria-label="Filter case studies by industry"
              className="mt-10 flex flex-wrap gap-2"
            >
              {CASE_STUDY_INDUSTRIES.map((industry) => {
                const active = selectedIndustry === industry;
                const count =
                  industry === "All"
                    ? CASE_STUDIES.length
                    : CASE_STUDIES.filter((c) => c.industry === industry).length;
                return (
                  <button
                    key={industry}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedIndustry(industry)}
                    className={cn(
                      "cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-all duration-200",
                      active
                        ? "bg-teal-700 text-white shadow-sm"
                        : "glass-chip text-[#1D323A] hover:border-[#07A3B1] hover:text-teal-700"
                    )}
                  >
                    <span>{industry}</span>
                    <span
                      className={cn(
                        "ml-1.5 font-mono-tech text-[10px]",
                        active ? "text-ice-100" : "text-[#506C73]"
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 16 Case Studies Grid on Tinted Surface with Glass Cards */}
      <section
        data-nav-theme="light"
        className="bg-grad-mint-sky py-16 sm:py-24"
      >
        <div className="xweather-container">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionLabel>Documented Engagements</SectionLabel>
              <h2 className="font-heading mt-3 text-3xl font-light tracking-[-0.035em] text-[#1D323A] sm:text-4xl">
                Healthcare marketing case studies
              </h2>
            </div>
            <p className="font-mono-tech text-xs text-[#506C73]">
              Showing {filtered.length} of {CASE_STUDIES.length} case studies
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((cs) => {
              const img = getCardImage(cs);
              const firstTile =
                cs.results && cs.results.length > 0 && cs.disclaimer
                  ? cs.results[0]
                  : null;
              const servicesItem = cs.profile.find(
                (p) => p.label === "Services"
              );

              return (
                <Link
                  key={cs.slug}
                  href={`/case-studies/${cs.slug}`}
                  className="glass-card glass-card--interactive group flex h-full flex-col overflow-hidden p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="glass-chip px-3 py-1 font-mono-tech text-[11px] font-medium text-teal-700">
                      {cs.industry}
                    </span>
                    {cs.named && cs.brand && (
                      <span className="font-mono-tech text-[11px] font-medium text-[#506C73]">
                        {cs.brand}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 aspect-[16/10] overflow-hidden rounded-2xl bg-[#E5FFFF]">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <h3 className="font-heading mt-5 text-xl font-normal leading-snug tracking-[-0.02em] text-[#1D323A] transition-colors group-hover:text-teal-700">
                    {cs.title}
                  </h3>

                  {servicesItem && (
                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#506C73]">
                      {servicesItem.value}
                    </p>
                  )}

                  {firstTile && cs.disclaimer && (
                    <div className="mt-5 rounded-2xl border border-teal-700/15 bg-white/70 p-4">
                      <p className="font-heading text-2xl font-medium tracking-[-0.03em] text-teal-800">
                        {firstTile.value}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-[#1D323A]">
                        {firstTile.label}
                      </p>
                      <p className="mt-2 text-[10.5px] italic leading-snug text-[#506C73]">
                        {cs.disclaimer}
                      </p>
                    </div>
                  )}

                  <div className="mt-auto pt-5">
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-[#1D323A] transition-colors group-hover:text-teal-700">
                      <span>Read case study</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-teal-700/25 transition-all group-hover:border-teal-700 group-hover:bg-teal-700 group-hover:text-white">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio & CTA Strip */}
      <section
        data-nav-theme="light"
        className="border-t border-[#D9E2E0] bg-white py-20 sm:py-24"
      >
        <div className="xweather-container">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <SectionLabel>Creative Showcase</SectionLabel>
            </div>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center lg:col-span-8">
              <div className="max-w-xl">
                <h2 className="font-heading text-2xl font-light leading-snug tracking-[-0.025em] text-[#1D323A] sm:text-3xl">
                  Explore our website and social media portfolio.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#506C73]">
                  Browse clinic websites, doctor-led reels and healthcare brand
                  campaigns delivered across Singapore and Malaysia.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <TactileButton href="/portfolio" variant="primary" size="md">
                  View Our Portfolio ↗
                </TactileButton>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 hover:text-[#1D323A]"
                >
                  <span>Speak to Fiture Health</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
