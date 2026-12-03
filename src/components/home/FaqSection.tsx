"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUp } from "lucide-react";
import { FAQ_ITEMS } from "@/data/site-data";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      data-nav-theme="light"
      className="bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Peppermint 2-column split FAQ */}
        <div className="grid items-start gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          {/* Left Sticky Intro */}
          <div className="lg:sticky lg:top-28">
            <span className="gridora-eyebrow">Frequently asked questions</span>

            <h2 className="font-heading mt-4 text-[2.15rem] font-medium leading-[1.08] tracking-[-0.03em] text-[#1D323A] sm:text-[2.75rem] lg:text-[3.15rem]">
              Frequently asked questions.
            </h2>

            <p className="mt-5 max-w-sm text-base leading-[1.6] text-[#5C7278] sm:text-[17px]">
              Clear answers on healthcare marketing in Singapore, AI search
              (SEO, GEO &amp; AEO), B2B &amp; B2C pharmaceutical campaigns, and
              regulatory care.
            </p>

            <Link
              href="/#get-started"
              className="group mt-7 inline-flex items-center gap-2 text-[15px] font-medium text-[#064E59] transition-colors hover:text-[#0A7B88]"
            >
              <span>Talk to a healthcare strategist</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Right Accordion Cards */}
          <div className="flex flex-col gap-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-[1.25rem] bg-[#F2F5F4] transition-colors duration-300 hover:bg-[#E7EEEC]"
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
                            ? "rotate-0 text-[#0A7B88]"
                            : "rotate-180 text-[#062830]"
                        )}
                      />
                    </span>
                    <span className="font-heading text-lg font-medium leading-[1.35] tracking-[-0.015em] text-[#062830] sm:text-[1.35rem]">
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
                      <p className="pr-6 pb-7 pl-[4.25rem] text-[15.5px] leading-[1.65] text-[#324E55] sm:pr-12 sm:pb-8 sm:pl-[4.5rem] sm:text-base">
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
