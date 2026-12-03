import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CaseStudiesExplorer } from "@/components/pages/CaseStudiesExplorer";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Explore nine verified Fiture Health portfolio engagements across aesthetic clinics, specialist doctors, and medical groups in Singapore and Malaysia.",
};

export default function CaseStudiesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-32 text-sm text-[#506C73]">
          Loading case studies...
        </div>
      }
    >
      <CaseStudiesExplorer />
    </Suspense>
  );
}
