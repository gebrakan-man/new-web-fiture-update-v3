import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_WEBSITES } from "@/data/portfolio-data";
import { TactileButton } from "@/components/ui/TactileButton";

export const metadata: Metadata = {
  title: "Medical Web Design & Development Portfolio | Fiture Health",
  description:
    "Your website is often your patient's first consultation. Explore custom clinic, doctor and healthcare websites designed and developed by Fiture Health.",
  alternates: { canonical: "/portfolio/web-design-development" },
  openGraph: {
    title: "Medical Web Design & Development Portfolio | Fiture Health",
    description:
      "Custom healthcare and medical clinic websites designed to attract patients, build trust and drive enquiries.",
    url: "/portfolio/web-design-development",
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

export default function WebDesignPortfolioPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://fiturehealth.com/" },
      { "@type": "ListItem", position: 2, name: "Our Portfolio", item: "https://fiturehealth.com/portfolio" },
      {
        "@type": "ListItem",
        position: 3,
        name: "Web Design & Development",
        item: "https://fiturehealth.com/portfolio/web-design-development",
      },
    ],
  };

  return (
    <div className="bg-background text-[#1D323A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* HERO (Verbatim from Website Design tab 29) */}
      <section
        data-nav-theme="light"
        className="bg-grad-ice pt-32 pb-16 sm:pt-40 sm:pb-20"
      >
        <div className="xweather-container">
          <SectionLabel>Web Design &amp; Development Portfolio</SectionLabel>
          <div className="mt-4 grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            <div>
              <h1 className="font-heading text-[2.35rem] font-light leading-[1.06] tracking-[-0.04em] text-[#1D323A] sm:text-[3.5rem]">
                Your Website Is Often Your Patient&apos;s First Consultation.
              </h1>
            </div>
            <div className="space-y-5 lg:max-w-md lg:justify-self-end">
              <p className="text-[15.5px] leading-relaxed text-ink-secondary">
                At Fiture Health, we design and develop websites for doctors,
                medical clinics, pharmaceutical companies and healthcare brands
                that combine brand identity, user experience, search visibility
                and commercial objectives.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <TactileButton href="/contact" variant="primary" size="md">
                  Let&apos;s Build Your Website
                </TactileButton>
                <Link
                  href="/services/medical-clinic-healthcare-website-design"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 hover:text-[#1D323A]"
                >
                  <span>Website design service</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WEBSITE PORTFOLIO GRID */}
      <section
        data-nav-theme="light"
        className="bg-grad-mint-sky border-y border-[#CFE5E2] py-16 sm:py-24"
      >
        <div className="xweather-container">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionLabel>Selected Healthcare Websites</SectionLabel>
              <h2 className="font-heading mt-3 text-3xl font-light tracking-[-0.03em] text-[#1D323A] sm:text-4xl">
                Websites designed to attract patients, build trust and drive
                enquiries.
              </h2>
            </div>
            <p className="font-mono-tech text-xs text-[#506C73]">
              {PORTFOLIO_WEBSITES.length} showcases
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_WEBSITES.map((site) => (
              <Link
                key={site.id}
                href={site.href ?? "/contact"}
                className="glass-card glass-card--interactive group flex h-full flex-col overflow-hidden p-5"
              >
                <div className="aspect-[16/11] w-full overflow-hidden rounded-2xl bg-ice">
                  <img
                    src={site.image}
                    alt={`${site.brand} — ${site.category}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 flex flex-1 items-end justify-between gap-3">
                  <div>
                    <p className="font-mono-tech text-[11px] text-teal-700">
                      {site.category}
                    </p>
                    <h3 className="font-heading mt-1 text-xl font-medium tracking-[-0.02em] text-[#1D323A] transition-colors group-hover:text-teal-700">
                      {site.brand}
                    </h3>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-teal-700/25 text-teal-800 transition-all group-hover:border-teal-700 group-hover:bg-teal-700 group-hover:text-white">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section data-nav-theme="dark" className="bg-grad-hero py-16 text-white sm:py-24">
        <div className="xweather-container">
          <div className="glass-card--teal flex flex-col items-start justify-between gap-6 rounded-3xl p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-2xl">
              <h2 className="font-heading text-2xl font-light tracking-[-0.03em] text-white sm:text-3xl">
                Ready for the Future? Meet Fiture Health.
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ice-100/90">
                Your website should reflect where your healthcare business is
                going, not just where it is today.
              </p>
            </div>
            <TactileButton href="/contact" variant="mint" size="md">
              Start Planning Your Website
            </TactileButton>
          </div>
        </div>
      </section>
    </div>
  );
}
