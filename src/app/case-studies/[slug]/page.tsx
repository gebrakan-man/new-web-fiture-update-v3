import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { PORTFOLIO_CASES } from "@/data/site-data";
import { TactileButton } from "@/components/ui/TactileButton";

export function generateStaticParams() {
  return PORTFOLIO_CASES.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = PORTFOLIO_CASES.find((cs) => cs.slug === slug);
  return {
    title: item ? `${item.clinicName} — Case Study` : "Case Study",
    description: item?.goal,
  };
}

const DELIVERY_PHASES = [
  {
    step: "01",
    title: "Clinical audit & HCSA baseline",
    desc: "We map specialty search demand, existing patient touchpoints, and Singapore HCSA & MOH compliance boundaries before production begins.",
  },
  {
    step: "02",
    title: "Doctor-led filming & scripting",
    desc: "On-site clinic shoots scripted around real patient questions — calm pacing, clinical accuracy, and zero generic agency filler.",
  },
  {
    step: "03",
    title: "Search & compliant paid launch",
    desc: "Condition-level Medical SEO, GEO & AEO, Google Business hygiene, and Meta lead funnels engineered around high-intent consultation enquiries.",
  },
  {
    step: "04",
    title: "Monthly attribution & scaling",
    desc: "Transparent monthly reporting connecting organic authority and paid reach directly to clinic bookings and patient enquiries.",
  },
];

function XweatherLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono-tech inline-flex items-center gap-2 text-xs text-[#07A3B1]">
      <span className="h-1.5 w-1.5 shrink-0 bg-[#07A3B1]" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = PORTFOLIO_CASES.find((cs) => cs.slug === slug);

  if (!item) {
    notFound();
  }

  const others = PORTFOLIO_CASES.filter((cs) => cs.slug !== item.slug).slice(
    0,
    3
  );

  return (
    <div className="bg-background text-[#1D323A]">
      {/* BRIGHT FITURE BRAND HERO (Exact Xweather Protect geometry) */}
      <section
        data-nav-theme="light"
        className="relative flex min-h-[72svh] flex-col justify-end overflow-hidden bg-gradient-to-br from-[#F9FDFC] via-[#EAF6F4] to-[#CBE8F3] pt-32 pb-16 text-[#1D323A] sm:pb-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <img
            src={item.image}
            alt=""
            className="h-full w-full object-cover object-[center_25%] opacity-20 mix-blend-multiply"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(249,253,252,0.52) 0%, rgba(233,242,240,0.8) 55%, #E9F2F0 100%)",
            }}
          />
        </div>

        <div className="xweather-container relative z-10">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#07A3B1] transition-colors hover:text-[#1D323A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Work / Case studies</span>
          </Link>

          <div className="mt-6 grid items-end gap-8 pt-2 lg:mt-8 lg:grid-cols-12 lg:pt-4">
            <div className="lg:col-span-7">
              <p className="font-mono-tech text-xs text-[#07A3B1]">
                {item.segment} · Singapore
              </p>
              <h1 className="font-heading mt-3 text-[2.5rem] font-light leading-[1.06] tracking-[-0.04em] text-[#1D323A] sm:text-[3.75rem]">
                {item.clinicName}
              </h1>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <p className="text-[15.5px] leading-relaxed text-ink-secondary">
                {item.goal}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <TactileButton href="/contact" variant="primary" size="md">
                  Plan a similar strategy
                </TactileButton>
                <a
                  href={item.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#07A3B1] transition-colors hover:text-[#1D323A]"
                >
                  <span>Official entry</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
       * DELIVERED SCOPE — Borderless 2-column editorial layout
       * ================================================================ */}
      <section data-nav-theme="light" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 md:grid-cols-[1.05fr_0.95fr] md:gap-16">
            <div>
              <XweatherLabel>Delivered scope</XweatherLabel>
              <h2 className="font-heading mt-4 text-3xl font-light leading-[1.12] tracking-[-0.03em] text-[#1D323A] sm:text-[2.5rem]">
                Built for HCSA-aligned patient trust.
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.68] text-ink-secondary">
                {item.contextNote}
              </p>

              <ul className="mt-7 divide-y divide-[#E3ECEA] border-t border-b border-[#E3ECEA] text-sm text-[#1D323A]">
                {item.delivered.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 py-3.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#07A3B1]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-xs text-[#5C7278]">
                Compliance:{" "}
                <span className="font-medium text-[#07A3B1]">
                  HCSA &amp; MOH reviewed
                </span>{" "}
                · Metrics kept confidential per clinic policy
              </p>
            </div>

            <div className="mx-auto w-full max-w-[360px]">
              <div className="overflow-hidden rounded-[1.5rem] bg-[#E9F2F0] shadow-[0_24px_56px_-26px_rgba(7,123,136,0.22)]">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.clinicName}
                    className="h-full w-full object-cover object-[center_20%]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
       * EXECUTION CADENCE — Exact Xweather Horizontal Hairline Timeline
       * ================================================================ */}
      <section
        data-nav-theme="light"
        className="border-t border-[#E3ECEA] bg-background py-20 text-[#1D323A] sm:py-28"
      >
        <div className="xweather-container">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <XweatherLabel>Execution cadence</XweatherLabel>
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-heading text-3xl font-light tracking-[-0.035em] text-[#1D323A] sm:text-4xl">
                How we execute for your clinic
              </h2>
            </div>
          </div>

          <div className="mt-16 grid gap-10 border-t border-[#D9E2E0] pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {DELIVERY_PHASES.map((p) => (
              <div key={p.title} className="relative flex flex-col">
                <span
                  aria-hidden="true"
                  className="mb-5 hidden h-2 w-2 -translate-y-[36px] bg-white ring-1 ring-[#07A3B1] lg:block"
                />
                <div className="inline-flex w-fit items-center overflow-hidden rounded-[4px] border border-[#CFE5E2] bg-white text-xs">
                  <span className="border-r border-[#CFE5E2] px-2.5 py-1.5 font-mono-tech text-[#07A3B1]">
                    {p.step}
                  </span>
                  <span className="px-3 py-1.5 font-medium text-[#1D323A]">
                    {p.title}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-[1.68] text-[#5C7278]">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
       * MORE CLINIC TRANSFORMATIONS (Exact Xweather 3-Col Hairline Strip)
       * ================================================================ */}
      <section data-nav-theme="light" className="bg-white py-20 sm:py-24">
        <div className="xweather-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <XweatherLabel>Related work</XweatherLabel>
              <h3 className="font-heading mt-3 text-2xl font-light tracking-[-0.03em] text-[#1D323A] sm:text-3xl">
                More clinic transformations
              </h3>
            </div>
            <Link
              href="/case-studies"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#07A3B1] hover:text-[#1D323A]"
            >
              <span>All 9 cases</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {others.map((cs) => (
              <Link
                key={cs.slug}
                href={`/case-studies/${cs.slug}`}
                className="group flex flex-col border-b border-[#D9E2E0] pb-6 transition-colors hover:border-[#07A3B1]"
              >
                <div className="mb-3 flex items-center justify-between text-xs">
                  <span className="rounded-[4px] border border-[#D4E4E1] bg-background px-2.5 py-0.5 font-mono-tech text-[#07A3B1]">
                    {cs.segment}
                  </span>
                </div>
                <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[#E9F2F0]">
                  <img
                    src={cs.image}
                    alt={cs.clinicName}
                    className="h-full w-full object-cover object-[center_18%] transition-transform duration-600 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <h4 className="font-heading mt-4 text-xl font-normal text-[#1D323A] transition-colors group-hover:text-[#07A3B1]">
                  {cs.clinicName}
                </h4>
              </Link>
            ))}
          </div>

          {/* Xweather Horizontal Bottom Next-Step Strip */}
          <div className="mt-20 grid items-center gap-8 border-t border-[#D9E2E0] pt-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <XweatherLabel>Next step</XweatherLabel>
            </div>
            <div className="grid items-center gap-7 border-b border-[#D9E2E0] pb-12 sm:grid-cols-[240px_1fr] lg:col-span-8">
              <div className="overflow-hidden rounded-xl bg-[#E9F2F0]">
                <img
                  src="/images/clinics/specialist-clinic.jpg"
                  alt="Plan your clinic marketing strategy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div>
                <h2 className="font-heading text-2xl font-light leading-snug tracking-[-0.025em] text-[#1D323A] sm:text-[1.85rem]">
                  Ready to build a similar patient acquisition system for your
                  clinic?
                </h2>
                <p className="mt-2.5 text-sm leading-[1.65] text-[#5C7278]">
                  Share your clinical goals and target treatments with our
                  Singapore healthcare marketing team.
                </p>
                <div className="mt-5">
                  <TactileButton href="/contact" variant="primary" size="md">
                    Let&apos;s Strategise Your Growth
                  </TactileButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
