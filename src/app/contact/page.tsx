import React from "react";
import type { Metadata } from "next";
import { GetStartedSection } from "@/components/home/GetStartedSection";
import { SITE_META } from "@/data/site-data";
import { Clock, Globe2, Mail, MapPin, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a confidential 30-minute healthcare marketing strategy session with Fiture Health in Singapore.",
};

export default function ContactPage() {
  return (
    <div className="bg-background">
      {/* Bright Fiture Brand Header + Exact Borderless Duna-Style Direct Contact Strip */}
      <section
        data-nav-theme="light"
        className="relative overflow-hidden bg-gradient-to-br from-[#F9FDFC] via-[#EAF6F4] to-[#CBE8F3] pt-32 pb-16 text-[#1D323A] sm:pt-40 sm:pb-20"
      >
        <div className="xweather-container relative z-10">
          <div className="pt-4 lg:pt-8">
            <p className="font-heading text-sm font-medium tracking-[-0.02em] text-[#07A3B1]">
              Contact
            </p>
            <h1 className="font-heading mt-4 max-w-3xl text-[2.35rem] font-medium leading-[1.06] tracking-[-0.04em] text-[#1D323A] sm:text-[3.5rem]">
              Book an introduction &amp; clinic strategy session.
            </h1>

            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#07A3B1]/15">
              <a
                href={SITE_META.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col py-2 transition-opacity hover:opacity-85 lg:pr-8"
              >
                <MessageCircle
                  className="h-5 w-5 text-[#07A3B1]"
                  strokeWidth={1.6}
                />
                <p className="mt-4 text-xs text-[#5C7278]">WhatsApp direct</p>
                <p className="mt-1 text-sm font-semibold text-[#1D323A] group-hover:text-[#07A3B1]">
                  {SITE_META.whatsappDisplay}
                </p>
              </a>

              <a
                href={`mailto:${SITE_META.email}`}
                className="group flex flex-col py-2 transition-opacity hover:opacity-85 lg:px-8"
              >
                <Mail className="h-5 w-5 text-[#07A3B1]" strokeWidth={1.6} />
                <p className="mt-4 text-xs text-[#5C7278]">Email</p>
                <p className="mt-1 text-sm font-semibold text-[#1D323A] group-hover:text-[#07A3B1]">
                  {SITE_META.email}
                </p>
              </a>

              <div className="flex flex-col py-2 lg:px-8">
                <MapPin className="h-5 w-5 text-[#07A3B1]" strokeWidth={1.6} />
                <p className="mt-4 text-xs text-[#5C7278]">Singapore office</p>
                <p className="mt-1 text-sm font-semibold text-[#1D323A]">
                  {SITE_META.officeAddress}
                </p>
              </div>

              <div className="flex flex-col py-2 lg:pl-8">
                <Clock className="h-5 w-5 text-[#07A3B1]" strokeWidth={1.6} />
                <p className="mt-4 text-xs text-[#5C7278]">
                  Hours &amp; languages
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1D323A]">
                  {SITE_META.hours}
                </p>
              </div>
            </div>

            <p className="mt-8 flex items-center gap-2 text-xs text-[#5C7278]">
              <Globe2 className="h-4 w-4 text-[#07A3B1]" strokeWidth={1.6} />
              <span>
                In-house languages: {SITE_META.languages} · Singapore &amp;
                Malaysia
              </span>
            </p>
          </div>
        </div>
      </section>

      <GetStartedSection />
    </div>
  );
}
