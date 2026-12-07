"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUp } from "lucide-react";
import { FAQ_ITEMS } from "@/data/site-data";
import { HOME_FAQ } from "@/data/home-data";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      data-nav-theme="light"
      className="bg-white py-24 sm:py-32"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          {/* Left Sticky Intro */}
          <div className="lg:sticky lg:top-28">
            <span className="gridora-eyebrow">{HOME_FAQ.eyebrow}</span>

            <h2 className="font-heading mt-4 text-[2.15rem] font-medium leading-[1.08] tracking-[-0.03em] text-[#1D323A] sm:text-[2.75rem] lg:text-[3.15rem]">
              {HOME_FAQ.heading}
            </h2>

            <Link
              href="/contact"
              className="group mt-7 inline-flex items-center gap-2 text-[15px] font-medium text-teal-800 transition-colors hover:text-teal-700"
            >
              <span>Let&apos;s Strategise Your Growth ↗</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Right Solid Accordion Cards (readability) */}
          <div className="flex flex-col gap-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-3xl border border-[#D5E6E3] bg-background transition-colors duration-300 hover:bg-[#E7EEEC]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-start gap-5 px-6 py-7 text-left sm:px-7 sm:py-8"
                  >
                    <span className="mt-1 shrink-0">
                      <ArrowUp
                        strokeWidth={1.6}
                        className={cn(
                          "h-6 w-6 transition-transform duration-300 ease-out",
                          isOpen
                            ? "rotate-0 text-teal-700"
                            : "rotate-180 text-teal-900"
                        )}
                      />
                    </span>
                    <span className="font-heading text-lg font-medium leading-[1.35] tracking-[-0.015em] text-teal-900 sm:text-[1.35rem]">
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
                      <p className="pr-6 pb-7 pl-[4.25rem] text-[15.5px] leading-[1.65] text-ink-secondary sm:pr-12 sm:pb-8 sm:pl-[4.5rem] sm:text-base">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
