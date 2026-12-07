import React from "react";
import type { Metadata } from "next";
import { CaseStudiesExplorer } from "@/components/pages/CaseStudiesExplorer";

export const metadata: Metadata = {
  title: "Case Studies | Fiture Health",
  description:
    "Behind every campaign is a business objective, a marketing challenge and a story worth communicating. Explore 16 healthcare marketing case studies in Singapore and Malaysia.",
  alternates: { canonical: "/case-studies" },
  openGraph: {
    title: "Case Studies | Fiture Health",
    description:
      "Explore 16 healthcare marketing case studies across aesthetic, orthopaedic, dental, dermatology, mental health, GP, allied health, homecare and healthcare brands.",
    url: "/case-studies",
  },
};

export default function CaseStudiesPage() {
  return <CaseStudiesExplorer />;
}
