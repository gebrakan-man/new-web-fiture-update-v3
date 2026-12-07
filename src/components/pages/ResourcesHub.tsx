"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { ArrowRight, ArrowUpRight, Clock, Play, X } from "lucide-react";
import {
  RESOURCES_ARTICLES,
  type ResourceArticle,
} from "@/data/site-data";
import { HOMEPAGE_REEL_CLIPS } from "@/data/portfolio-data";
import { useVideoModal } from "@/components/providers/VideoModalProvider";
import { TactileButton } from "@/components/ui/TactileButton";
import { LiquidTabGroup } from "@/components/ui/LiquidTabGroup";
import { cn } from "@/lib/utils";

const TOPICS = [
  "All",
  "Clinic Growth",
  "SEO, GEO & AEO",
  "Healthcare & Pharma",
];

function XweatherLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono-tech inline-flex items-center gap-2 text-xs text-[#07A3B1]">
      <span className="h-1.5 w-1.5 shrink-0 bg-[#07A3B1]" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export function ResourcesHub() {
  const [topic, setTopic] = useState("All");
  const [topicDir, setTopicDir] = useState<"right" | "left" | "none">("none");
  const [reading, setReading] = useState<ResourceArticle | null>(null);
  const { openVideo } = useVideoModal();

  const switchTopic = (nextTopic: string) => {
    if (nextTopic === topic) return;
    const prevIdx = TOPICS.indexOf(topic);
    const nextIdx = TOPICS.indexOf(nextTopic);
    setTopicDir(nextIdx > prevIdx ? "right" : "left");
    setTopic(nextTopic);
  };

  useEffect(() => {
    if (!reading) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setReading(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [reading]);

  const filtered =
    topic === "All"
      ? RESOURCES_ARTICLES
      : RESOURCES_ARTICLES.filter((r) => r.category === topic);

  const featuredStudy = RESOURCES_ARTICLES[0];
  const featuredFilm = HOMEPAGE_REEL_CLIPS[0];

  return (
    <div className="bg-background pt-[var(--header-height)] text-[#1D323A]">
      {/* ================================================================
       * BAND 1: 100% XWEATHER AUTOMOTIVE HERO (Light Canvas + Wide Visual Photo)
       * ================================================================ */}
      <section
        data-nav-theme="light"
        className="bg-background pt-14 pb-16 sm:pt-20 sm:pb-24"
      >
        <div className="xweather-container">
          <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            <div>
              <XweatherLabel>Insights</XweatherLabel>
              <h1 className="font-heading mt-4 text-[2.45rem] font-light leading-[1.06] tracking-[-0.04em] text-[#1D323A] sm:text-[3.65rem] 2xl:text-[4.35rem]">
                Stay Informed. Stay Ahead.
              </h1>
            </div>

            <div className="space-y-5 lg:max-w-md lg:justify-self-end">
              <p className="text-[15.5px] leading-relaxed text-ink-secondary">
                Insights, guides and updates on healthcare marketing, compliance
                and digital growth in Singapore.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <TactileButton
                  href={`/resources/${featuredStudy.slug}`}
                  variant="primary"
                  size="md"
                >
                  Read featured brief
                </TactileButton>
                <button
                  type="button"
                  onClick={() => setReading(featuredStudy)}
                  className="group inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#07A3B1] hover:text-[#1D323A]"
                >
                  <span>Quick preview</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>

          {/* Wide Container-Aligned Edge-Rounded Editorial Clinic Photograph */}
          <div className="mt-12 overflow-hidden rounded-xl bg-[#E9F2F0] sm:mt-16">
            <img
              src="/images/resources/resources-hero-dark.jpg"
              alt="Modern Singapore specialist medical clinic architecture"
              className="aspect-[16/8] w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 2: XWEATHER EDITORIAL VISUAL SPLIT FEATURE
       * ================================================================ */}
      <section data-nav-theme="light" className="bg-background pb-20 sm:pb-28">
        <div className="xweather-container">
          <div className="grid items-center gap-10 border-t border-[#D9E2E0] pt-16 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <XweatherLabel>Featured report</XweatherLabel>
              <h2 className="font-heading mt-4 text-3xl font-light leading-[1.12] tracking-[-0.035em] text-[#1D323A] sm:text-[2.55rem]">
                {featuredStudy.title}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#5C7278]">
                {featuredStudy.excerpt}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <TactileButton
                  href={`/resources/${featuredStudy.slug}`}
                  variant="primary"
                  size="md"
                >
                  Open full article
                </TactileButton>
                <button
                  type="button"
                  onClick={() => setReading(featuredStudy)}
                  className="cursor-pointer text-sm font-medium text-[#07A3B1] hover:text-[#1D323A]"
                >
                  Read brief popup →
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-xl bg-[#E9F2F0]">
                <img
                  src="/images/resources/resources-studio-film.jpg"
                  alt="Behind-the-scenes doctor-led clinical film shoot in Singapore"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 3: BRIGHT FITURE BRAND VIDEO SPOTLIGHT (1/3 + 2/3 Xweather Split)
       * ================================================================ */}
      <section
        data-nav-theme="light"
        className="relative overflow-hidden bg-gradient-to-br from-[#E9F2F0] via-[#DCF1EE] to-[#CBE8F3] py-20 text-[#1D323A] sm:py-28"
      >
        <div className="xweather-container relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <XweatherLabel>Clinical film spotlight</XweatherLabel>
              <h2 className="font-heading mt-4 text-3xl font-light leading-[1.12] tracking-[-0.03em] text-[#1D323A] sm:text-4xl">
                See how doctor-led films build trust before the consult.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                Watch a real Fiture Health clinic film produced in Singapore —
                scripted for clarity, calm pacing, and full HCSA compliance.
              </p>
              <div className="mt-7">
                <TactileButton
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={() =>
                    openVideo({
                      title: `${featuredFilm.brand} — ${featuredFilm.contentType}`,
                      brand: featuredFilm.brand,
                      contentType: featuredFilm.contentType,
                      src: featuredFilm.src,
                      poster: featuredFilm.poster,
                    })
                  }
                >
                  Watch client film
                </TactileButton>
              </div>
            </div>

            <div className="lg:col-span-8">
              <button
                type="button"
                onClick={() =>
                  openVideo({
                    title: `${featuredFilm.brand} — ${featuredFilm.contentType}`,
                    brand: featuredFilm.brand,
                    contentType: featuredFilm.contentType,
                    src: featuredFilm.src,
                    poster: featuredFilm.poster,
                  })
                }
                className="group relative block w-full cursor-pointer overflow-hidden rounded-xl bg-[#E9F2F0] text-left"
              >
                <img
                  src={featuredFilm.poster}
                  alt={`${featuredFilm.brand} — ${featuredFilm.contentType}`}
                  className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-950/80 via-teal-950/15 to-transparent" />
                <span className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-teal-950/55 text-white backdrop-blur-md shadow-2xl transition-all duration-300 group-hover:scale-110 group-hover:border-[#8FD6C6] group-hover:bg-[#07A3B1]">
                  <Play className="ml-0.5 h-6 w-6 fill-current" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-mono-tech text-xs text-[#8FD6C6]">
                    {featuredFilm.contentType} · {featuredFilm.specialty}
                  </p>
                  <p className="font-heading mt-1 text-xl font-normal text-white sm:text-2xl">
                    {featuredFilm.brand}
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 4: XWEATHER RELATED RESOURCES GRID (Zero Card Boxes,
       * Clean Border-Bottom Hairline Items + Excerpt + Quick Brief & Full Page)
       * ================================================================ */}
      <section data-nav-theme="light" className="bg-white py-20 sm:py-28">
        <div className="xweather-container">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <XweatherLabel>Related resources</XweatherLabel>
              <h2 className="font-heading mt-3 text-3xl font-light tracking-[-0.035em] text-[#1D323A] sm:text-4xl">
                Clinical playbooks &amp; briefs
              </h2>
            </div>

            <LiquidTabGroup
              variant="light"
              ariaLabel="Filter resources by topic"
              value={topic}
              onChange={(val) => switchTopic(val)}
              options={TOPICS.map((t) => ({
                value: t,
                label: t,
              }))}
            />
          </div>

          <div
            key={topic}
            className={cn(
              "mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2",
              topicDir === "right" && "workspace-enter-right",
              topicDir === "left" && "workspace-enter-left"
            )}
          >
            {filtered.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col justify-between border-b border-[#D9E2E0] pb-8"
              >
                <div>
                  {/* Exact Xweather Top Meta Row (thin rectangular tag + right readTime) */}
                  <div className="mb-4 flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-[4px] border border-[#D4E4E1] bg-background px-2.5 py-0.5 font-mono-tech text-[#07A3B1]">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#5C7278]">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readTime}
                    </span>
                  </div>

                  {/* Clean 16:9 edge-rounded photo */}
                  <Link
                    href={`/resources/${article.slug}`}
                    className="block aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#E9F2F0]"
                  >
                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover transition-transform duration-600 ease-out group-hover:scale-[1.03]"
                    />
                  </Link>

                  {/* Crisp headline */}
                  <h3 className="font-heading mt-5 text-2xl font-light leading-[1.2] tracking-[-0.02em] text-[#1D323A] transition-colors group-hover:text-[#07A3B1]">
                    <Link href={`/resources/${article.slug}`}>
                      {article.title}
                    </Link>
                  </h3>

                  {/* Clear description excerpt before Read brief CTA */}
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[#5C7278]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setReading(article)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#07A3B1] transition-colors hover:text-[#1D323A]"
                  >
                    <span>Read brief</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  <Link
                    href={`/resources/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C7278] transition-colors hover:text-[#1D323A]"
                  >
                    <span>Open full guide</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Portaled Reader Modal */}
      {reading &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[200] flex items-center justify-center bg-teal-950/70 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            onClick={(e) => {
              if (e.target === e.currentTarget) setReading(null);
            }}
          >
            <article className="relative max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-[1.5rem] bg-white shadow-2xl">
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E6EEEC] bg-white/95 px-6 py-4 backdrop-blur-md">
                <span className="font-mono-tech text-xs text-[#07A3B1]">
                  {reading.category} · {reading.readTime}
                </span>
                <button
                  type="button"
                  onClick={() => setReading(null)}
                  aria-label="Close guide"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F2F5F4] text-[#1D323A] transition-colors hover:bg-[#E2ECEA]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <img
                  src={reading.image}
                  alt={reading.title}
                  className="aspect-[16/9] w-full rounded-xl object-cover"
                />
                <h2 className="font-heading mt-6 text-2xl font-normal leading-snug tracking-[-0.02em] text-[#1D323A]">
                  {reading.title}
                </h2>
                <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink-secondary">
                  {reading.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  <h3 className="font-heading pt-2 text-lg font-medium text-[#1D323A]">
                    Key takeaways for clinic teams
                  </h3>
                  <ul className="space-y-2 text-sm">
                    {reading.takeaways.map((t) => (
                      <li key={t} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#07A3B1]" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6EEEC] pt-5">
                  <Link
                    href={`/resources/${reading.slug}`}
                    onClick={() => setReading(null)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#07A3B1] hover:text-[#1D323A]"
                  >
                    <span>Open standalone guide page</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  {reading.officialReference && (
                    <a
                      href={reading.officialReference}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#5C7278] hover:text-[#1D323A]"
                    >
                      <span>Fiture Health archive</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </div>,
          document.body
        )}
    </div>
  );
}
