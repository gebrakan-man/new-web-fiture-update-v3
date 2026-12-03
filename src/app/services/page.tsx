import React from "react";
import type { Metadata } from "next";
import { ServicesShowcase } from "@/components/pages/ServicesShowcase";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Fourteen specialised healthcare marketing capabilities — Medical SEO, Medical SEM, doctor-led video production, compliant Meta campaigns, and 450+ GP partnerships.",
};

export default function ServicesPage() {
  return <ServicesShowcase />;
}
