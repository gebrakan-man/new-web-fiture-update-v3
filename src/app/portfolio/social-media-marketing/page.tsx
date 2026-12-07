import React from "react";
import type { Metadata } from "next";
import { PortfolioSocialShowcase } from "@/components/pages/PortfolioSocialShowcase";

export const metadata: Metadata = {
  title: "Social Media Marketing Portfolio | Fiture Health",
  description:
    "Explore Fiture Health's social media marketing campaigns, doctor-led reels and healthcare brand stories across Singapore and Malaysia.",
  alternates: { canonical: "/portfolio/social-media-marketing" },
  openGraph: {
    title: "Social Media Marketing Portfolio | Fiture Health",
    description:
      "Real social media campaigns, doctor-led videos and creative production across Singapore and Malaysia healthcare brands.",
    url: "/portfolio/social-media-marketing",
  },
};

export default function SocialMediaPortfolioPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://fiturehealth.com/" },
      { "@type": "ListItem", position: 2, name: "Our Portfolio", item: "https://fiturehealth.com/portfolio" },
      {
        "@type": "ListItem",
        position: 3,
        name: "Social Media Marketing",
        item: "https://fiturehealth.com/portfolio/social-media-marketing",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PortfolioSocialShowcase />
    </>
  );
}
