import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  SERVICE_DETAIL_PAGES,
  SERVICE_SLUGS,
} from "@/data/services-detail-data";
import { ServiceDetailPageTemplate } from "@/components/pages/ServiceDetailPageTemplate";

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = SERVICE_DETAIL_PAGES[slug];
  if (!page) return {};
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = SERVICE_DETAIL_PAGES[slug];
  if (!page) {
    notFound();
  }
  return <ServiceDetailPageTemplate data={page} />;
}
