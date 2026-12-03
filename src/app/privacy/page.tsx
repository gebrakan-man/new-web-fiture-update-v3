import React from "react";
import type { Metadata } from "next";
import { SITE_META } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Fiture Health collects, uses, and protects enquiry and client contact data in Singapore.",
};

const SECTIONS = [
  {
    id: "who-we-are",
    title: "1. Who we are",
    body: [
      `Fiture Health (${SITE_META.officeAddress}) is a Singapore-headquartered healthcare marketing agency serving clinics, specialist doctors, medical groups, and healthcare brands across Singapore and Malaysia.`,
      `For privacy enquiries, reach us at ${SITE_META.email}.`,
    ],
  },
  {
    id: "data-collected",
    title: "2. Information we collect",
    body: [
      "When you request a strategy session, download a capability deck, or contact us via email or WhatsApp, we collect the details you provide — such as your name, role, clinic name, work email, phone number, and project goals.",
      "We do not collect sensitive patient medical records through this marketing website.",
    ],
  },
  {
    id: "how-we-use",
    title: "3. How we use your information",
    body: [
      "We use submitted enquiry details solely to respond to your consultation request, prepare tailored healthcare marketing proposals, and manage ongoing clinic engagements.",
      "We never sell or rent your contact details to third parties.",
    ],
  },
  {
    id: "pdpa-and-security",
    title: "4. PDPA alignment & security",
    body: [
      "Fiture Health handles personal data in accordance with Singapore's Personal Data Protection Act (PDPA). Access to enquiry information is restricted to our Singapore strategy and account team.",
    ],
  },
  {
    id: "your-rights",
    title: "5. Access, correction & withdrawal",
    body: [
      `You may request access to, correction of, or deletion of your contact details at any time by emailing ${SITE_META.email}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="bg-[#F7F8F7] pt-[var(--header-height)]">
      <section data-nav-theme="light" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl border-b border-[#D9E2E0] pb-10">
            <p className="font-mono-tech text-xs text-[#0A7B88]">
              Last updated · August 2024 (Reviewed 2026)
            </p>
            <h1 className="font-heading mt-3 text-4xl font-light tracking-[-0.04em] text-[#062830] sm:text-5xl">
              Privacy policy
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#506C73]">
              How Fiture Health collects, uses, and safeguards clinic enquiry
              information across our Singapore website and consultation channels.
            </p>
          </div>

          {/* Exact Gridora /privacy 2-column layout with sticky "On this page" TOC */}
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="sticky top-28 rounded-2xl border border-[#D9E2E0] bg-white p-6">
                <p className="font-mono-tech text-xs text-[#506C73]">
                  On this page
                </p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {SECTIONS.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="text-[#324E55] transition-colors hover:text-[#0A7B88]"
                      >
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <div className="space-y-10 lg:col-span-8">
              {SECTIONS.map((s) => (
                <section
                  key={s.id}
                  id={s.id}
                  className="scroll-mt-28 rounded-[1.5rem] border border-[#D9E2E0] bg-white p-7 sm:p-8"
                >
                  <h2 className="font-heading text-xl font-medium tracking-tight text-[#062830]">
                    {s.title}
                  </h2>
                  <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-[#324E55]">
                    {s.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
