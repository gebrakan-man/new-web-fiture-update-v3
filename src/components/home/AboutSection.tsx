"use client";

import React from "react";
import Link from "next/link";
import { MEDIA_ASSETS } from "@/data/assets";
import { HOME_WHO_WE_ARE } from "@/data/home-data";
import { TactileButton } from "@/components/ui/TactileButton";

export function AboutSection() {
  return (
    <section
      id="about"
      data-nav-theme="light"
      className="bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          {/* Left Visual Frame with Glass Teal Overlay */}
          <div className="relative overflow-hidden rounded-3xl bg-teal-900 shadow-[0_24px_54px_-32px_rgba(7,72,82,0.3)]">
            <img
              src={MEDIA_ASSETS.aboutTeam.src}
              alt={MEDIA_ASSETS.aboutTeam.alt}
              className="aspect-[4/3] w-full object-cover object-center"
            />
            <div className="glass-card--teal absolute inset-x-4 bottom-4 rounded-2xl px-5 py-4">
              <p className="font-heading text-sm font-medium text-white sm:text-[15px]">
                {HOME_WHO_WE_ARE.tagline}
              </p>
            </div>
          </div>

          {/* Right Verbatim Copy Block */}
          <div>
            <span className="gridora-eyebrow">{HOME_WHO_WE_ARE.eyebrow}</span>
            <h2 className="font-heading mt-4 text-[2.15rem] font-medium leading-[1.08] tracking-[-0.03em] text-[#1D323A] sm:text-[2.75rem] lg:text-[3rem]">
              {HOME_WHO_WE_ARE.headingLine1}
              <span className="mt-1 block text-teal-700">
                {HOME_WHO_WE_ARE.headingLine2}
              </span>
            </h2>

            <div className="mt-6 space-y-4 text-[15.5px] leading-[1.68] text-ink-secondary sm:text-base">
              <p>{HOME_WHO_WE_ARE.paragraphs[0]}</p>
              <p>{HOME_WHO_WE_ARE.paragraphs[1]}</p>
              <p>{HOME_WHO_WE_ARE.paragraphs[2]}</p>
              <p>
                With a decade of healthcare industry experience and having
                worked with{" "}
                <Link
                  href="/portfolio"
                  className="font-medium text-teal-700 underline underline-offset-2 hover:text-teal-900"
                >
                  more than 100 healthcare brands
                </Link>
                , we understand the unique challenges and commercial
                opportunities within this industry.
              </p>
              <p>{HOME_WHO_WE_ARE.paragraphs[4]}</p>
            </div>

            <p className="font-heading mt-6 text-base font-semibold text-teal-900 sm:text-lg">
              {HOME_WHO_WE_ARE.tagline}
            </p>

            <div className="mt-7">
              <TactileButton
                href={HOME_WHO_WE_ARE.cta.href}
                variant="primary"
                size="md"
              >
                {HOME_WHO_WE_ARE.cta.label}
              </TactileButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
