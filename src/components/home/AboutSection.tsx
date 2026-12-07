"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  ShieldCheck,
  Users,
} from "lucide-react";
import { MEDIA_ASSETS } from "@/data/assets";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { TactileButton } from "@/components/ui/TactileButton";
import { cn } from "@/lib/utils";

const COHERE_PILLARS = [
  {
    id: "healthcare-only",
    title: "Healthcare-only agency",
    badge: "Founded in Singapore · Est. 2018",
    description:
      "Founded in Singapore by Cheryl Tay and Audy Irwantoro, Fiture Health works exclusively with medical clinics, specialists, medical groups, and healthcare brands across Singapore and Malaysia. No F&B. No real estate.",
    bullets: [
      "Strictly healthcare growth grounded in clinical accuracy",
      "65+ specialist, aesthetic, dental, and TCM practices served",
      "Dedicated Singapore account leads and medical copywriters",
    ],
    ctaLabel: "Meet our Singapore team",
    ctaHref: "/about",
  },
  {
    id: "doctor-led",
    title: "Doctor-led creative production",
    badge: "In-house studio & clinic filming",
    description:
      "Our in-house scriptwriters, producers, and videographers film directly inside your clinic—translating specialist expertise into clear, dignified patient education without awkward scripts or generic agency templates.",
    bullets: [
      "Structured doctor-to-camera explainers scripted for HCSA",
      "Multilingual production in EN, ZH, Bahasa Melayu & ID",
      "Zero disruption to active clinic consultation schedules",
    ],
    ctaLabel: "Explore video production",
    ctaHref: "/services#video-content",
  },
  {
    id: "search-paid",
    title: "Medical search & compliant growth",
    badge: "Full-funnel patient acquisition",
    description:
      "Every piece of video and editorial authority connects directly to high-intent Medical SEO, Google Search campaigns, and WhatsApp-attributed Meta lead generation built around real patient journeys.",
    bullets: [
      "Condition-level Medical SEO engineered for local intent",
      "Transparent monthly reporting tied to real clinic enquiries",
      "Compliant ad copy and landing pages across MOH & PHMC",
    ],
    ctaLabel: "View all capabilities",
    ctaHref: "/services",
  },
  {
    id: "industry-leadership",
    title: "Regional industry leadership",
    badge: "Pharma & APAC medical forums",
    description:
      "Beyond clinic retainers, our team leads healthcare digital workshops with pharmaceutical partners including Novo Nordisk and speaks at regional medical aesthetics forums such as the Neauvia APAC Summit.",
    bullets: [
      "Trusted by regional pharmaceutical & medtech partners",
      "GP referral network and medical KOL collaboration programmes",
      "Continuous alignment with evolving Singapore HCSA updates",
    ],
    ctaLabel: "Read clinic case studies",
    ctaHref: "/case-studies",
  },
];

const DUNA_TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: "Medical Understanding",
    body: "A decade in healthcare across clinics, specialist doctors, medical groups and pharmaceutical brands — grounded in Singapore HCSA & HSA awareness.",
  },
  {
    icon: Globe2,
    title: "Creative Intelligence",
    body: "Approx. 40 monthly productions combining medical scriptwriting, filming, 3D animations and AI-powered visualisations.",
  },
  {
    icon: Users,
    title: "Business Strategy",
    body: "We don't simply ask what content you want to publish. We ask where you want your business to go.",
  },
];

export function AboutSection() {
  const [activeId, setActiveId] = useState(COHERE_PILLARS[0].id);
  const activePillar =
    COHERE_PILLARS.find((p) => p.id === activeId) ?? COHERE_PILLARS[0];

  return (
    <section
      id="about"
      data-nav-theme="light"
      className="bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="gridora-eyebrow">Who we are</span>
          <h2 className="font-heading mt-4 text-[2.15rem] font-medium leading-[1.08] tracking-[-0.03em] text-[#1D323A] sm:text-[2.75rem] lg:text-[3.25rem]">
            Healthcare Is Not Just Another Industry We Market. It&apos;s Our
            Specialisation.
          </h2>
        </div>

        {/* Cohere-Style 2-Column Split: Subtle Grid Visual Left + Clean Divider Accordion Right */}
        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Left Visual Canvas with soft architectural grid texture (Cohere reference) */}
          <div
            className="relative overflow-hidden rounded-[1.5rem] bg-[#EAF2F1] p-5 sm:p-8"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(7,72,82, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(7,72,82, 0.055) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          >
            <div className="relative overflow-hidden rounded-3xl bg-teal-900 shadow-[0_24px_54px_-32px_rgba(7,72,82,0.3)]">
              <img
                src={MEDIA_ASSETS.aboutTeam.src}
                alt={MEDIA_ASSETS.aboutTeam.alt}
                className="aspect-[4/3] w-full object-cover object-center"
              />
              <div className="glass-card--teal absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3.5">
                <div>
                  <p className="text-[12.5px] font-medium text-mint-cta">
                    {activePillar.badge}
                  </p>
                  <p className="mt-0.5 text-[15px] font-semibold text-white">
                    {activePillar.title}
                  </p>
                </div>
                <span className="font-mono-tech text-[12.5px] font-medium text-ice/90">
                  Singapore &amp; Malaysia
                </span>
              </div>
            </div>

            {/* Scroll-triggered Count-Up Metrics */}
            <div className="mt-7 grid grid-cols-3 gap-4 px-1">
              <div>
                <p className="font-heading tabular-nums text-3xl font-semibold tracking-[-0.03em] text-[#1D323A] sm:text-4xl">
                  <AnimatedCounter target={10} suffix=" Yrs" duration={1350} />
                </p>
                <p className="mt-1 text-sm text-[#5C7278]">Healthcare focus</p>
              </div>
              <div>
                <p className="font-heading tabular-nums text-3xl font-semibold tracking-[-0.03em] text-[#1D323A] sm:text-4xl">
                  <AnimatedCounter target={100} suffix="+" duration={1350} />
                </p>
                <p className="mt-1 text-sm text-[#5C7278]">Healthcare brands</p>
              </div>
              <div>
                <p className="font-heading tabular-nums text-3xl font-semibold tracking-[-0.03em] text-[#1D323A] sm:text-4xl">
                  <AnimatedCounter target={90} suffix="%" duration={1450} />
                </p>
                <p className="mt-1 text-sm text-[#5C7278]">Client retention</p>
              </div>
            </div>
          </div>

          {/* Right Cohere-Style Interactive Accordion List */}
          <div className="flex flex-col lg:pt-4">
            {COHERE_PILLARS.map((pillar) => {
              const isOpen = pillar.id === activeId;
              return (
                <div key={pillar.id} className="relative">
                  {/* Top hairline — transitions to Fiture clinical teal gradient when active (Cohere signature) */}
                  <div
                    className={cn(
                      "h-px w-full transition-all duration-300",
                      isOpen
                        ? "bg-gradient-to-r from-[#0A7B88] via-[#0E95A4] to-[#8FD6C6]"
                        : "bg-[#CBD7D4]"
                    )}
                  />

                  <button
                    type="button"
                    onClick={() => setActiveId(pillar.id)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between py-5 text-left transition-colors duration-200 hover:text-[#0A7B88]"
                  >
                    <span
                      className={cn(
                        "font-heading text-xl font-medium tracking-[-0.02em] transition-colors duration-200 sm:text-[1.4rem]",
                        isOpen ? "text-teal-900" : "text-[#324E55]"
                      )}
                    >
                      {pillar.title}
                    </span>
                  </button>

                  {/* Smooth height + opacity panel */}
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-7">
                        <p className="text-[15.5px] leading-[1.6] text-[#324E55] sm:text-base">
                          {pillar.description}
                        </p>

                        <ul className="mt-4 space-y-2.5">
                          {pillar.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 text-[15px] text-[#324E55]"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0A7B88]" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5">
                          <Link
                            href={pillar.ctaHref}
                            className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-teal-900 transition-colors hover:text-[#0A7B88]"
                          >
                            <span>{pillar.ctaLabel}</span>
                            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="mt-6">
              <TactileButton href="/about" variant="secondary" size="md">
                Explore our agency
              </TactileButton>
            </div>
          </div>
        </div>

        {/* Duna.com "Acquire" Style 3-Column Trust Strip — minimalist un-circled top icons + clean vertical dividers */}
        <div className="mt-20 grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#D9E2E0]">
          {DUNA_TRUST_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className={cn(
                  "flex flex-col py-2",
                  idx === 0 && "md:pr-10",
                  idx === 1 && "md:px-10",
                  idx === 2 && "md:pl-10"
                )}
              >
                <Icon
                  className="h-6 w-6 text-teal-900"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h3 className="font-heading mt-6 text-xl font-semibold tracking-[-0.02em] text-teal-900">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-[#506C73]">
                  {pillar.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
