"use client";

import React from "react";
import { HOME_IMPACT_NUMBERS } from "@/data/home-data";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function ImpactNumbersSection() {
  return (
    <section
      id="impact-numbers"
      data-nav-theme="light"
      className="bg-grad-mint-sky relative overflow-hidden py-20 text-[#1D323A] sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-ice/60 blur-[60px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-glass-teal/40 blur-[60px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="gridora-eyebrow text-teal-800">
            {HOME_IMPACT_NUMBERS.eyebrow}
          </span>
          <h2 className="font-heading mt-4 text-[2.15rem] font-medium leading-[1.08] tracking-[-0.03em] text-[#1D323A] sm:text-[2.75rem] lg:text-[3.25rem]">
            {HOME_IMPACT_NUMBERS.heading}
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_IMPACT_NUMBERS.stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card glass-card--interactive flex h-full flex-col justify-between p-6 sm:p-7"
            >
              <p className="font-heading tabular-nums text-4xl font-semibold tracking-[-0.035em] text-teal-900 sm:text-[3rem]">
                <AnimatedCounter
                  target={stat.numericTarget}
                  suffix={stat.suffix}
                />
              </p>
              <p className="mt-3 text-[15px] font-medium leading-snug text-teal-900">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 max-w-3xl space-y-3">
          <p className="text-base leading-[1.65] text-ink-secondary sm:text-[17px]">
            {HOME_IMPACT_NUMBERS.body}
          </p>
          <p className="font-heading text-lg font-medium tracking-[-0.015em] text-teal-900 sm:text-xl">
            {HOME_IMPACT_NUMBERS.tagline}
          </p>
        </div>
      </div>
    </section>
  );
}
