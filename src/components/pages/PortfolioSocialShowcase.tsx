"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PORTFOLIO_CASES } from "@/data/site-data";
import {
  PORTFOLIO_CONTENT_TYPES,
  PORTFOLIO_SPECIALTIES,
  PORTFOLIO_VIDEOS,
} from "@/data/portfolio-data";
import { ALL_BRAND_VIDEO_LIST } from "@/data/media-manifest";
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

export function PortfolioSocialShowcase() {
  const [contentType, setContentType] = useState("All");
  const [specialty, setSpecialty] = useState("All");

  // Support both #hash and ?brand=<slug> deep-linking from redirects
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const targetId =
      params.get("brand") ||
      (window.location.hash ? window.location.hash.slice(1) : "");
    if (!targetId) return;
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "auto", block: "center" });
    }
  }, []);

  const filteredBrandGroups = useMemo(() => {
    return ALL_BRAND_VIDEO_LIST.map((group) => {
      const clips = PORTFOLIO_VIDEOS.filter(
        (v) =>
          v.brandSlug === group.slug &&
          (contentType === "All" || v.contentType === contentType) &&
          (specialty === "All" || v.specialty === specialty)
      );
      return { ...group, filteredClips: clips };
    }).filter((g) => g.filteredClips.length > 0);
  }, [contentType, specialty]);

  return (
    <div className="bg-background text-[#1D323A]">
      {/* HERO */}
      <section
        data-nav-theme="light"
        className="bg-grad-ice pt-32 pb-16 sm:pt-40 sm:pb-20"
      >
        <div className="xweather-container">
          <SectionLabel>Social Media Portfolio</SectionLabel>
          <div className="mt-4 grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            <div>
              <h1 className="font-heading text-[2.35rem] font-light leading-[1.06] tracking-[-0.04em] text-[#1D323A] sm:text-[3.5rem]">
                Over 10,000 Creative Assets a Year. Never the Same Story Twice.
              </h1>
            </div>
            <div className="space-y-5 lg:max-w-md lg:justify-self-end">
              <p className="text-[15.5px] leading-relaxed text-ink-secondary">
                Explore the strategies, creative campaigns and verified
                performance behind our clients&apos; social media marketing.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <TactileButton href="/contact" variant="primary" size="md">
                  Discuss Your Social Media Strategy
                </TactileButton>
                <Link
                  href="/case-studies"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 hover:text-[#1D323A]"
                >
                  <span>Explore Our Case Studies</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PART A — 9 BRAND HOVER CARDS (exact old slugs as id for 308 redirects) */}
      <section
        data-nav-theme="light"
        className="bg-grad-mint-sky border-y border-[#CFE5E2] py-16 sm:py-24"
      >
        <div className="xweather-container">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionLabel>Featured Brand Engagements</SectionLabel>
              <h2 className="font-heading mt-3 text-3xl font-light tracking-[-0.03em] text-[#1D323A] sm:text-4xl">
                Real Campaigns. Real Healthcare Brands.
              </h2>
            </div>
            <p className="font-mono-tech text-xs text-[#506C73]">
              Hover or focus a card to read challenge &amp; scope
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_CASES.map((cs) => (
              <article
                key={cs.slug}
                id={cs.slug}
                tabIndex={0}
                className="glass-card glass-card--interactive group flex h-full scroll-mt-28 flex-col overflow-hidden p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07A3B1]"
              >
                <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-2xl bg-ice">
                  <img
                    src={cs.image}
                    alt={`${cs.clinicName} — ${cs.segment}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  {/* Exact BrandGuide dev-note hover overlay (#53B1CB 20% + #08506D 92% plate) */}
                  <div className="portfolio-hover-overlay absolute inset-0 flex items-end p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                    <div className="portfolio-hover-plate w-full rounded-2xl p-4 text-white">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-mint-cta">
                        The challenge
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-white/95">
                        {cs.goal}
                      </p>
                      <p className="mt-2.5 text-[11px] font-medium text-ice-100/90">
                        Scope of work: {cs.scopeOfWork}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-1 flex-col justify-between px-1">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[11px] text-teal-700">
                        {cs.segment}
                      </span>
                      {cs.logo && (
                        <img
                          src={cs.logo}
                          alt={cs.clinicName}
                          loading="lazy"
                          className="h-5 w-auto max-w-[90px] object-contain opacity-75"
                        />
                      )}
                    </div>
                    <h3 className="font-heading mt-1.5 text-xl font-medium tracking-[-0.02em] text-[#1D323A]">
                      {cs.clinicName}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#506C73]">
                      <strong className="font-medium text-[#1D323A]">
                        The challenge:{" "}
                      </strong>
                      {cs.goal}
                    </p>
                  </div>
                  <p className="mt-3 border-t border-teal-900/10 pt-3 text-[11.5px] font-medium text-teal-800">
                    Scope of work: {cs.scopeOfWork}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PART B — ALL PROCESSED DRIVE BRAND REELS (id="work-<brand-slug>", brand + chip only) */}
      <section data-nav-theme="light" className="bg-white py-16 sm:py-24">
        <div className="xweather-container">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <SectionLabel>Explore Our Work</SectionLabel>
              <h2 className="font-heading mt-3 text-3xl font-light tracking-[-0.03em] text-[#1D323A] sm:text-4xl">
                Client social media reels &amp; creative production
              </h2>
            </div>
            <p className="font-mono-tech text-xs text-[#506C73]">
              {filteredBrandGroups.length} healthcare brands shown
            </p>
          </div>

          {/* Filters: Content Type & Medical Specialty */}
          <div className="mt-8 space-y-4 border-y border-[#E3ECEA] py-5">
            <div>
              <p className="font-mono-tech mb-2 text-[11px] text-[#506C73]">
                Filter by Content Type
              </p>
              <div className="flex flex-wrap gap-2">
                {PORTFOLIO_CONTENT_TYPES.map((ct) => {
                  const active = contentType === ct;
                  return (
                    <button
                      key={ct}
                      type="button"
                      onClick={() => setContentType(ct)}
                      className={cn(
                        "cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                        active
                          ? "bg-teal-700 text-white"
                          : "border border-[#CFE5E2] bg-background text-[#1D323A] hover:border-[#07A3B1]"
                      )}
                    >
                      {ct}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="font-mono-tech mb-2 text-[11px] text-[#506C73]">
                Filter by Medical Specialty
              </p>
              <div className="flex flex-wrap gap-2">
                {PORTFOLIO_SPECIALTIES.map((sp) => {
                  const active = specialty === sp;
                  return (
                    <button
                      key={sp}
                      type="button"
                      onClick={() => setSpecialty(sp)}
                      className={cn(
                        "cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                        active
                          ? "bg-teal-700 text-white"
                          : "border border-[#CFE5E2] bg-background text-[#1D323A] hover:border-[#07A3B1]"
                      )}
                    >
                      {sp}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Brand Video Groups */}
          <div className="mt-12 space-y-14">
            {filteredBrandGroups.map((group) => (
              <div
                key={group.slug}
                id={`work-${group.slug}`}
                className="scroll-mt-28 border-b border-[#E3ECEA] pb-12 last:border-b-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-heading text-2xl font-medium tracking-[-0.02em] text-[#1D323A]">
                    {group.brand}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-ice px-3 py-1 text-xs font-medium text-teal-800">
                      {group.filteredClips[0]?.contentType}
                    </span>
                    <span className="rounded-full border border-[#CFE5E2] px-3 py-1 text-xs font-medium text-[#506C73]">
                      {group.filteredClips[0]?.specialty}
                    </span>
                  </div>
                </div>

                <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {group.filteredClips.map((clip, cIdx) => (
                    <div
                      key={clip.id}
                      className="overflow-hidden rounded-3xl border border-[#CFE5E2] bg-teal-950 shadow-sm"
                    >
                      <video
                        src={clip.src}
                        poster={clip.poster}
                        muted
                        playsInline
                        loop
                        controls
                        preload="none"
                        aria-label={`${clip.brand} — ${clip.contentType} ${cIdx + 1}`}
                        className="aspect-[9/14] w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {filteredBrandGroups.length === 0 && (
              <div className="rounded-3xl border border-[#CFE5E2] bg-background p-10 text-center">
                <p className="text-sm text-[#506C73]">
                  No campaigns match that filter combination.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setContentType("All");
                    setSpecialty("All");
                  }}
                  className="mt-4 cursor-pointer rounded-full bg-teal-700 px-5 py-2 text-xs font-medium text-white hover:bg-teal-800"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
