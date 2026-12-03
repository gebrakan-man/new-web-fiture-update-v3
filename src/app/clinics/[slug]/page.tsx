import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  CLINIC_SPECIALTIES,
  CLINIC_SPECIALTY_SLUGS,
} from "@/data/clinics-data";
import { ClinicDetailPageTemplate } from "@/components/pages/ClinicDetailPageTemplate";

export function generateStaticParams() {
  return CLINIC_SPECIALTY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = CLINIC_SPECIALTIES[slug];
  if (!page) {
    return { title: "Clinic Specialties | Fiture Health" };
  }
  return {
    title: page.metaTitle,
    description: page.metaDescription,
  };
}

export default async function ClinicSpecialtyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = CLINIC_SPECIALTIES[slug];

  if (!page) {
    notFound();
  }

  return <ClinicDetailPageTemplate data={page} />;
}
