"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { PORTFOLIO_CASES } from "@/data/site-data";
import { TactileButton } from "@/components/ui/TactileButton";
import { LiquidTabGroup } from "@/components/ui/LiquidTabGroup";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { key: "all", label: "All clinics" },
  { key: "aesthetic", label: "Aesthetic & Skin" },
  { key: "specialist", label: "Specialist" },
  { key: "medical-group", label: "Medical Groups & Regional" },
] as const;

const CATEGORY_OPTIONS = CATEGORIES.map((cat) => ({
  value: cat.key,
  label: cat.label,
}));

const SPECIALTY_OFFERINGS = [
  {
    title: "Aesthetic & dermatology clinics",
    body: "Doctor-led reels, skin procedure education, and compliant search funnels for Singapore's most competitive clinic category.",
    href: "/clinics/aesthetic-clinic",
  },
  {
    title: "Orthopaedic & specialist practices",
    body: "Condition-led Medical SEO, GEO & AEO and calm clinical explainers designed for complex consultations and high patient trust.",
    href: "/clinics/orthopedic-clinic",
  },
  {
    title: "Dental, eye & paediatric clinics",
    body: "Local Google Maps Pack visibility, parent and caregiver education, and direct consultation booking journeys.",
    href: "/clinics/dental-clinic",
  },
  {
    title: "Multi-clinic groups & regional launches",
    body: "Unified brand governance, multilingual creative (EN, ZH, MS, ID), and branch-level attribution across SG & MY.",
    href: "/clinics/medical-groups",
  },
];

function XweatherLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono-tech inline-flex items-center gap-2 text-xs text-[#07A3B1]">
      <span className="h-1.5 w-1.5 shrink-0 bg-[#07A3B1]" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export function CaseStudiesExplorer() {
  const searchParams = useSearchParams();
  const initial = searchParams.get("category") || "all";
  const [selectedCategory, setSelectedCategory] = useState<string>(
    CATEGORIES.some((c) => c.key === initial) ? initial : "all"
  );
  const [categoryDir, setCategoryDir] = useState<"right" | "left" | "none">(
    "none"
  );
  const [activeCaseSlug, setActiveCaseSlug] = useState<string>(
    PORTFOLIO_CASES[0].slug
  );
  const [caseDir, setCaseDir] = useState<"down" | "up" | "none">("none");

  const switchCategory = (nextKey: string) => {
    if (nextKey === selectedCategory) return;
    const prevIdx = CATEGORIES.findIndex((c) => c.key === selectedCategory);
    const nextIdx = CATEGORIES.findIndex((c) => c.key === nextKey);
    setCategoryDir(nextIdx > prevIdx ? "right" : "left");
    setSelectedCategory(nextKey);
  };

  const filtered =
    selectedCategory === "all"
      ? PORTFOLIO_CASES
      : PORTFOLIO_CASES.filter((item) => item.filterKey === selectedCategory);

  useEffect(() => {
    const param = searchParams.get("category");
    if (param && CATEGORIES.some((c) => c.key === param)) {
      setSelectedCategory(param);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!filtered.some((c) => c.slug === activeCaseSlug) && filtered[0]) {
      setActiveCaseSlug(filtered[0].slug);
      setCaseDir("down");
    }
  }, [selectedCategory, filtered, activeCaseSlug]);

  const activeCase =
    filtered.find((c) => c.slug === activeCaseSlug) ?? filtered[0];

  const handleSelectCase = (slug: string) => {
    if (slug === activeCaseSlug) return;
    const prevIdx = filtered.findIndex((c) => c.slug === activeCaseSlug);
    const nextIdx = filtered.findIndex((c) => c.slug === slug);
    setCaseDir(nextIdx > prevIdx ? "down" : "up");
    setActiveCaseSlug(slug);
  };

  const featured = PORTFOLIO_CASES[0];

  return (
    <div className="bg-background text-[#1D323A]">
      {/* Bright Fiture Brand Xweather-Style Editorial Header Band */}
      <section
        data-nav-theme="light"
        className="relative overflow-hidden bg-gradient-to-br from-[#F9FDFC] via-[#EAF6F4] to-[#CBE8F3] pt-32 pb-16 text-[#1D323A] sm:pt-40 sm:pb-20"
      >
        <div className="xweather-container relative z-10">
          <div className="pt-4 lg:pt-8">
            <XweatherLabel>Clinic portfolio</XweatherLabel>
            <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <h1 className="font-heading max-w-3xl text-[2.35rem] font-light leading-[1.06] tracking-[-0.04em] text-[#1D323A] sm:text-[3.6rem]">
                Real Healthcare Brands. Real Marketing Challenges. Strategic
                Solutions.
              </h1>
              <p className="max-w-md text-[15px] leading-relaxed text-ink-secondary">
                Nine documented portfolio engagements across women&apos;s
                health, medical aesthetics, dermatology, mental health, and
                regional healthcare groups.
              </p>
            </div>

            <LiquidTabGroup
              variant="light"
              ariaLabel="Filter clinic case studies"
              className="mt-10"
              value={selectedCategory}
              onChange={(val) => switchCategory(val)}
              options={CATEGORY_OPTIONS}
            />
          </div>
        </div>
      </section>

      <div
        key={selectedCategory}
        className={cn(
          categoryDir === "right" && "workspace-smooth-right",
          categoryDir === "left" && "workspace-smooth-left"
        )}
      >
        {/* Featured Engagement Band — Clean borderless 2-col editorial split */}
        {selectedCategory === "all" && (
          <section
            data-nav-theme="light"
            className="bg-background pt-16 pb-8 sm:pt-24 sm:pb-12"
          >
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <div className="grid items-center gap-10 md:grid-cols-[1.05fr_0.95fr] md:gap-16">
                <div>
                  <XweatherLabel>
                    Featured engagement · {featured.segment}
                  </XweatherLabel>
                  <h2 className="font-heading mt-4 text-3xl font-light leading-[1.12] tracking-[-0.03em] text-[#1D323A] sm:text-[2.6rem]">
                    {featured.clinicName}
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-ink-secondary">
                    {featured.goal}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C7278]">
                    {featured.contextNote}
                  </p>

                  <Link
                    href={`/case-studies/${featured.slug}`}
                    className="group mt-7 inline-flex items-center gap-3 text-sm font-medium text-[#1D323A] transition-colors hover:text-[#07A3B1]"
                  >
                    <span>Inspect EZRA Clinic brief</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4E4E1] transition-all duration-200 group-hover:border-[#07A3B1] group-hover:bg-[#07A3B1] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                </div>

                <div className="mx-auto w-full max-w-[340px]">
                  <Link
                    href={`/case-studies/${featured.slug}`}
                    className="group block overflow-hidden rounded-[1.5rem] bg-[#E9F2F0] shadow-[0_24px_56px_-28px_rgba(7,123,136,0.22)]"
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden">
                      <img
                        src={featured.image}
                        alt={featured.clinicName}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================================================================
         * XWEATHER RENEWABLE ENERGY 1:1 INTERACTIVE 3-COLUMN LIFECYCLE SHOWCASE
         * ================================================================ */}
        <section data-nav-theme="light" className="bg-background py-16 sm:py-24">
          <div className="xweather-container">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <XweatherLabel>Interactive clinic index</XweatherLabel>
                <h2 className="font-heading mt-3 text-3xl font-light tracking-[-0.035em] text-[#1D323A] sm:text-4xl">
                  Select a clinic to inspect scope &amp; delivery.
                </h2>
              </div>
              <p className="font-mono-tech text-xs text-[#5C7278]">
                Showing {filtered.length} documented{" "}
                {filtered.length === 1 ? "clinic" : "clinics"}
              </p>
            </div>

            <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Column: Clickable Hairline Stage List */}
              <div className="border-t border-[#D9E2E0] lg:col-span-4">
                {filtered.map((cs, idx) => {
                  const isSelected = cs.slug === activeCase?.slug;
                  return (
                    <button
                      key={cs.slug}
                      type="button"
                      onClick={() => handleSelectCase(cs.slug)}
                      className={cn(
                        "group flex w-full cursor-pointer items-center justify-between gap-4 border-b border-[#D9E2E0] py-4 text-left transition-all duration-200",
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
                              "font-heading text-lg leading-tight tracking-[-0.02em]",
                              isSelected ? "font-medium" : "font-normal"
                            )}
                          >
                            {cs.clinicName}
                          </p>
                          <p className="mt-0.5 text-xs text-[#5C7278]">
                            {cs.segment}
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

              {/* Right 2 Columns: Split Detail Panel */}
              {activeCase && (
                <div
                  key={activeCase.slug}
                  className={cn(
                    "grid gap-6 md:grid-cols-2 lg:col-span-8",
                    caseDir === "down" && "blur-enter-down",
                    caseDir === "up" && "blur-enter-up"
                  )}
                >
                  <div className="flex flex-col justify-between">
                    <div className="overflow-hidden rounded-2xl bg-[#E9F2F0]">
                      <img
                        src={activeCase.image}
                        alt={activeCase.clinicName}
                        className="aspect-[16/11] w-full object-cover object-[center_18%]"
                      />
                    </div>

                    <div className="mt-6 divide-y divide-[#D9E2E0] border-t border-[#D9E2E0]">
                      <div className="py-4">
                        <p className="font-mono-tech text-xs text-[#07A3B1]">
                          Clinic segment
                        </p>
                        <p className="mt-1 text-sm font-medium text-[#1D323A]">
                          {activeCase.segment}
                        </p>
                      </div>
                      <div className="py-4">
                        <p className="font-mono-tech text-xs text-[#07A3B1]">
                          Challenge &amp; objective
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                          {activeCase.goal}
                        </p>
                      </div>
                      <div className="py-4">
                        <p className="font-mono-tech text-xs text-[#07A3B1]">
                          Clinical approach
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#5C7278]">
                          {activeCase.contextNote}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between rounded-2xl border border-[#C6E4E1] bg-gradient-to-br from-[#E7F6F3] via-[#D8F0EF] to-[#C2E3F0] p-7 text-[#1D323A] sm:p-8">
                    <div>
                      <p className="font-mono-tech text-xs font-medium text-[#07A3B1]">
                        Delivered scope
                      </p>
                      <h3 className="font-heading mt-2 text-2xl font-light tracking-[-0.03em] text-[#1D323A] sm:text-3xl">
                        {activeCase.clinicName}
                      </h3>

                      <ul className="mt-6 space-y-3 border-t border-[#07A3B1]/15 pt-6 text-sm text-[#1D323A]">
                        {activeCase.delivered.map((deliv) => (
                          <li key={deliv} className="flex items-start gap-2.5">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#07A3B1]" />
                            <span>{deliv}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7 rounded-xl bg-white/85 p-4">
                        <p className="text-xs font-semibold text-[#07A3B1]">
                          Singapore HCSA &amp; MOH compliance
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                          Every script, landing page, and paid campaign was
                          reviewed against MOH advertising guidelines prior to
                          publication.
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-col gap-3">
                      <TactileButton
                        href={`/case-studies/${activeCase.slug}`}
                        variant="primary"
                        size="md"
                        className="w-full"
                      >
                        Open full case brief
                      </TactileButton>
                      <Link
                        href="/contact"
                        className="inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-[#1D323A] transition-colors hover:text-[#07A3B1]"
                      >
                        <span>Plan a similar campaign for your clinic</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Bright 2x2 Unboxed Specialty Offering Grid (renewable_7.png) */}
      <section
        data-nav-theme="light"
        className="relative overflow-hidden bg-gradient-to-br from-[#E9F2F0] via-[#DCF1EE] to-[#CBE8F3] py-20 text-[#1D323A] sm:py-28"
      >
        <div className="xweather-container relative z-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <XweatherLabel>Healthcare sectors</XweatherLabel>
              <h2 className="font-heading mt-4 text-3xl font-light leading-[1.12] tracking-[-0.03em] text-[#1D323A]">
                Built strictly for regulated medical practices.
              </h2>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <TactileButton href="/contact" variant="primary" size="md">
                  Book a strategy session
                </TactileButton>
                <Link
                  href="/clinics"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#07A3B1] hover:text-[#1D323A]"
                >
                  <span>All specialties</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="grid gap-x-10 gap-y-2 border-t border-[#07A3B1]/20 sm:grid-cols-2 lg:col-span-8">
              {SPECIALTY_OFFERINGS.map((off) => (
                <Link
                  key={off.title}
                  href={off.href}
                  className="group flex flex-col justify-between border-b border-[#07A3B1]/20 py-7 transition-colors hover:border-[#07A3B1]"
                >
                  <div>
                    <h3 className="font-heading text-xl font-normal tracking-[-0.02em] text-[#1D323A] group-hover:text-[#07A3B1]">
                      {off.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {off.body}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#1D323A] group-hover:text-[#07A3B1]">
                    <span>Explore specialty</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#07A3B1]/30 transition-all group-hover:border-[#07A3B1] group-hover:bg-[#07A3B1] group-hover:text-white">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
