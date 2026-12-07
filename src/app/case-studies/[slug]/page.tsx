import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import {
  CASE_STUDIES,
  CASE_STUDIES_BY_SLUG,
  type CaseStudy,
} from "@/data/case-studies-data";
import { TactileButton } from "@/components/ui/TactileButton";

export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = CASE_STUDIES_BY_SLUG[slug];
  if (!item) return { title: "Case Study | Fiture Health" };
  const firstPara =
    item.sections[0]?.paragraphs?.[0] ??
    `${item.industry} healthcare marketing case study by Fiture Health Singapore.`;
  return {
    title: `${item.title} | Fiture Health`,
    description: firstPara.slice(0, 155),
    alternates: { canonical: `/case-studies/${item.slug}` },
    openGraph: {
      title: `${item.title} | Fiture Health`,
      description: firstPara.slice(0, 155),
      url: `/case-studies/${item.slug}`,
    },
  };
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono-tech inline-flex items-center gap-2 text-xs text-teal-700">
      <span className="h-1.5 w-1.5 shrink-0 bg-[#07A3B1]" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

function getHeroVisual(item: CaseStudy): { src: string; alt: string } {
  if (item.named && item.media?.images && item.media.images.length > 0) {
    return {
      src: item.media.images[0],
      alt: `${item.brand ?? item.title} healthcare campaign visual`,
    };
  }
  if (item.named && item.media?.videos && item.media.videos.length > 0) {
    return {
      src: item.media.videos[0].poster,
      alt: `${item.brand ?? item.title} campaign frame`,
    };
  }
  return {
    src: item.neutralImage ?? "/images/clinics/specialist-clinic.jpg",
    alt: item.neutralAlt ?? "Singapore medical clinic environment",
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = CASE_STUDIES_BY_SLUG[slug];

  if (!item) {
    notFound();
  }

  const heroVisual = getHeroVisual(item);
  const hasStatTiles = Boolean(
    item.results && item.results.length > 0 && item.disclaimer
  );

  // Group stat tiles if case has named performance groups (e.g. Case 7: Google Ads + Social Media)
  const tileGroups = hasStatTiles
    ? Array.from(
        new Set(item.results!.map((r) => r.group ?? "Key Performance Indicators"))
      ).map((groupName) => ({
        groupName,
        hasExplicitGroup: item.results!.some((r) => Boolean(r.group)),
        tiles: item.results!.filter(
          (r) => (r.group ?? "Key Performance Indicators") === groupName
        ),
      }))
    : [];

  const related = CASE_STUDIES.filter((cs) => cs.slug !== item.slug).slice(0, 3);

  const creativeWorkJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: item.title,
    about: item.industry,
    creator: {
      "@type": "Organization",
      name: "Fiture Health",
      legalName: "FITURE HEALTH PTE. LTD.",
    },
    url: `https://fiturehealth.com/case-studies/${item.slug}`,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://fiturehealth.com/" },
      { "@type": "ListItem", position: 2, name: "Case Studies", item: "https://fiturehealth.com/case-studies" },
      { "@type": "ListItem", position: 3, name: item.title, item: `https://fiturehealth.com/case-studies/${item.slug}` },
    ],
  };

  const faqJsonLd =
    item.faqs && item.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: item.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <div className="bg-background text-[#1D323A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      {/* BAND 1 — HERO & PROFILE META LIST */}
      <section
        data-nav-theme="light"
        className="bg-grad-ice relative overflow-hidden pt-32 pb-16 text-[#1D323A] sm:pt-36 sm:pb-20"
      >
        <div className="xweather-container relative z-10">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-teal-700 transition-colors hover:text-[#1D323A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Resources / Case Studies</span>
          </Link>

          <div className="mt-6 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="font-mono-tech text-xs text-teal-700">
                {item.eyebrow ?? `${item.industry}${item.named && item.brand ? ` · ${item.brand}` : ""}`}
              </p>
              <h1 className="font-heading mt-3 text-[2.15rem] font-light leading-[1.08] tracking-[-0.035em] text-[#1D323A] sm:text-[3.1rem]">
                {item.title}
              </h1>

              {item.profile.length > 0 && (
                <dl className="glass-card mt-8 divide-y divide-teal-900/10 p-6">
                  {item.profile.map((meta) => (
                    <div
                      key={`${meta.label}-${meta.value}`}
                      className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[160px_1fr] sm:gap-4"
                    >
                      <dt className="font-mono-tech text-xs font-medium text-teal-700">
                        {meta.label}
                      </dt>
                      <dd className="text-sm leading-relaxed text-[#1D323A]">
                        {meta.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="glass-card overflow-hidden p-3">
                <div className="aspect-[16/11] w-full overflow-hidden rounded-2xl bg-[#E5FFFF]">
                  <img
                    src={heroVisual.src}
                    alt={heroVisual.alt}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <TactileButton href="/contact" variant="primary" size="md">
                  Speak to Fiture Health
                </TactileButton>
                <Link
                  href="/case-studies"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 hover:text-[#1D323A]"
                >
                  <span>All case studies</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2 — VERIFIED STAT TILES (ONLY WHEN DISCLAIMER EXISTS) */}
      {hasStatTiles && (
        <section
          data-nav-theme="light"
          className="bg-grad-mint-sky border-y border-[#CFE5E2] py-16 sm:py-20"
        >
          <div className="xweather-container">
            <SectionLabel>The Results</SectionLabel>
            <div className="mt-6 space-y-10">
              {tileGroups.map((grp) => (
                <div key={grp.groupName}>
                  {grp.hasExplicitGroup && (
                    <h2 className="font-heading mb-4 text-xl font-medium tracking-[-0.02em] text-[#1D323A]">
                      {grp.groupName}
                    </h2>
                  )}
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {grp.tiles.map((tile, idx) => (
                      <div
                        key={`${tile.value}-${tile.label}-${idx}`}
                        className="glass-card flex h-full flex-col justify-between p-6"
                      >
                        <p className="font-heading text-3xl font-medium tracking-[-0.03em] text-teal-800 sm:text-4xl">
                          {tile.value}
                        </p>
                        <p className="mt-2 text-sm leading-snug text-[#1D323A]">
                          {tile.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            {/* Mandatory verbatim italic disclaimer directly under the numbers */}
            <p className="mt-6 max-w-4xl text-xs italic leading-relaxed text-[#506C73]">
              {item.disclaimer}
            </p>
          </div>
        </section>
      )}

      {/* BAND 3 — NAMED BRAND MEDIA GALLERY (STRICTLY ONLY FOR NAMED CASES 12–16) */}
      {item.named &&
        item.media &&
        ((item.media.videos && item.media.videos.length > 0) ||
          (item.media.images && item.media.images.length > 0)) && (
          <section
            data-nav-theme="light"
            className="border-b border-[#D9E2E0] bg-white py-16 sm:py-20"
          >
            <div className="xweather-container">
              <SectionLabel>Campaign Creative</SectionLabel>
              <h2 className="font-heading mt-3 text-2xl font-light tracking-[-0.03em] text-[#1D323A] sm:text-3xl">
                {item.brand} visual assets
              </h2>

              {item.media.videos && item.media.videos.length > 0 && (
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {item.media.videos.map((vid, idx) => (
                    <div
                      key={vid.src}
                      className="overflow-hidden rounded-2xl border border-[#CFE5E2] bg-teal-950/95"
                    >
                      <video
                        src={vid.src}
                        poster={vid.poster}
                        muted
                        playsInline
                        loop
                        controls
                        preload={idx === 0 ? "metadata" : "none"}
                        aria-label={`${item.brand} campaign video ${idx + 1}`}
                        className="aspect-[9/14] w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}

              {item.media.images && item.media.images.length > 0 && (
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {item.media.images.map((src, idx) => (
                    <div
                      key={src}
                      className="overflow-hidden rounded-2xl border border-[#CFE5E2] bg-[#F5FFFF]"
                    >
                      <img
                        src={src}
                        alt={`${item.brand} campaign visual ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

      {/* BAND 4 — VERBATIM CASE STUDY SECTIONS */}
      <section data-nav-theme="light" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-4xl space-y-14 px-4 sm:px-6 lg:px-8">
          {item.sections.map((sec, sIdx) => (
            <div
              key={`${sec.heading}-${sIdx}`}
              className="border-b border-[#E3ECEA] pb-12 last:border-b-0 last:pb-0"
            >
              <SectionLabel>0{sIdx + 1}</SectionLabel>
              <h2 className="font-heading mt-3 text-2xl font-light tracking-[-0.03em] text-[#1D323A] sm:text-3xl">
                {sec.heading}
              </h2>

              {sec.paragraphs && sec.paragraphs.length > 0 && (
                <div className="mt-5 space-y-4 text-[15.5px] leading-[1.75] text-ink-secondary">
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>
              )}

              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="mt-6 divide-y divide-[#E3ECEA] border-t border-b border-[#E3ECEA]">
                  {sec.bullets.map((b, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-3 py-4 text-[15px] leading-relaxed text-ink-secondary"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#07A3B1]" />
                      <span>
                        {b.lead && (
                          <strong className="font-medium text-[#1D323A]">
                            {b.lead} —{" "}
                          </strong>
                        )}
                        {b.text}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* BAND 5 — FAQS (IF PRESENT) */}
      {item.faqs && item.faqs.length > 0 && (
        <section
          data-nav-theme="light"
          className="bg-grad-ice border-t border-[#D9E2E0] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <SectionLabel>FAQs</SectionLabel>
            <h2 className="font-heading mt-3 text-2xl font-light tracking-[-0.03em] text-[#1D323A] sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 space-y-4">
              {item.faqs.map((faq) => (
                <div key={faq.question} className="glass-card p-6">
                  <h3 className="font-heading text-lg font-medium text-[#1D323A]">
                    {faq.question}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* BAND 6 — VERBATIM BOILERPLATE & CTA BAND */}
      <section
        data-nav-theme="dark"
        className="bg-grad-hero py-16 text-white sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="glass-card--teal rounded-3xl p-8 sm:p-10">
            {item.closing && item.closing.length > 0 ? (
              <>
                <h2 className="font-heading text-2xl font-light tracking-[-0.03em] text-white sm:text-3xl">
                  {item.closing[0]}
                </h2>
                <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-ice-100/90">
                  {item.closing.slice(1).map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </>
            ) : (
              <h2 className="font-heading text-2xl font-light tracking-[-0.03em] text-white sm:text-3xl">
                Ready to build a structured marketing strategy for your clinic?
              </h2>
            )}
            <div className="mt-7">
              <TactileButton href="/contact" variant="mint" size="md">
                Speak to Fiture Health
              </TactileButton>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 7 — RELATED CASE STUDIES */}
      <section data-nav-theme="light" className="bg-white py-16 sm:py-24">
        <div className="xweather-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionLabel>Related Case Studies</SectionLabel>
              <h2 className="font-heading mt-3 text-2xl font-light tracking-[-0.03em] text-[#1D323A] sm:text-3xl">
                More healthcare marketing case studies
              </h2>
            </div>
            <Link
              href="/case-studies"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 hover:text-[#1D323A]"
            >
              <span>All 16 case studies</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {related.map((cs) => {
              const img = getHeroVisual(cs);
              return (
                <Link
                  key={cs.slug}
                  href={`/case-studies/${cs.slug}`}
                  className="group flex flex-col border-b border-[#D9E2E0] pb-6 transition-colors hover:border-[#07A3B1]"
                >
                  <span className="mb-3 w-fit rounded-full border border-[#D4E4E1] bg-background px-3 py-0.5 font-mono-tech text-[11px] text-teal-700">
                    {cs.industry}
                  </span>
                  <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[#E9F2F0]">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="font-heading mt-4 text-lg font-normal leading-snug text-[#1D323A] transition-colors group-hover:text-teal-700">
                    {cs.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-teal-700">
                    <span>Read case study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
