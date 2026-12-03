import React from "react";
import { XweatherHero } from "@/components/home/XweatherHero";
import { CustomersMarqueeSection } from "@/components/home/CustomersMarqueeSection";
import { ClinicalImpactSection } from "@/components/home/ClinicalImpactSection";
import { WorkspaceSection } from "@/components/home/WorkspaceSection";
import { SolutionsPipelineSection } from "@/components/home/SolutionsPipelineSection";
import { InsightsSection } from "@/components/home/InsightsSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { AboutSection } from "@/components/home/AboutSection";
import { FaqSection } from "@/components/home/FaqSection";
import { GetStartedSection } from "@/components/home/GetStartedSection";

export default function HomePage() {
  return (
    <>
      <XweatherHero />
      <CustomersMarqueeSection />
      <ClinicalImpactSection />
      <WorkspaceSection />
      <SolutionsPipelineSection />
      <InsightsSection />
      <HowItWorksSection />
      <AboutSection />
      <FaqSection />
      <GetStartedSection />
    </>
  );
}
