"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HOME_INSIGHTS } from "@/data/home-data";
import { RESOURCES_ARTICLES } from "@/data/site-data";
import { TactileButton } from "@/components/ui/TactileButton";

export function InsightsTeaser() {
  const imageMap = new Map(RESOURCES_ARTICLES.map((a) => [a.slug, a]));

  return (
    <section
      id="healthcare-insights"
      data-nav-theme="light"
      className="bg-grad-ice relative overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 right-1/3 h-72 w-72 rounded-full bg-glass-teal/35 blur-[60px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-12 h-72 w-72 rounded-full bg-sky/45 blur-[60px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="gridora-eyebrow">{HOME_INSIGHTS.eyebrow}</span>
            <h2 className="font-heading mt-4 text-[2.15rem] font-medium leading-[1.08] tracking-[-0.03em] text-[#1D323A] sm:text-[2.75rem] lg:text-[3.25rem]">
              {HOME_INSIGHTS.heading}
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-ink-secondary sm:text-[17px]">
              {HOME_INSIGHTS.body}
            </p>
          </div>

          <div className="shrink-0">
            <TactileButton
              href={HOME_INSIGHTS.cta.href}
              variant="secondary"
              size="md"
            >
              {HOME_INSIGHTS.cta.label}
            </TactileButton>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {HOME_INSIGHTS.articles.map((article) => {
            const meta = imageMap.get(article.slug);
            return (
              <Link
                key={article.slug}
                href={`/resources/${article.slug}`}
                className="glass-card glass-card--interactive group flex h-full flex-col overflow-hidden"
              >
                {meta?.image && (
                  <div className="aspect-[16/10] w-full overflow-hidden bg-ice">
                    <img
                      src={meta.image}
                      alt={article.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-heading text-xl font-medium leading-[1.25] tracking-[-0.02em] text-teal-900 transition-colors group-hover:text-teal-700">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.6] text-ink-secondary">
                      {article.dek}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 group-hover:text-teal-900">
                    <span>Read article</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
