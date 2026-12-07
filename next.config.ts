import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    const oldSlugs = [
      "ezra-clinic",
      "illumia-medical",
      "dermally",
      "papilla",
      "redefine-perfection",
      "the-skincare-clinic",
      "betterlife-clinic",
      "stem-cell-first",
      "msdermatology",
    ];
    return oldSlugs.map((s) => ({
      source: `/case-studies/${s}`,
      destination: `/portfolio/social-media-marketing#${s}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
