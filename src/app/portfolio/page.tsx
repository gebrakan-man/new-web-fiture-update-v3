import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HOME_PORTFOLIO } from "@/data/home-data";
import { PORTFOLIO_CASES } from "@/data/site-data";
import { PORTFOLIO_WEBSITES } from "@/data/portfolio-data";
import { TactileButton } from "@/components/ui/TactileButton";

export const metadata: Metadata = {
  title: "Our Portfolio | Fiture Health",
  description:
    "Real Campaigns. Real Healthcare Brands. Real Results. Explore Fiture Health's social media campaigns, medical websites and healthcare case studies.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "Our Portfolio | Fiture Health",
    description:
      "Behind every campaign is a business objective, a marketing challenge and a story worth communicating.",
    url: "/portfolio",
  },
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono-tech inline-flex items-center gap-2 text-xs text-teal-700">
      <span className="h-1.5 w-1.5 shrink-0 bg-[#07A3B1]" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export default function PortfolioPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://fiturehealth.com/" },
      { "@type": "ListItem", position: 2, name: "Our Portfolio", item: "https://fiturehealth.com/portfolio" },
    ],
  };

  return (
    <div className="bg-background text-[#1D323A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* HERO (Verbatim Homepage [09]) */}
      <section
        data-nav-theme="light"
        className="bg-grad-ice pt-32 pb-16 sm:pt-40 sm:pb-20"
      >
        <div className="xweather-container">
          <SectionLabel>{HOME_PORTFOLIO.eyebrow}</SectionLabel>
          <div className="mt-4 grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            <div>
              <h1 className="font-heading text-[2.35rem] font-light leading-[1.06] tracking-[-0.04em] text-[#1D323A] sm:text-[3.5rem]">
                {HOME_PORTFOLIO.heading}
              </h1>
            </div>
            <div className="space-y-4 lg:max-w-md lg:justify-self-end">
              {HOME_PORTFOLIO.paragraphs.map((p) => (
                <p key={p} className="text-[15.5px] leading-relaxed text-ink-secondary">
                  {p}
                </p>
              ))}
            </div>
          </div>

          {/* 7 Verbatim Portfolio Categories */}
          <div className="mt-8 flex flex-wrap gap-2">
            {HOME_PORTFOLIO.categories.map((cat) => (
              <Link
                key={cat}
                href={
                  cat === "Website Development"
                    ? "/portfolio/web-design-development"
                    : "/portfolio/social-media-marketing"
                }
                className="glass-chip px-3.5 py-1.5 text-xs font-medium text-teal-900 transition-colors hover:bg-white/85"
              >
                {cat}
              </Link>
            ))}
          </div>

          {/* 3 Primary Portfolio Hubs */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <Link
              href="/portfolio/social-media-marketing"
              className="glass-card glass-card--interactive group flex h-full flex-col justify-between p-7"
            >
              <div>
                <p className="font-mono-tech text-xs text-teal-700">01 / Social</p>
                <h2 className="font-heading mt-2 text-2xl font-medium tracking-[-0.02em] text-[#1D323A] group-hover:text-teal-700">
                  Social Media Marketing
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  9 featured brand showcases and client social media reels across
                  21 healthcare brands in Singapore and Malaysia.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-teal-700">
                <span>Explore social portfolio</span>
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>

            <Link
              href="/portfolio/web-design-development"
              className="glass-card glass-card--interactive group flex h-full flex-col justify-between p-7"
            >
              <div>
                <p className="font-mono-tech text-xs text-teal-700">02 / Web</p>
                <h2 className="font-heading mt-2 text-2xl font-medium tracking-[-0.02em] text-[#1D323A] group-hover:text-teal-700">
                  Web Design &amp; Development
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  Custom clinic, specialist and healthcare websites designed to
                  attract patients, build trust and drive enquiries.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-teal-700">
                <span>Explore web portfolio</span>
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>

            <Link
              href="/case-studies"
              className="glass-card glass-card--interactive group flex h-full flex-col justify-between p-7"
            >
              <div>
                <p className="font-mono-tech text-xs text-teal-700">03 / Results</p>
                <h2 className="font-heading mt-2 text-2xl font-medium tracking-[-0.02em] text-[#1D323A] group-hover:text-teal-700">
                  Case Studies
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  16 documented healthcare marketing engagements across medical
                  clinics, specialist groups and regional brands.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-teal-700">
                <span>Explore 16 case studies</span>
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* SELECTED BRAND SHOWCASE */}
      <section
        data-nav-theme="light"
        className="bg-grad-mint-sky border-y border-[#CFE5E2] py-16 sm:py-24"
      >
        <div className="xweather-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionLabel>Social Media Highlights</SectionLabel>
              <h2 className="font-heading mt-3 text-3xl font-light tracking-[-0.03em] text-[#1D323A]">
                Featured healthcare brand campaigns
              </h2>
            </div>
            <Link
              href="/portfolio/social-media-marketing"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 hover:text-[#1D323A]"
            >
              <span>All social campaigns</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_CASES.slice(0, 6).map((cs) => (
              <Link
                key={cs.slug}
                href={`/portfolio/social-media-marketing#${cs.slug}`}
                className="glass-card glass-card--interactive group flex h-full flex-col overflow-hidden p-4"
              >
                <div className="relative aspect-[4/3.6] overflow-hidden rounded-2xl bg-ice">
                  <img
                    src={cs.image}
                    alt={`${cs.clinicName} — ${cs.segment}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="portfolio-hover-overlay absolute inset-0 flex items-end p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="portfolio-hover-plate w-full rounded-2xl p-4 text-white">
                      <p className="line-clamp-3 text-xs leading-relaxed text-white/95">
                        {cs.goal}
                      </p>
                    </div>
                  </div>
                </div>
                <p className="mt-3.5 font-mono-tech text-[11px] text-teal-700">
                  {cs.segment}
                </p>
                <h3 className="font-heading mt-1 text-xl font-medium text-[#1D323A] group-hover:text-teal-700">
                  {cs.clinicName}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WEBSITE HIGHLIGHTS */}
      <section data-nav-theme="light" className="bg-white py-16 sm:py-24">
        <div className="xweather-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionLabel>Web Design Highlights</SectionLabel>
              <h2 className="font-heading mt-3 text-3xl font-light tracking-[-0.03em] text-[#1D323A]">
                Custom healthcare websites
              </h2>
            </div>
            <Link
              href="/portfolio/web-design-development"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 hover:text-[#1D323A]"
            >
              <span>All websites</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PORTFOLIO_WEBSITES.slice(0, 4).map((site) => (
              <Link
                key={site.id}
                href={site.href ?? "/portfolio/web-design-development"}
                className="group flex flex-col border-b border-[#D9E2E0] pb-5 transition-colors hover:border-[#07A3B1]"
              >
                <div className="aspect-[16/11] overflow-hidden rounded-2xl bg-ice">
                  <img
                    src={site.image}
                    alt={`${site.brand} — ${site.category}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-3 font-mono-tech text-[11px] text-teal-700">
                  {site.category}
                </p>
                <h3 className="font-heading mt-0.5 text-lg font-medium text-[#1D323A] group-hover:text-teal-700">
                  {site.brand}
                </h3>
              </Link>
            ))}
          </div>

          <div className="mt-14 text-center">
            <TactileButton href="/contact" variant="primary" size="md">
              Let&apos;s Strategise Your Growth ↗
            </TactileButton>
          </div>
        </div>
      </section>
    </div>
  );
}
