"use client";

import React from "react";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { SITE_META } from "@/data/site-data";
import { HOME_FOOTER } from "@/data/home-data";
import { MEDIA_ASSETS } from "@/data/assets";
import { StarfieldAtmosphereCanvas } from "@/components/ui/StarfieldAtmosphereCanvas";

export function GridoraFooter() {
  const socials = [
    { label: "Instagram", href: SITE_META.instagramUrl, icon: Instagram },
    { label: "Facebook", href: SITE_META.facebookUrl, icon: Facebook },
    { label: "LinkedIn", href: SITE_META.linkedinUrl, icon: Linkedin },
    { label: "YouTube", href: SITE_META.youtubeUrl, icon: Youtube },
  ];

  return (
    <div
      data-nav-theme="dark"
      className="relative z-20 overflow-hidden bg-teal-950 text-white"
    >
      <StarfieldAtmosphereCanvas showLight={false} />

      <footer className="relative z-10 py-14 sm:py-16">
        <div className="xweather-container">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Brand Wordmark + Tagline + Description + Contact Facts */}
            <div className="flex flex-col items-start gap-5 lg:col-span-4">
              <Link
                href="/"
                aria-label="Fiture Health"
                className="inline-flex items-center"
              >
                <img
                  src={MEDIA_ASSETS.brandLogoWordmark.src}
                  alt="Fiture Health"
                  className="h-7 w-auto object-contain brightness-0 invert"
                />
              </Link>

              <p className="font-heading text-base font-medium text-mint-cta">
                {HOME_FOOTER.tagline}
              </p>

              <p className="max-w-sm text-[14.5px] leading-[1.65] text-ice/80">
                {HOME_FOOTER.description}
              </p>

              <div className="space-y-1.5 pt-2 text-[13.5px] text-ice/80">
                <p>{SITE_META.officeAddress}</p>
                <p>
                  <a
                    href={SITE_META.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline"
                  >
                    {SITE_META.whatsappDisplay}
                  </a>
                  <span className="mx-2 text-white/30">·</span>
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="hover:text-white hover:underline"
                  >
                    {SITE_META.email}
                  </a>
                </p>
              </div>

              <div className="pt-2">
                <p className="mb-3 text-xs font-semibold tracking-[0.1em] uppercase text-mint-cta">
                  {HOME_FOOTER.connectHeading}
                </p>
                <ul className="flex flex-wrap items-center gap-2">
                  {socials.map((social) => {
                    const Icon = social.icon;
                    return (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-ice transition-colors duration-200 hover:border-mint-cta hover:bg-white/10 hover:text-white"
                        >
                          <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                          <span>{social.label}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* 3 Exact Verbatim Footer Columns */}
            <div className="grid gap-10 border-t border-white/15 pt-10 sm:grid-cols-3 lg:col-span-8 lg:border-t-0 lg:pt-0">
              {HOME_FOOTER.columns.map((col) => (
                <div key={col.title}>
                  <h3 className="mb-4 text-[15px] font-semibold text-mint-cta">
                    {col.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {col.links.map((link) => (
                      <li key={link.label} className="leading-snug">
                        <Link
                          href={link.href}
                          className="text-sm text-ice/85 transition-colors duration-200 hover:text-white hover:underline"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Legal Bar (Privacy Policy only; no Terms of Use per Q9) */}
          <div className="mt-12 flex flex-col-reverse items-center justify-between gap-4 border-t border-white/15 pt-6 text-[13.5px] text-ice/75 sm:flex-row">
            <span>{HOME_FOOTER.copyright}</span>
            <Link
              href="/privacy"
              className="transition-colors hover:text-white hover:underline"
            >
              {HOME_FOOTER.privacyLabel}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
