"use client";

import React, { useEffect, useRef, useState } from "react";
import { ONBOARDING_STEPS } from "@/data/site-data";
import { HOME_APPROACH } from "@/data/home-data";
import { cn } from "@/lib/utils";

export function HowItWorksSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [lineProgress, setLineProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  // Frame-by-frame scroll-linked vertical timeline progress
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-1/4 h-80 w-80 rounded-full bg-glass-teal/35 blur-[60px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 left-12 h-72 w-72 rounded-full bg-sky/45 blur-[60px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="gridora-eyebrow">{HOME_APPROACH.eyebrow}</span>
          <h2 className="font-heading mt-4 text-[2.15rem] font-medium leading-[1.08] tracking-[-0.03em] text-[#1D323A] sm:text-[2.75rem] lg:text-[3.25rem]">
            {HOME_APPROACH.heading}
          </h2>
          <p className="mt-5 text-base leading-[1.6] text-ink-secondary sm:text-[17px]">
            {HOME_APPROACH.intro}
          </p>
        </div>

        {/* 5 Strategic Discovery Questions in a Glass Panel */}
        <div className="glass-card mx-auto mt-10 max-w-4xl p-6 sm:p-8">
          <ul className="grid gap-3 sm:grid-cols-2">
            {HOME_APPROACH.questions.map((question, idx) => (
              <li
                key={question}
                className={cn(
                  "flex items-start gap-3 rounded-2xl bg-white/70 px-4 py-3.5 text-[15px] leading-snug text-teal-900",
                  idx === HOME_APPROACH.questions.length - 1 && "sm:col-span-2"
                )}
              >
                <span className="font-mono-tech mt-0.5 text-xs font-semibold text-teal-700">
                  0{idx + 1}
                </span>
                <span>{question}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Alternating Vertical Progress Spine (4 steps verbatim) */}
        <div
          ref={timelineRef}
          className="relative mx-auto mt-16 max-w-5xl space-y-10 sm:mt-20 sm:space-y-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-12 bottom-12 left-6 w-px bg-[#D9E2E0] md:left-1/2 md:-translate-x-1/2"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-12 bottom-12 left-6 w-[2px] -translate-x-[0.5px] origin-top rounded-full bg-[#0A7B88] will-change-transform md:left-1/2 md:-translate-x-1/2"
            style={{ transform: `scaleY(${lineProgress})` }}
          />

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
                      <h3 className="text-xl font-semibold tracking-[-0.015em] text-teal-900">
                        {step.phase}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-[1.6] text-ink-secondary sm:text-base">
                        {step.body}
                      </p>
                    </div>
                  ) : (
                    <p
                      className={cn(
                        "font-heading text-3xl font-light tracking-[-0.03em] transition-[color,opacity,filter] duration-700 ease-out lg:text-4xl",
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

                <div
                  className={isLeft ? "hidden md:order-3 md:block" : "md:order-3"}
                >
                  {isLeft ? (
                    <p
                      className={cn(
                        "font-heading text-3xl font-light tracking-[-0.03em] transition-[color,opacity,filter] duration-700 ease-out lg:text-4xl",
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
                      <h3 className="text-xl font-semibold tracking-[-0.015em] text-teal-900">
                        {step.phase}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-[1.6] text-ink-secondary sm:text-base">
                        {step.body}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Closing Line */}
        <p className="font-heading mt-16 text-center text-xl font-medium tracking-[-0.02em] text-teal-900 sm:text-2xl">
          {HOME_APPROACH.closingLine}
        </p>
      </div>
    </section>
  );
}
