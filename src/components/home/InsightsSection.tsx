"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_CASES, TESTIMONIALS } from "@/data/site-data";
import { HOME_PORTFOLIO } from "@/data/home-data";
import { TactileButton } from "@/components/ui/TactileButton";

gsap.registerPlugin(ScrollTrigger);

export function InsightsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const scope = sectionRef.current;
    if (!scope) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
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

  const highlightedCases = PORTFOLIO_CASES.slice(0, 4);

  return (
    <section
      ref={sectionRef}
      id="insights"
      data-nav-theme="light"
      className="bg-grad-ice relative overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-glass-teal/35 blur-[60px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-10 h-72 w-72 rounded-full bg-sky/45 blur-[60px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 3 Verified Doctor Testimonials (verbatim from copy/02 lines 264-270) */}
        <div>
          <span className="gridora-eyebrow">Testimonials</span>
          <h2 className="font-heading mt-3 text-[2.15rem] font-medium leading-[1.08] tracking-[-0.03em] text-[#1D323A] sm:text-[2.75rem]">
            What Our Clients Say
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <article
                key={item.id}
                className={`glass-card glass-card--interactive flex h-full flex-col justify-between p-7 sm:p-8 ${
                  idx === 0 ? "bg-grad-mint-sky" : ""
                }`}
              >
                <div>
                  <svg
                    width="32"
                    height="24"
                    viewBox="0 0 36 28"
                    fill="none"
                    aria-hidden="true"
                    className="text-teal-700"
                  >
                    <path
                      d="M14.5 14H7.5V9.5C7.5 6.8 9.2 5 12 4.5L13.5 4.2V1H11.5C6.2 1.8 3 5.5 3 11.2V25H14.5V14ZM33 14H26V9.5C26 6.8 27.7 5 30.5 4.5L32 4.2V1H30C24.7 1.8 21.5 5.5 21.5 11.2V25H33V14Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <blockquote className="mt-5 text-[16px] leading-[1.6] text-[#1D323A]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-7 flex items-center gap-3 border-t border-teal-900/10 pt-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-700 text-xs font-semibold text-white">
                    {item.initials}
                  </span>
                  <div>
                    <p className="text-[15px] font-medium text-teal-900">
                      {item.author}
                    </p>
                    <p className="text-[13.5px] text-ink-secondary">
                      {item.role ? `${item.role}, ${item.clinic}` : item.clinic}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* [09] Our Portfolio */}
        <div id="work" className="mt-20 border-t border-teal-900/10 pt-16">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="gridora-eyebrow">{HOME_PORTFOLIO.eyebrow}</span>
              <h2 className="font-heading mt-3 text-[2rem] font-medium leading-[1.1] tracking-[-0.025em] text-[#1D323A] sm:text-[2.6rem]">
                {HOME_PORTFOLIO.heading}
              </h2>
              <div className="mt-4 space-y-2.5 text-[15.5px] leading-[1.65] text-ink-secondary">
                {HOME_PORTFOLIO.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            <div className="shrink-0">
              <TactileButton
                href={HOME_PORTFOLIO.cta.href}
                variant="primary"
                size="md"
              >
                {HOME_PORTFOLIO.cta.label}
              </TactileButton>
            </div>
          </div>

          {/* 7 Portfolio Categories */}
          <div className="mt-8 flex flex-wrap gap-2">
            {HOME_PORTFOLIO.categories.map((cat) => (
              <Link
                key={cat}
                href="/portfolio"
                className="glass-chip px-3.5 py-1.5 text-xs font-medium text-teal-900 transition-colors hover:bg-white/80 sm:text-[13px]"
              >
                {cat}
              </Link>
            ))}
          </div>

          <div className="gsap-case-grid mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {highlightedCases.map((cs) => (
              <Link
                key={cs.slug}
                href={`/portfolio/social-media-marketing#${cs.slug}`}
                className="gsap-case-card group flex flex-col transition-transform duration-300 ease-out hover:-translate-y-1.5"
              >
                <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-3xl bg-ice transition-shadow duration-300 ease-out group-hover:shadow-[0_24px_48px_-24px_rgba(7,72,82,0.28)]">
                  <img
                    src={cs.image}
                    alt={`${cs.clinicName} — ${cs.segment}`}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="portfolio-hover-overlay absolute inset-0 flex items-end p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <div className="portfolio-hover-plate w-full rounded-2xl p-4 text-white">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-mint-cta">
                        The challenge
                      </p>
                      <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-white/95">
                        {cs.goal}
                      </p>
                      <p className="mt-2.5 text-[10.5px] font-medium text-ice-100/90">
                        Scope of work: {cs.scopeOfWork}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="font-mono-tech text-[11px] text-teal-700">
                    {cs.segment}
                  </p>
                  <h3 className="font-heading mt-1 text-xl font-medium tracking-[-0.02em] text-[#1D323A] transition-colors group-hover:text-teal-700">
                    {cs.clinicName}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
