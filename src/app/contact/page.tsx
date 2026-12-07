import React from "react";
import type { Metadata } from "next";
import { GetStartedSection } from "@/components/home/GetStartedSection";
import { SITE_META } from "@/data/site-data";
import { HOME_CLOSING_CTA } from "@/data/home-data";
import { Clock, Mail, MapPin, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Fiture Health in Singapore to discuss healthcare marketing strategy for your practice, medical clinic, or healthcare brand.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-background">
      <section
        data-nav-theme="light"
        className="bg-grad-mint-sky relative overflow-hidden pt-32 pb-16 text-[#1D323A] sm:pt-40 sm:pb-20"
      >
        <div className="xweather-container relative z-10">
          <div className="pt-4 lg:pt-8">
            <p className="font-heading text-sm font-medium tracking-[-0.02em] text-teal-800">
              Contact Us
            </p>
            <h1 className="font-heading mt-4 max-w-3xl text-[2.35rem] font-medium leading-[1.06] tracking-[-0.04em] text-[#1D323A] sm:text-[3.5rem]">
              {HOME_CLOSING_CTA.heading}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-[1.65] text-ink-secondary sm:text-[17px]">
              {HOME_CLOSING_CTA.paragraphs[1]}
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <a
                href={SITE_META.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card glass-card--interactive group flex flex-col p-6"
              >
                <MessageCircle
                  className="h-5 w-5 text-teal-700"
                  strokeWidth={1.6}
                />
                <p className="mt-4 text-xs text-muted-foreground">
                  Speak to Our Team
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1D323A] group-hover:text-teal-700">
                  {SITE_META.whatsappDisplay}
                </p>
              </a>

              <a
                href={`mailto:${SITE_META.email}`}
                className="glass-card glass-card--interactive group flex flex-col p-6"
              >
                <Mail className="h-5 w-5 text-teal-700" strokeWidth={1.6} />
                <p className="mt-4 text-xs text-muted-foreground">Email</p>
                <p className="mt-1 text-sm font-semibold text-[#1D323A] group-hover:text-teal-700">
                  {SITE_META.email}
                </p>
              </a>

              <div className="glass-card flex flex-col p-6">
                <MapPin className="h-5 w-5 text-teal-700" strokeWidth={1.6} />
                <p className="mt-4 text-xs text-muted-foreground">
                  Singapore office
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1D323A]">
                  {SITE_META.officeAddress}
                </p>
              </div>

              <div className="glass-card flex flex-col p-6">
                <Clock className="h-5 w-5 text-teal-700" strokeWidth={1.6} />
                <p className="mt-4 text-xs text-muted-foreground">Hours</p>
                <p className="mt-1 text-sm font-semibold text-[#1D323A]">
                  {SITE_META.hours}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GetStartedSection />
    </div>
  );
}
