import type { MetadataRoute } from "next";
import { SERVICE_DETAIL_PAGES } from "@/data/services-detail-data";
import { CLINIC_SPECIALTY_SLUGS } from "@/data/clinics-data";
import { CASE_STUDIES } from "@/data/case-studies-data";
import { RESOURCES_ARTICLES } from "@/data/site-data";

const BASE = "https://fiturehealth.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/clinics",
    "/portfolio",
    "/portfolio/web-design-development",
    "/portfolio/social-media-marketing",
    "/case-studies",
    "/resources",
    "/contact",
    "/privacy",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${BASE}${route}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...Object.keys(SERVICE_DETAIL_PAGES).map((slug) => ({
      url: `${BASE}/services/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...CLINIC_SPECIALTY_SLUGS.map((slug) => ({
      url: `${BASE}/clinics/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...CASE_STUDIES.map((cs) => ({
      url: `${BASE}/case-studies/${cs.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...RESOURCES_ARTICLES.map((art) => ({
      url: `${BASE}/resources/${art.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
