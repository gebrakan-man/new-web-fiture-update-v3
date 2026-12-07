import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  FITURE_DIFFERENCE_SLIDES,
  ONBOARDING_STEPS,
  SITE_META,
  VERIFIED_CLIENTS,
  VERIFIED_PERFORMANCE_METRICS,
} from "@/data/site-data";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { TactileButton } from "@/components/ui/TactileButton";

export const metadata: Metadata = {
  title: "About Fiture Health",
  description:
    "Headquartered in Singapore, Fiture Health partners exclusively with doctors, medical clinics, and healthcare & pharmaceutical brands across Singapore and Malaysia.",
};

function XweatherLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono-tech inline-flex items-center gap-2 text-xs text-[#07A3B1]">
      <span className="h-1.5 w-1.5 shrink-0 bg-[#07A3B1]" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

const LEADERSHIP_LEDGER = [
  {
    label: "Founders & leadership",
    title: "Cheryl Tay & Audy Irwantoro",
    detail:
      "Combining a decade of Singapore healthcare industry experience, business strategy, creative direction and performance marketing exclusively for medical brands.",
  },
  {
    label: "Singapore headquarters",
    title: SITE_META.officeAddress,
    detail:
      "Serving independent clinics, specialist practices, multi-branch medical groups and regional pharmaceutical companies across Singapore & Malaysia.",
  },
  {
    label: "In-house multilingual team",
    title: SITE_META.languages,
    detail:
      "In-house healthcare strategists, medical writers, videographers, 3D animators and media buyers operating under one roof — ~40 productions monthly.",
  },
  {
    label: "Industry workshops & forums",
    title: "Novo Nordisk & Neauvia APAC Summit",
    detail:
      "Beyond clinic retainers, Fiture Health leads healthcare marketing workshops with pharmaceutical partners and speaks at regional medical aesthetics forums.",
  },
  {
    label: "Regulatory stewardship",
    title: "Singapore HCSA, MOH, PHMC & TCMPB",
    detail:
      "Every script, campaign creative, medical webpage and B2B/B2C brand activation is shaped with applicable Singapore healthcare advertising standards in mind.",
  },
];

export default function AboutPage() {
  const repeatedClients = [...VERIFIED_CLIENTS, ...VERIFIED_CLIENTS];

  return (
    <div className="bg-background pt-[var(--header-height)] text-[#1D323A]">
      {/* ================================================================
       * BAND 1 — EXACT XWEATHER EDITORIAL HERO (renewable_0.png)
       * Light asymmetric [1.15fr_0.85fr] header + wide full-width clinic photo
       * ================================================================ */}
      <section
        data-nav-theme="light"
        className="bg-background pt-14 pb-16 sm:pt-20 sm:pb-24"
      >
        <div className="xweather-container">
          <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div>
              <XweatherLabel>About Fiture Health</XweatherLabel>
              <h1 className="font-heading mt-4 text-[2.4rem] font-light leading-[1.06] tracking-[-0.04em] text-[#1D323A] sm:text-[3.55rem] 2xl:text-[4.15rem]">
                Healthcare Is Not Just Another Industry We Market. It&apos;s Our
                Specialisation.
              </h1>
            </div>

            <div className="space-y-6 lg:max-w-md lg:justify-self-end">
              <p className="text-[15.5px] leading-[1.68] text-ink-secondary">
                Headquartered in Singapore, Fiture Health combines a decade of
                healthcare industry experience, business strategy, creative
                intelligence and AI-powered marketing for doctors, clinics and
                pharmaceutical brands.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <TactileButton href="/contact" variant="primary" size="md">
                  Let&apos;s Strategise Your Growth
                </TactileButton>
                <Link
                  href="/case-studies"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#07A3B1] hover:text-[#1D323A]"
                >
                  <span>View clinic work</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 overflow-hidden rounded-xl bg-[#E9F2F0] sm:mt-16">
            <img
              src="/images/clinics/medical-group.jpg"
              alt="Modern Singapore medical clinic partnered with Fiture Health"
              className="aspect-[16/8] w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 2 — CLEAN WHITE BORDERLESS COUNT-UP METRICS STRIP (divide-x)
       * ================================================================ */}
      <section
        data-nav-theme="light"
        className="border-y border-[#E3ECEA] bg-white py-16 sm:py-20"
      >
        <div className="xweather-container">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#D9E2E0]">
            {VERIFIED_PERFORMANCE_METRICS.map((m, idx) => (
              <div
                key={m.label}
                className={
                  idx === 0
                    ? "lg:pr-8"
                    : idx === VERIFIED_PERFORMANCE_METRICS.length - 1
                      ? "lg:pl-8"
                      : "lg:px-8"
                }
              >
                <p className="font-heading tabular-nums text-4xl font-light tracking-[-0.035em] text-[#1D323A] sm:text-5xl">
                  <AnimatedCounter
                    target={m.numericTarget}
                    suffix={m.suffix}
                    duration={1300}
                  />
                </p>
                <p className="mt-2.5 text-sm font-medium text-[#1D323A]">
                  {m.label}
                </p>
                <p className="font-mono-tech mt-1 text-xs text-[#07A3B1]">
                  {m.period} · {m.source}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 3 — XWEATHER EDITORIAL STORY + 4-STAGE APPROACH TIMELINE
       * Exact renewable_1.png geometry + Cheryl's WHO WE ARE copy
       * ================================================================ */}
      <section data-nav-theme="light" className="bg-background py-20 sm:py-28">
        <div className="xweather-container">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <XweatherLabel>Who we are</XweatherLabel>
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-heading max-w-3xl text-[2rem] font-light leading-[1.1] tracking-[-0.035em] text-[#1D323A] sm:text-[2.75rem]">
                Medical Understanding. Creative Intelligence. Business Strategy.
              </h2>
              <div className="mt-6 max-w-2xl space-y-4 text-[15.5px] leading-[1.7] text-ink-secondary">
                <p>
                  Healthcare marketing requires a different approach. Patients
                  are making important decisions about their health. Doctors are
                  communicating complex medical information. Pharmaceutical
                  brands are engaging both healthcare professionals and
                  consumers.
                </p>
                <p>
                  It is an industry where credibility, trust, scientific
                  understanding and regulatory responsibilities matter. With a
                  decade of healthcare industry experience and having worked
                  with{" "}
                  <Link
                    href="/case-studies"
                    className="font-medium text-[#07A3B1] underline decoration-[#07A3B1]/35 underline-offset-4 hover:text-[#1D323A]"
                  >
                    100+ medical and healthcare brands
                  </Link>
                  , we don&apos;t simply ask what content you want to publish.
                  We ask where you want your business to go.
                </p>
              </div>
            </div>
          </div>

          {/* 4-Stage Xweather Horizontal Hairline Timeline (Our Approach) */}
          <div className="mt-20 grid gap-10 border-t border-[#D9E2E0] pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {ONBOARDING_STEPS.map((step) => (
              <div key={step.number} className="relative flex flex-col">
                <span
                  aria-hidden="true"
                  className="mb-5 hidden h-2 w-2 -translate-y-[36px] bg-white ring-1 ring-[#07A3B1] lg:block"
                />
                <div className="inline-flex w-fit items-center overflow-hidden rounded-[4px] border border-[#CFE5E2] bg-white text-xs">
                  <span className="border-r border-[#CFE5E2] px-2.5 py-1.5 font-mono-tech text-[#07A3B1]">
                    {step.number}
                  </span>
                  <span className="px-3 py-1.5 font-medium text-[#1D323A]">
                    {step.title}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-[1.68] text-[#5C7278]">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 4 — THE FITURE DIFFERENCE (Xweather 2-Col Unboxed Hairline Grid)
       * Bright Fiture Mint-Sky Surface (renewable_7.png top)
       * ================================================================ */}
      <section
        data-nav-theme="light"
        className="bg-gradient-to-br from-[#E9F2F0] via-[#DCF1EE] to-[#CBE8F3] py-20 text-[#1D323A] sm:py-28"
      >
        <div className="xweather-container">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:sticky lg:top-28 lg:col-span-4">
              <XweatherLabel>The Fiture difference</XweatherLabel>
              <h2 className="font-heading mt-4 text-3xl font-light leading-[1.12] tracking-[-0.03em] text-[#1D323A] sm:text-[2.45rem]">
                Five pillars behind our 90% client retention rate.
              </h2>
              <p className="mt-4 text-sm leading-[1.68] text-ink-secondary">
                Not just an agency — an integrated healthcare growth partner
                working as an extension of your clinical or commercial team.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <TactileButton href="/services" variant="primary" size="md">
                  Explore our services
                </TactileButton>
              </div>
            </div>

            <div className="grid gap-x-10 gap-y-1 border-t border-[#07A3B1]/20 sm:grid-cols-2 lg:col-span-8">
              {FITURE_DIFFERENCE_SLIDES.map((pillar) => (
                <div
                  key={pillar.id}
                  className="border-b border-[#07A3B1]/20 py-7"
                >
                  <p className="font-mono-tech text-xs text-[#07A3B1]">
                    {pillar.number} · {pillar.category}
                  </p>
                  <h3 className="font-heading mt-2 text-xl font-normal leading-snug tracking-[-0.02em] text-[#1D323A]">
                    {pillar.headline}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.65] text-ink-secondary">
                    {pillar.body[0]}
                  </p>
                  {pillar.footerLine && (
                    <p className="mt-3 text-xs font-medium text-[#07A3B1]">
                      {pillar.footerLine}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 5 — LEADERSHIP, HEADQUARTERS & GOVERNANCE (Xweather Vertical Ledger)
       * Exact renewable_7.png bottom & renewable_8.png top
       * ================================================================ */}
      <section data-nav-theme="light" className="bg-white py-20 sm:py-28">
        <div className="xweather-container">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <XweatherLabel>Practice &amp; headquarters</XweatherLabel>
              <h2 className="font-heading mt-4 text-3xl font-light leading-[1.12] tracking-[-0.03em] text-[#1D323A] sm:text-[2.45rem]">
                Built in Singapore for regulated healthcare growth.
              </h2>
              <div className="mt-8 overflow-hidden rounded-xl bg-[#E9F2F0]">
                <img
                  src="/images/team/team.webp"
                  alt="Fiture Health Singapore healthcare marketing team"
                  className="aspect-[4/3] w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="divide-y divide-[#D9E2E0] border-t border-b border-[#D9E2E0] lg:col-span-7">
              {LEADERSHIP_LEDGER.map((row) => (
                <div key={row.label} className="py-6">
                  <p className="font-mono-tech text-xs text-[#07A3B1]">
                    {row.label}
                  </p>
                  <h3 className="font-heading mt-1.5 text-xl font-normal tracking-[-0.02em] text-[#1D323A]">
                    {row.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.68] text-[#5C7278]">
                    {row.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 6 — SELECTED PARTNERS MARQUEE + XWEATHER HORIZONTAL CTA STRIP
       * ================================================================ */}
      <section
        data-nav-theme="light"
        className="border-t border-[#E3ECEA] bg-background py-20 sm:py-24"
      >
        <div className="xweather-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <XweatherLabel>Selected partners</XweatherLabel>
              <h2 className="font-heading mt-3 text-2xl font-light tracking-[-0.03em] text-[#1D323A] sm:text-3xl">
                Trusted by Doctors, Clinics &amp; Healthcare Brands.
              </h2>
            </div>
            <Link
              href="/case-studies"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#07A3B1] hover:text-[#1D323A]"
            >
              <span>Inspect our clinic portfolio</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="marquee-mask mt-12 overflow-hidden">
            <div className="marquee-track items-center gap-12 sm:gap-16">
              {repeatedClients.map((client, idx) => (
                <div
                  key={`${client.name}-${idx}`}
                  title={`${client.name} — ${client.specialty}`}
                  className="flex shrink-0 items-center justify-center px-2 py-2 opacity-70 transition-opacity duration-300 hover:opacity-100"
                >
                  <img
                    src={client.logo}
                    alt={client.name}
                    className={`${client.heightClass} w-auto max-w-[140px] object-contain brightness-0`}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Exact Xweather Bottom Horizontal CTA Strip */}
          <div className="mt-20 grid items-center gap-8 border-t border-[#D9E2E0] pt-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <XweatherLabel>Start a conversation</XweatherLabel>
              <p className="mt-3 text-sm font-medium text-[#07A3B1]">
                {SITE_META.footerSlogan}
              </p>
            </div>
            <div className="grid items-center gap-7 border-b border-[#D9E2E0] pb-12 sm:grid-cols-[240px_1fr] lg:col-span-8">
              <div className="overflow-hidden rounded-xl bg-[#E9F2F0]">
                <img
                  src="/images/resources/resources-studio-film.jpg"
                  alt="Fiture Health Singapore strategy team"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div>
                <h2 className="font-heading text-2xl font-light leading-snug tracking-[-0.025em] text-[#1D323A] sm:text-[1.85rem]">
                  Ready to align your healthcare marketing with real business
                  growth?
                </h2>
                <p className="mt-2.5 text-sm leading-[1.65] text-[#5C7278]">
                  Meet our Singapore strategists for a confidential session on
                  your clinic, doctor brand or pharmaceutical portfolio.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <TactileButton href="/contact" variant="primary" size="md">
                    Let&apos;s Strategise Your Growth
                  </TactileButton>
                  <Link
                    href="/clinics"
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#07A3B1] hover:text-[#1D323A]"
                  >
                    <span>Browse clinic specialties</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
