import React from "react";
import type { Metadata } from "next";
import { HOME_METADATA } from "@/data/home-data";
import { XweatherHero } from "@/components/home/XweatherHero";
import { ImpactNumbersSection } from "@/components/home/ImpactNumbersSection";
import { CustomersMarqueeSection } from "@/components/home/CustomersMarqueeSection";
import { ClinicalImpactSection } from "@/components/home/ClinicalImpactSection";
import { WorkspaceSection } from "@/components/home/WorkspaceSection";
import { SolutionsPipelineSection } from "@/components/home/SolutionsPipelineSection";
import { InsightsSection } from "@/components/home/InsightsSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { AboutSection } from "@/components/home/AboutSection";
import { InsightsTeaser } from "@/components/home/InsightsTeaser";
import { FaqSection } from "@/components/home/FaqSection";
import { GetStartedSection } from "@/components/home/GetStartedSection";

export const metadata: Metadata = {
  title: {
    absolute: HOME_METADATA.title,
  },
  description: HOME_METADATA.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: HOME_METADATA.title,
    description: HOME_METADATA.description,
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      <XweatherHero />
      <ImpactNumbersSection />
      <CustomersMarqueeSection />
      <ClinicalImpactSection />
      <WorkspaceSection />
      <SolutionsPipelineSection />
      <InsightsSection />
      <HowItWorksSection />
      <AboutSection />
      <InsightsTeaser />
      <FaqSection />
      <GetStartedSection />
    </>
  );
}
