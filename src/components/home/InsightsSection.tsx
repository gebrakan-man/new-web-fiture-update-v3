"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  PORTFOLIO_CASES,
  TESTIMONIALS,
  VERIFIED_PERFORMANCE_METRICS,
} from "@/data/site-data";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function InsightsSection() {
  const [testimonialPage, setTestimonialPage] = useState<0 | 1>(0);
  const [testimonialDir, setTestimonialDir] = useState<
    "right" | "left" | "none"
  >("none");
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const scope = sectionRef.current;
    if (!scope) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".gsap-insight-kpi", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gsap-insight-kpi-grid",
          start: "top 84%",
          once: true,
        },
      });

      gsap.from(".gsap-case-card", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gsap-case-grid",
          start: "top 84%",
          once: true,
        },
      });
    }, scope);

    return () => ctx.revert();
  }, []);

  const switchTestimonialPage = (nextPage: 0 | 1) => {
    if (nextPage === testimonialPage) return;
    setTestimonialDir(nextPage > testimonialPage ? "right" : "left");
    setTestimonialPage(nextPage);
  };

  const featuredTestimonial = TESTIMONIALS[0];
  const testimonialPages = [
    TESTIMONIALS.slice(1, 3),
    TESTIMONIALS.slice(3, 5),
  ] as const;

  const highlightedCases = PORTFOLIO_CASES.slice(0, 4);

  return (
    <section
      ref={sectionRef}
      id="insights"
      data-nav-theme="light"
      className="bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="gridora-eyebrow">Our impact in numbers</span>
          <h2 className="font-heading mt-4 text-[2.15rem] font-medium leading-[1.08] tracking-[-0.03em] text-[#1D323A] sm:text-[2.75rem] lg:text-[3.25rem]">
            A Decade of Healthcare Marketing. Driven by Business Growth.
          </h2>
          <p className="mt-4 text-base leading-[1.6] text-[#5C7278] sm:text-[17px]">
            We measure our success beyond likes, views and content deliverables.
            Beyond Content. Beyond Engagement. Focused on Growth.
          </p>
        </div>

        {/* 4-Column Animated KPI Grid */}
        <div className="gsap-insight-kpi-grid mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {VERIFIED_PERFORMANCE_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="gsap-insight-kpi border-t border-[#D9E2E0] pt-6"
            >
              <p className="font-heading tabular-nums text-5xl font-semibold tracking-[-0.035em] text-[#062830] sm:text-[3.5rem]">
                <AnimatedCounter
                  target={metric.numericTarget}
                  suffix={metric.suffix}
                />
              </p>
              <p className="mt-3 text-base font-semibold text-[#062830]">
                {metric.label}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#506C73]">
                {metric.detail}
              </p>
              <p className="font-mono-tech mt-2.5 text-[13px] font-medium text-[#0A7B88]">
                {metric.period} · {metric.source}
              </p>
            </div>
          ))}
        </div>

        {/* Gridora Asymmetric Testimonial Layout — Bright Fiture Brand Mint-Sky Featured Card */}
        <div className="mt-16 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
          <article className="relative flex min-h-[25rem] flex-col justify-between overflow-hidden rounded-[2rem] border border-[#C6E4E1] bg-gradient-to-br from-[#E4F5F2] via-[#D6EFF2] to-[#BCE0EE] p-8 text-[#1D323A] sm:p-10">
            <div className="relative z-10">
              <svg
                width="36"
                height="28"
                viewBox="0 0 36 28"
                fill="none"
                aria-hidden="true"
                className="text-[#07A3B1]"
              >
                <path
                  d="M14.5 14H7.5V9.5C7.5 6.8 9.2 5 12 4.5L13.5 4.2V1H11.5C6.2 1.8 3 5.5 3 11.2V25H14.5V14ZM33 14H26V9.5C26 6.8 27.7 5 30.5 4.5L32 4.2V1H30C24.7 1.8 21.5 5.5 21.5 11.2V25H33V14Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>

              <blockquote className="font-heading mt-7 text-pretty text-[1.3rem] font-normal leading-[1.45] tracking-[-0.02em] text-[#1D323A] sm:text-[1.6rem]">
                &ldquo;{featuredTestimonial.quote}&rdquo;
              </blockquote>
            </div>

            <div className="relative z-10 mt-8 flex items-center justify-between gap-4 border-t border-[#07A3B1]/15 pt-6">
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#07A3B1] text-xs font-semibold text-white">
                  {featuredTestimonial.initials}
                </span>
                <div>
                  <p className="text-[15px] font-medium text-[#1D323A]">
                    {featuredTestimonial.author}
                  </p>
                  <p className="text-[13.5px] text-[#3F3F3F]">
                    {featuredTestimonial.role}, {featuredTestimonial.clinic}
                  </p>
                </div>
              </div>

              <Link
                href="/case-studies/ezra-clinic"
                className="hidden items-center gap-1.5 text-sm font-medium text-[#07A3B1] transition-colors hover:text-[#1D323A] sm:inline-flex"
              >
                <span>EZRA case study</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </article>

          {/* Right Column: 2 Stacked Light Cards (height locked across both pages so switcher never shifts) */}
          <div className="grid">
            {testimonialPages.map((pair, pageIdx) => {
              const isActive = testimonialPage === pageIdx;
              return (
                <div
                  key={pageIdx}
                  aria-hidden={!isActive}
                  className={cn(
                    "col-start-1 row-start-1 flex flex-col gap-4",
                    isActive
                      ? cn(
                          "visible",
                          testimonialDir === "right" && "workspace-enter-right",
                          testimonialDir === "left" && "workspace-enter-left"
                        )
                      : "invisible pointer-events-none select-none"
                  )}
                >
                  {pair.map((item) => (
                    <article
                      key={item.id}
                      className="flex flex-1 flex-col justify-between rounded-[2rem] bg-[#F7F8F7] p-7 text-[#062830] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EFF4F3] sm:p-8"
                    >
                      <p className="text-[15.5px] leading-[1.6] text-[#324E55] sm:text-base">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                      <div className="mt-6 flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D7EFE9] text-xs font-semibold text-[#064E59]">
                          {item.initials}
                        </span>
                        <div>
                          <p className="text-[15px] font-medium text-[#062830]">
                            {item.author}
                          </p>
                          <p className="text-[13.5px] text-[#506C73]">
                            {item.role}, {item.clinic}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        {/* Steady Testimonial Switcher Bar */}
        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          <span className="text-sm text-[#506C73]">
            Verified client voices from Singapore clinics &amp; pharma
          </span>
          <div className="inline-flex items-center gap-2">
            {([0, 1] as const).map((idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => switchTestimonialPage(idx)}
                className={cn(
                  "cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 active:scale-[0.97]",
                  testimonialPage === idx
                    ? "bg-[#062830] text-white shadow-sm"
                    : "bg-[#EFF3F2] text-[#506C73] hover:-translate-y-0.5 hover:bg-[#D7EFE9] hover:text-[#062830] hover:shadow-sm"
                )}
              >
                {idx === 0 ? "Clinicians" : "More partners"}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Clinic Portfolio Grid */}
        <div id="work" className="mt-20 border-t border-[#D9E2E0] pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="gridora-eyebrow">Our portfolio</span>
              <h3 className="font-heading mt-3 text-2xl font-medium tracking-[-0.025em] text-[#1D323A] sm:text-3xl">
                Real Healthcare Brands. Real Marketing Challenges. Strategic Solutions.
              </h3>
            </div>
            <Link
              href="/case-studies"
              className="group inline-flex items-center gap-2 text-[15px] font-medium text-[#064E59] transition-colors hover:text-[#0A7B88]"
            >
              <span>Explore all 9 case studies</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="gsap-case-grid mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {highlightedCases.map((cs) => (
              <Link
                key={cs.slug}
                href={`/case-studies/${cs.slug}`}
                className="gsap-case-card group flex flex-col transition-transform duration-300 ease-out hover:-translate-y-1.5"
              >
                <div className="aspect-[4/3.6] w-full overflow-hidden rounded-[1.25rem] bg-[#EFF3F2] transition-shadow duration-300 ease-out group-hover:shadow-[0_24px_48px_-24px_rgba(6,40,48,0.24)]">
                  <img
                    src={cs.image}
                    alt={cs.clinicName}
                    className="h-full w-full object-cover object-[center_18%] transition-transform duration-600 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-5 flex flex-1 flex-col justify-between">
                  <div>
                    <p className="font-mono-tech text-[13px] font-medium text-[#506C73]">
                      {cs.segment}
                    </p>
                    <h4 className="font-heading mt-1.5 text-xl font-semibold leading-[1.2] tracking-[-0.02em] text-[#062830] transition-colors duration-200 group-hover:text-[#0A7B88]">
                      {cs.clinicName}
                    </h4>
                    <p className="mt-2 line-clamp-3 text-[15px] leading-[1.55] text-[#506C73]">
                      {cs.goal}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cs.delivered.slice(0, 2).map((service) => (
                      <span
                        key={service}
                        className="inline-flex items-center rounded-full bg-[#EFF3F2] px-3 py-1 text-xs leading-snug font-medium text-[#324E55]"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
