"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, Instagram, Linkedin, Youtube } from "lucide-react";
import { SITE_META } from "@/data/site-data";
import { MEDIA_ASSETS } from "@/data/assets";
import { TactileButton } from "@/components/ui/TactileButton";
import { StarfieldAtmosphereCanvas } from "@/components/ui/StarfieldAtmosphereCanvas";
import { ClosingCtaSection } from "@/components/home/ClosingCtaSection";

interface FooterLinkGroup {
  subtitle?: string;
  links: { label: string; href: string }[];
}

interface FooterColumn {
  title: string;
  groups: FooterLinkGroup[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Our Services",
    groups: [
      {
        subtitle: "Core capabilities",
        links: [
          { label: "Clinic Social Media", href: "/services/clinic-social-media-marketing" },
          { label: "Google Ads for Clinics", href: "/services/google-ads-for-clinics" },
          { label: "Meta Ads for Clinics", href: "/services/meta-ads-for-clinics" },
          { label: "Medical SEO, GEO & AEO", href: "/services/medical-seo-geo-aeo" },
          { label: "Google Business Profile", href: "/services/google-business-profile-for-clinics" },
        ],
      },
      {
        subtitle: "More services",
        links: [
          { label: "ChatGPT & AI Advertising", href: "/services/chatgpt-ai-advertising-for-clinics" },
          { label: "Healthcare & Pharma Brands", href: "/services/healthcare-pharmaceutical-brand-marketing" },
          { label: "Medical Website Design", href: "/services/medical-clinic-healthcare-website-design" },
        ],
      },
    ],
  },
  {
    title: "Clinics",
    groups: [
      {
        subtitle: "Specialties",
        links: [
          { label: "Aesthetic Clinic", href: "/clinics/aesthetic-clinic" },
          { label: "Orthopaedic Clinic", href: "/clinics/orthopedic-clinic" },
          { label: "Dental Clinic", href: "/clinics/dental-clinic" },
          { label: "Eye Clinic", href: "/clinics/eye-clinic" },
          { label: "Paediatric Clinic", href: "/clinics/paediatric-clinic" },
        ],
      },
      {
        subtitle: "Practice types",
        links: [
          { label: "Doctors & Specialists", href: "/clinics/doctors-specialists" },
          { label: "Medical Groups", href: "/clinics/medical-groups" },
          { label: "New Clinics", href: "/clinics/new-clinics" },
        ],
      },
    ],
  },
  {
    title: "Work",
    groups: [
      {
        subtitle: "Case studies",
        links: [
          { label: "EZRA Clinic", href: "/case-studies/ezra-clinic" },
          { label: "Illumia Medical", href: "/case-studies/illumia-medical" },
          { label: "DermAlly", href: "/case-studies/dermally" },
          { label: "All 9 case studies", href: "/case-studies" },
        ],
      },
      {
        subtitle: "Results",
        links: [
          { label: "Client impact", href: "/#insights" },
          { label: "How we onboard", href: "/#how-it-works" },
        ],
      },
    ],
  },
  {
    title: "Resources",
    groups: [
      {
        subtitle: "Insights & guides",
        links: [
          { label: "Healthcare guides", href: "/resources" },
          { label: "HCSA & MOH compliance", href: "/resources" },
          { label: "FAQ", href: "/#faq" },
        ],
      },
    ],
  },
  {
    title: "Company",
    groups: [
      {
        links: [
          { label: "About Fiture Health", href: "/about" },
          { label: "Contact us", href: "/contact" },
          { label: "Strategy session", href: "/#get-started" },
        ],
      },
      {
        subtitle: "Direct",
        links: [
          { label: "WhatsApp Singapore", href: SITE_META.whatsappUrl },
          { label: "Privacy policy", href: "/privacy" },
        ],
      },
    ],
  },
];

export function GridoraFooter() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (subscribed) return;
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError("Please enter a valid work email address.");
      return;
    }
    setEmailError(null);
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div
      data-nav-theme="dark"
      className="relative z-20 overflow-hidden bg-[#07191F] text-white"
    >
      {/* Unified continuous WebGL starfield (+ atmospheric light on Homepage only) — zero seam/cutoff */}
      <StarfieldAtmosphereCanvas showLight={isHome} />

      {isHome && <ClosingCtaSection />}

      <footer className="relative z-10 py-12">
        {/* Top Main Row (Exact Xweather Footer Geometry) */}
        <div className="xweather-container">
        <div className="flex flex-col gap-10 min-[1180px]:flex-row min-[1180px]:justify-between xl:gap-16">
          {/* Left Column: Brand Logo + Circular Socials + Bottom Newsletter */}
          <div className="flex w-full shrink-0 flex-col justify-between gap-10 max-[1179px]:md:flex-row min-[1180px]:w-64 xl:w-[312px] 2xl:w-96">
            {/* Brand + Social Icons */}
            <div className="flex flex-col items-start gap-7">
              <Link
                href="/"
                aria-label="Fiture Health home"
                className="inline-flex items-center"
              >
                <img
                  src={MEDIA_ASSETS.brandLogoWordmark.src}
                  alt="Fiture Health"
                  className="h-7 w-auto object-contain brightness-0 invert"
                />
              </Link>

              <ul className="flex items-center gap-2">
                {[
                  {
                    label: "YouTube",
                    href: SITE_META.youtubeUrl,
                    icon: Youtube,
                  },
                  {
                    label: "LinkedIn",
                    href: SITE_META.linkedinUrl,
                    icon: Linkedin,
                  },
                  {
                    label: "Instagram",
                    href: SITE_META.instagramUrl,
                    icon: Instagram,
                  },
                ].map((social) => {
                  const Icon = social.icon;
                  return (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#07191F]"
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.75} />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Newsletter Block */}
            <div className="w-full sm:max-w-[360px] 2xl:max-w-[424px]">
              <h3 className="font-heading text-xl font-medium tracking-[-0.025em] text-white 2xl:text-2xl">
                Newsletter
              </h3>
              <p className="mt-2.5 mb-5 text-[15px] leading-relaxed text-[#B2C8C6] 2xl:text-base">
                Stay ahead with Singapore healthcare marketing insights, HCSA
                updates, and clinic growth playbooks.
              </p>

              {subscribed ? (
                <div className="flex items-center gap-2 rounded-xl border border-[#8FD6C6]/25 bg-[#0B222A] px-4 py-3 text-sm text-[#D7EFE9]">
                  <Check className="h-4 w-4 shrink-0 text-[#8FD6C6]" />
                  <span>Subscribed — look out for our next clinical brief.</span>
                </div>
              ) : (
                <div>
                  <form
                    onSubmit={handleSubscribe}
                    noValidate
                    className="flex items-center rounded-xl border border-white/15 bg-[#0B222A] p-1 focus-within:border-[#8FD6C6]/50"
                  >
                    <label htmlFor="footer-newsletter-email" className="sr-only">
                      Enter email
                    </label>
                    <input
                      id="footer-newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailError) setEmailError(null);
                      }}
                      placeholder="Enter email"
                      className="h-10 w-full min-w-0 bg-transparent px-3.5 text-[15px] text-white placeholder:text-[#8DA6AB] focus:outline-none"
                    />
                    <TactileButton
                      type="submit"
                      variant="mint"
                      size="sm"
                      className="shrink-0"
                    >
                      Subscribe
                    </TactileButton>
                  </form>
                  {emailError && (
                    <p role="alert" className="mt-2 text-xs text-[#F5A8A8]">
                      {emailError}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Navigation Columns */}
          <div className="columns-2 items-start gap-8 space-y-8 border-t border-white/10 pt-10 max-xl:flex-1 md:columns-4 min-[1180px]:flex min-[1180px]:space-y-0 min-[1180px]:border-t-0 min-[1180px]:pt-0 xl:gap-12 2xl:gap-16">
            {FOOTER_COLUMNS.map((col) => (
              <div
                key={col.title}
                className="min-w-24 flex-1 break-inside-avoid xl:flex-auto 2xl:min-w-36"
              >
                <h3 className="mb-4 text-[15px] font-medium text-[#8DA2A6] 2xl:text-base">
                  {col.title}
                </h3>

                <div className="space-y-6">
                  {col.groups.map((group, gIdx) => (
                    <div key={gIdx}>
                      {group.subtitle && (
                        <p className="mb-2.5 text-[13px] font-medium text-[#7B969C] 2xl:text-sm">
                          {group.subtitle}
                        </p>
                      )}
                      <ul className="space-y-2.5">
                        {group.links.map((link) => {
                          const isExternal = link.href.startsWith("http");
                          return (
                            <li key={link.label} className="leading-snug">
                              {isExternal ? (
                                <a
                                  href={link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-sm tracking-[-0.01em] text-[#DFECEA] transition-colors duration-200 hover:text-white hover:underline 2xl:text-[15px]"
                                >
                                  {link.label}
                                </a>
                              ) : (
                                <Link
                                  href={link.href}
                                  className="text-sm tracking-[-0.01em] text-[#DFECEA] transition-colors duration-200 hover:text-white hover:underline 2xl:text-[15px]"
                                >
                                  {link.label}
                                </Link>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="xweather-container mt-12">
        <div className="flex flex-col-reverse items-center justify-between gap-x-10 gap-y-4 border-t border-white/10 pt-6 md:flex-row md:items-start">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[13.5px] text-[#8DA2A6] md:justify-start 2xl:text-sm">
            <span>© 2026 Fiture Health</span>
            <span className="hidden text-white/20 sm:inline">·</span>
            <span>{SITE_META.officeAddress}</span>
          </div>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-[#8DA2A6] 2xl:text-sm">
            <li>
              <a
                href={SITE_META.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-200 hover:text-[#D7E6E4] hover:underline"
              >
                WhatsApp {SITE_META.whatsappDisplay}
              </a>
            </li>
            <li>
              <Link
                href="/privacy"
                className="transition-colors duration-200 hover:text-[#D7E6E4] hover:underline"
              >
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
        </div>
      </footer>
    </div>
  );
}
