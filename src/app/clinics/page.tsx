import React from "react";
import type { Metadata } from "next";
import { ClinicsOverview } from "@/components/pages/ClinicsOverview";

export const metadata: Metadata = {
  title: "Clinics & Healthcare Specialties",
  description:
    "Specialised healthcare marketing strategies for aesthetic, orthopaedic, dental, eye, paediatric clinics, doctors and medical groups in Singapore.",
};

export default function ClinicsPage() {
  return <ClinicsOverview />;
}
