import React from "react";
import type { Metadata } from "next";
import { ServicesShowcase } from "@/components/pages/ServicesShowcase";

export const metadata: Metadata = {
  title: "Medical & Healthcare Marketing Services Singapore",
  description:
    "Fiture Health is a specialised medical and healthcare marketing agency in Singapore, combining healthcare expertise, original creative production, digital marketing and AI-driven strategies.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return <ServicesShowcase />;
}
