"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Film,
  Globe2,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { HOMEPAGE_CORE_SERVICES } from "@/data/site-data";
import { LiquidTabGroup } from "@/components/ui/LiquidTabGroup";
import { TactileButton } from "@/components/ui/TactileButton";
import { PatientDiscoveryMap } from "@/components/shared/PatientDiscoveryMap";

const SERVICES_OVERVIEW_COPY = {
  eyebrow: "MEDICAL & HEALTHCARE MARKETING AGENCY IN SINGAPORE",
  h1: "Healthcare Marketing. Built for the AI Era.",
  intro: [
    "Fiture Health is a specialised medical and healthcare marketing agency in Singapore, combining healthcare expertise, original creative production, digital marketing and AI-driven strategies to help doctors, medical clinics and pharmaceutical brands grow.",
    "From traditional search and social media to the next generation of AI-powered discovery, we help your business stay visible, relevant and competitive.",
  ],
  tabs: [
    {
      id: "doctors-clinics",
      label: "TAB 01 — FOR DOCTORS & CLINICS",
      shortLabel: "For Doctors & Clinics",
      heading: "Your Medical Expertise Deserves to Be Discovered.",
      paragraphs: [
        "Are you a doctor looking to grow your practice, strengthen your professional presence or attract more patients in an increasingly AI-driven world?",
        "From medical marketing and patient acquisition to doctor branding, social media, digital advertising, SEO, GEO and AEO, we develop integrated marketing strategies that help your practice become more discoverable across Google, ChatGPT and other AI-powered platforms.",
      ],
      ctaLabel: "Explore Medical Marketing Services",
      ctaHref: "#services-directory",
    },
    {
      id: "healthcare-pharma",
      label: "TAB 02 — FOR HEALTHCARE & PHARMACEUTICAL BRANDS",
      shortLabel: "For Healthcare & Pharmaceutical Brands",
      heading: "From the Medical Community to the Consumer Market.",
      paragraphs: [
        "Are you a healthcare or pharmaceutical brand looking to engage more doctors, strengthen your brand presence or grow your B2B and B2C marketing?",
        "From doctor collaborations and KOL engagement to influencer marketing, brand campaigns, social media and AI search optimisation, we combine healthcare industry expertise with modern marketing strategies to strengthen your brand's visibility and commercial presence.",
      ],
      ctaLabel: "Explore Healthcare & Pharmaceutical Marketing",
      ctaHref: "/services/healthcare-pharmaceutical-brand-marketing",
    },
  ],
  closingLine1:
    "Healthcare is not just one of the industries we serve. It's the industry we specialise in.",
  closingLine2: "Fit for the Future of Healthcare Marketing.",
};

const PATIENT_ACQUISITION_CHANNELS = [
  {
    label: "Google Ads for Clinics",
    href: "/services/google-ads-for-clinics",
  },
  {
    label: "Meta Ads for Clinics",
    href: "/services/meta-ads-for-clinics",
  },
  {
    label: "Google Business Profile",
    href: "/services/google-business-profile-for-clinics",
  },
];

const ALL_SERVICE_ROUTES = [
  {
    group: "Clinic Social Media",
    items: [
      {
        title: "Clinic Social Media Marketing",
        href: "/services/clinic-social-media-marketing",
      },
      {
        title: "Instagram & Facebook Marketing for Clinics",
        href: "/services/instagram-facebook-marketing-for-clinics",
      },
    ],
  },
  {
    group: "Medical Marketing Services",
    items: [
      {
        title: "Google Ads for Clinics",
        href: "/services/google-ads-for-clinics",
      },
      {
        title: "Meta Ads for Clinics",
        href: "/services/meta-ads-for-clinics",
      },
      {
        title: "ChatGPT & AI Advertising for Clinics",
        href: "/services/chatgpt-ai-advertising-for-clinics",
      },
      {
        title: "Medical SEO, GEO & AEO",
        href: "/services/medical-seo-geo-aeo",
      },
      {
        title: "Google Business Profile for Clinics",
        href: "/services/google-business-profile-for-clinics",
      },
    ],
  },
  {
    group: "Brands & Websites",
    items: [
      {
        title: "Healthcare & Pharmaceutical Brand Marketing",
        href: "/services/healthcare-pharmaceutical-brand-marketing",
      },
      {
        title: "Medical Website Design & Development",
        href: "/services/medical-clinic-healthcare-website-design",
      },
    ],
  },
];

export function ServicesShowcase() {
  const [activeTabId, setActiveTabId] = useState(
    SERVICES_OVERVIEW_COPY.tabs[0].id
  );
  const activeTab =
    SERVICES_OVERVIEW_COPY.tabs.find((t) => t.id === activeTabId) ??
    SERVICES_OVERVIEW_COPY.tabs[0];

  const icons = [Film, TrendingUp, Building2, Sparkles, Globe2, Search];

  return (
    <div className="bg-background pt-[var(--header-height)] text-[#1D323A]">
      {/* Hero + 2 Audience Tabs (verbatim from copy/22) */}
      <section
        data-nav-theme="light"
        className="bg-grad-mint-sky relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-1/4 h-80 w-80 rounded-full bg-ice/60 blur-[60px]"
        />
        <div className="xweather-container relative z-10">
          <div className="max-w-4xl">
            <p className="font-mono-tech text-xs font-semibold tracking-[0.14em] uppercase text-teal-800">
              {SERVICES_OVERVIEW_COPY.eyebrow}
            </p>
            <h1 className="font-heading mt-4 text-[2.4rem] font-medium leading-[1.06] tracking-[-0.04em] text-[#1D323A] sm:text-[3.5rem] 2xl:text-[4.2rem]">
              {SERVICES_OVERVIEW_COPY.h1}
            </h1>
            <div className="mt-6 max-w-3xl space-y-4 text-base leading-[1.68] text-ink-secondary sm:text-[17px]">
              {SERVICES_OVERVIEW_COPY.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          {/* 2 Audience Tabs using existing LiquidTabGroup */}
          <div className="mt-12">
            <LiquidTabGroup
              ariaLabel="Select healthcare audience"
              value={activeTabId}
              onChange={setActiveTabId}
              options={SERVICES_OVERVIEW_COPY.tabs.map((t) => ({
                value: t.id,
                label: t.shortLabel,
              }))}
            />

            <div className="glass-card mt-6 p-7 sm:p-10">
              <p className="font-mono-tech text-xs font-semibold tracking-[0.12em] uppercase text-teal-700">
                {activeTab.label}
              </p>
              <h2 className="font-heading mt-3 text-2xl font-medium tracking-[-0.025em] text-teal-900 sm:text-3xl">
                {activeTab.heading}
              </h2>
              <div className="mt-4 max-w-3xl space-y-3.5 text-[15.5px] leading-[1.68] text-ink-secondary">
                {activeTab.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-7">
                <TactileButton
                  href={activeTab.ctaHref}
                  variant="primary"
                  size="md"
                >
                  {activeTab.ctaLabel}
                </TactileButton>
              </div>
            </div>

            {/* Both audience tabs also rendered as scannable summary cards for full SSR visibility */}
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {SERVICES_OVERVIEW_COPY.tabs.map((t) => (
                <div
                  key={t.id}
                  className="glass-card flex h-full flex-col justify-between p-6 sm:p-7"
                >
                  <div>
                    <p className="font-mono-tech text-xs font-semibold text-teal-700">
                      {t.label}
                    </p>
                    <h3 className="font-heading mt-2 text-xl font-medium text-teal-900">
                      {t.heading}
                    </h3>
                    <div className="mt-3 space-y-2.5 text-sm leading-[1.65] text-ink-secondary">
                      {t.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  </div>
                  <div className="mt-5 pt-2">
                    <Link
                      href={t.ctaHref}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-900"
                    >
                      <span>{t.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 border-t border-teal-900/10 pt-6">
            <p className="font-heading text-lg font-medium text-teal-900">
              {SERVICES_OVERVIEW_COPY.closingLine1}
            </p>
            <p className="mt-1 text-sm font-medium text-teal-700">
              {SERVICES_OVERVIEW_COPY.closingLine2}
            </p>
          </div>
        </div>
      </section>

      {/* 6 Core Homepage Services Directory (with #clinic-patient-acquisition anchor) */}
      <section
        id="services-directory"
        data-nav-theme="light"
        className="bg-grad-ice relative overflow-hidden py-20 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-20 left-1/4 h-80 w-80 rounded-full bg-glass-teal/35 blur-[60px]"
        />
        <div className="xweather-container relative z-10">
          <div className="max-w-3xl">
            <span className="gridora-eyebrow">Our Services</span>
            <h2 className="font-heading mt-3 text-3xl font-medium tracking-[-0.03em] text-[#1D323A] sm:text-4xl">
              Everything Your Healthcare Brand Needs to Grow.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {HOMEPAGE_CORE_SERVICES.map((svc, idx) => {
              const Icon = icons[idx] ?? ShieldCheck;
              const isAcquisition = svc.id === "patient-acquisition";
              return (
                <article
                  key={svc.id}
                  id={isAcquisition ? "clinic-patient-acquisition" : svc.id}
                  className="glass-card glass-card--interactive flex h-full flex-col justify-between p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-start gap-3.5">
                      <Icon
                        className="mt-1 h-5 w-5 shrink-0 text-teal-700"
                        strokeWidth={1.7}
                      />
                      <div>
                        <h3 className="font-heading text-lg font-medium text-[#1D323A]">
                          {svc.headline}
                        </h3>
                        <p className="mt-1 text-sm italic font-medium text-teal-700">
                          {svc.tagline}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3.5 text-[14.5px] leading-[1.65] text-ink-secondary">
                      {svc.summary}
                    </p>

                    {isAcquisition && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {PATIENT_ACQUISITION_CHANNELS.map((ch) => (
                          <Link
                            key={ch.href}
                            href={ch.href}
                            className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-teal-800 ring-1 ring-teal-700/20 hover:bg-teal-700 hover:text-white"
                          >
                            {ch.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 border-t border-teal-900/10 pt-4">
                    <Link
                      href={isAcquisition ? "/services/google-ads-for-clinics" : svc.href}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 hover:text-teal-900"
                    >
                      <span>{svc.ctaLabel}</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Dedicated Service Pages Directory (all 9 pages) */}
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {ALL_SERVICE_ROUTES.map((grp) => (
              <div key={grp.group} className="glass-card p-6 sm:p-7">
                <p className="font-mono-tech text-xs font-semibold tracking-[0.1em] uppercase text-teal-700">
                  {grp.group}
                </p>
                <ul className="mt-4 divide-y divide-teal-900/10">
                  {grp.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group flex items-center justify-between py-3 text-[15px] font-medium text-teal-900 transition-colors hover:text-teal-700"
                      >
                        <span>{item.title}</span>
                        <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <PatientDiscoveryMap variant="wide" />
          </div>
        </div>
      </section>
    </div>
  );
}
