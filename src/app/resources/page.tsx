import React from "react";
import type { Metadata } from "next";
import { ResourcesHub } from "@/components/pages/ResourcesHub";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Healthcare marketing playbooks, HCSA advertising compliance guides, and Medical SEO articles for Singapore clinics.",
};

export default function ResourcesPage() {
  return <ResourcesHub />;
}
