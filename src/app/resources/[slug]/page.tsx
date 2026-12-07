import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock } from "lucide-react";
import { RESOURCES_ARTICLES, SERVICE_GROUPS } from "@/data/site-data";
import { TactileButton } from "@/components/ui/TactileButton";

export function generateStaticParams() {
  return RESOURCES_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = RESOURCES_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Healthcare Guide | Fiture Health" };
  return {
    title: `${article.title} | Fiture Health`,
    description: article.excerpt,
  };
}

function XweatherLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono-tech inline-flex items-center gap-2 text-xs text-[#07A3B1]">
      <span className="h-1.5 w-1.5 shrink-0 bg-[#07A3B1]" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export default async function ResourceArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = RESOURCES_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = RESOURCES_ARTICLES.filter(
    (a) => a.slug !== article.slug
  );
  const recommendedServices = SERVICE_GROUPS.slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    author: { "@type": "Organization", name: "Fiture Health" },
    publisher: { "@type": "Organization", name: "Fiture Health" },
    mainEntityOfPage: `https://fiturehealth.com/resources/${article.slug}`,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://fiturehealth.com/" },
      { "@type": "ListItem", position: 2, name: "Resources", item: "https://fiturehealth.com/resources" },
      { "@type": "ListItem", position: 3, name: article.title, item: `https://fiturehealth.com/resources/${article.slug}` },
    ],
  };

  return (
    <div className="bg-background pt-[var(--header-height)] text-[#1D323A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* ================================================================
       * BAND 1 — XWEATHER EDITORIAL ARTICLE HERO (renewable_0.png)
       * ================================================================ */}
      <section
        data-nav-theme="light"
        className="bg-background pt-12 pb-14 sm:pt-18 sm:pb-20"
      >
        <div className="xweather-container">
          <Link
            href="/resources"
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#07A3B1] transition-colors hover:text-[#1D323A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Resources / {article.category}</span>
          </Link>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
            <div>
              <h1 className="font-heading text-[2.25rem] font-light leading-[1.08] tracking-[-0.04em] text-[#1D323A] sm:text-[3.35rem]">
                {article.title}
              </h1>
            </div>

            <div className="space-y-4 lg:max-w-md lg:justify-self-end">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#5C7278]">
                <span className="rounded-[4px] border border-[#D4E4E1] bg-white px-2.5 py-0.5 font-mono-tech text-[#07A3B1]">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {article.readTime}
                </span>
                <span>· {article.date}</span>
              </div>
              <p className="text-[15.5px] leading-[1.68] text-ink-secondary">
                {article.excerpt}
              </p>
            </div>
          </div>

          <div className="mt-12 overflow-hidden rounded-xl bg-[#E9F2F0] sm:mt-16">
            <img
              src={article.image}
              alt={article.title}
              className="aspect-[16/8] w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 2 — 12-COL EDITORIAL BRIEF & STICKY KEY TAKEAWAYS LEDGER
       * ================================================================ */}
      <section data-nav-theme="light" className="bg-white py-20 sm:py-28">
        <div className="xweather-container">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left 4-col Sticky Key Takeaways Ledger */}
            <aside className="lg:sticky lg:top-28 lg:col-span-4">
              <XweatherLabel>Executive summary</XweatherLabel>
              <h2 className="font-heading mt-3 text-2xl font-light tracking-[-0.025em] text-[#1D323A]">
                Key takeaways for Singapore clinic teams
              </h2>

              <ul className="mt-6 divide-y divide-[#D9E2E0] border-t border-b border-[#D9E2E0]">
                {article.takeaways.map((t, idx) => (
                  <li key={t} className="flex items-start gap-3 py-4 text-sm">
                    <span className="font-mono-tech mt-0.5 text-xs text-[#07A3B1]">
                      0{idx + 1}
                    </span>
                    <span className="leading-relaxed text-ink-secondary">{t}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <TactileButton href="/contact" variant="primary" size="md">
                  Discuss with our strategists
                </TactileButton>
              </div>
            </aside>

            {/* Right 8-col Main Clinical Editorial Prose */}
            <article className="lg:col-span-8">
              <XweatherLabel>Clinical marketing brief</XweatherLabel>
              <div className="mt-6 space-y-6 text-base leading-[1.8] text-ink-secondary sm:text-[17px]">
                {article.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {/* Practical Implementation Checklist (Hairline Ledger) */}
              <div className="mt-14 border-t border-[#D9E2E0] pt-10">
                <h3 className="font-heading text-2xl font-light tracking-[-0.025em] text-[#1D323A]">
                  How Fiture Health applies this in practice
                </h3>
                <ul className="mt-6 space-y-3.5 text-[15px] text-[#1D323A]">
                  {article.takeaways.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#07A3B1]" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                {article.officialReference && (
                  <div className="mt-8 border-t border-[#E3ECEA] pt-6">
                    <a
                      href={article.officialReference}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#07A3B1] hover:text-[#1D323A]"
                    >
                      <span>Browse full Fiture Health articles archive</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                )}
              </div>

              {/* Connected Services Mini Hairline Strip */}
              <div className="mt-14 border-t border-[#D9E2E0] pt-10">
                <XweatherLabel>Connected capabilities</XweatherLabel>
                <div className="mt-6 grid gap-x-8 gap-y-1 sm:grid-cols-3">
                  {recommendedServices.map((svc) => (
                    <Link
                      key={svc.id}
                      href={svc.href}
                      className="group border-b border-[#D9E2E0] py-5 transition-colors hover:border-[#07A3B1]"
                    >
                      <p className="font-heading text-base font-medium text-[#1D323A] group-hover:text-[#07A3B1]">
                        {svc.shortTitle}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#5C7278]">
                        {svc.tagline}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ================================================================
       * BAND 3 — RELATED GUIDES (Exact Xweather 3-Col Hairline Grid)
       * ================================================================ */}
      <section
        data-nav-theme="light"
        className="border-t border-[#E3ECEA] bg-background py-20 sm:py-24"
      >
        <div className="xweather-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <XweatherLabel>Related resources</XweatherLabel>
              <h2 className="font-heading mt-3 text-3xl font-light tracking-[-0.03em] text-[#1D323A]">
                More healthcare marketing briefs
              </h2>
            </div>
            <Link
              href="/resources"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#07A3B1] hover:text-[#1D323A]"
            >
              <span>All resources</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/resources/${rel.slug}`}
                className="group flex flex-col border-b border-[#D9E2E0] pb-6 transition-colors hover:border-[#07A3B1]"
              >
                <div className="mb-3 flex items-center justify-between text-xs">
                  <span className="rounded-[4px] border border-[#D4E4E1] bg-white px-2.5 py-0.5 font-mono-tech text-[#07A3B1]">
                    {rel.category}
                  </span>
                  <span className="text-[#5C7278]">{rel.readTime}</span>
                </div>
                <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[#E9F2F0]">
                  <img
                    src={rel.image}
                    alt={rel.title}
                    className="h-full w-full object-cover transition-transform duration-600 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="font-heading mt-4 text-xl font-light leading-snug text-[#1D323A] group-hover:text-[#07A3B1]">
                  {rel.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-[#5C7278]">
                  {rel.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
