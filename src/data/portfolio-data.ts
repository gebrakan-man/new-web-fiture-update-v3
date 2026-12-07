import { ALL_BRAND_VIDEO_LIST, BRAND_VIDEO_GROUPS } from "@/data/media-manifest";

export interface PortfolioVideo {
  id: string;
  brand: string;
  brandSlug: string;
  src: string;
  poster: string;
  contentType: string;
  specialty: string;
}

export interface PortfolioWebsite {
  id: string;
  brand: string;
  category: string;
  image: string;
  href?: string;
}

const BRAND_META: Record<string, { contentType: string; specialty: string }> = {
  arte: { contentType: "Doctor Branding", specialty: "Aesthetics" },
  astria: { contentType: "Clinic Campaign", specialty: "Aesthetics" },
  betterlife: { contentType: "Medical Education", specialty: "Mental Health" },
  "cove-medispa": { contentType: "Treatment Explainer", specialty: "Aesthetics" },
  "cove-ortho": { contentType: "Medical Education", specialty: "Orthopaedic" },
  "crystal-tomato": { contentType: "Brand Campaign", specialty: "Healthcare Brand" },
  "elevate-dental": { contentType: "Patient Education", specialty: "Dental" },
  elixir: { contentType: "Clinic Campaign", specialty: "Aesthetics" },
  "eu-yan-sang": { contentType: "Brand Storytelling", specialty: "Healthcare Brand" },
  "eu-yan-sang-tcm": { contentType: "Medical Education", specialty: "TCM Clinic" },
  "ezra-clinic": { contentType: "Doctor Branding", specialty: "Women's Health" },
  fdc: { contentType: "Patient Education", specialty: "Dental" },
  ikare: { contentType: "Service Campaign", specialty: "Homecare" },
  "j-medical": { contentType: "Doctor Branding", specialty: "Medical Aesthetics" },
  "kj-therapy": { contentType: "Rehabilitation Showcase", specialty: "Allied Health" },
  linerase: { contentType: "Scientific Storytelling", specialty: "Pharma & Aesthetics" },
  mirae: { contentType: "Clinic Campaign", specialty: "Aesthetics" },
  "the-hera-clinic": { contentType: "Doctor Branding", specialty: "Aesthetics" },
  "the-skincare-clinic": { contentType: "Medical Education", specialty: "Dermatology" },
  ultimed: { contentType: "Clinic Campaign", specialty: "Medical Clinic" },
  visiopro: { contentType: "Brand Campaign", specialty: "Healthcare Brand" },
};

export const PORTFOLIO_VIDEOS: PortfolioVideo[] = ALL_BRAND_VIDEO_LIST.flatMap(
  (group) => {
    const meta = BRAND_META[group.slug] ?? {
      contentType: "Clinic Campaign",
      specialty: "Healthcare",
    };
    return group.clips.map((clip) => ({
      id: clip.id,
      brand: group.brand,
      brandSlug: group.slug,
      src: clip.src,
      poster: clip.poster,
      contentType: meta.contentType,
      specialty: meta.specialty,
    }));
  }
);

function pickFirstClip(
  slug: string,
  contentTypeOverride?: string
): PortfolioVideo | null {
  const grp = BRAND_VIDEO_GROUPS[slug];
  if (!grp || grp.clips.length === 0) return null;
  const meta = BRAND_META[slug] ?? {
    contentType: "Clinic Campaign",
    specialty: "Healthcare",
  };
  return {
    id: grp.clips[0].id,
    brand: grp.brand,
    brandSlug: grp.slug,
    src: grp.clips[0].src,
    poster: grp.clips[0].poster,
    contentType: contentTypeOverride ?? meta.contentType,
    specialty: meta.specialty,
  };
}

// 6 real Drive clips from 6 different brands for Homepage ClinicalImpactSection (07 §6)
export const HOMEPAGE_REEL_CLIPS: PortfolioVideo[] = [
  pickFirstClip("ezra-clinic", "Doctor Branding"),
  pickFirstClip("cove-ortho", "Medical Education"),
  pickFirstClip("elevate-dental", "Patient Education"),
  pickFirstClip("crystal-tomato", "Brand Campaign"),
  pickFirstClip("kj-therapy", "Rehabilitation Showcase"),
  pickFirstClip("arte", "Clinic Campaign"),
].filter((x): x is PortfolioVideo => x !== null);

// 6 real Drive clips from 6 different brands for Hero "Watch Our Showreel" modal sequence (Q12)
export const SHOWREEL_CLIPS: PortfolioVideo[] = [
  pickFirstClip("crystal-tomato", "Brand Campaign"),
  pickFirstClip("ezra-clinic", "Doctor Branding"),
  pickFirstClip("kj-therapy", "Rehabilitation Showcase"),
  pickFirstClip("linerase", "Scientific Storytelling"),
  pickFirstClip("cove-ortho", "Medical Education"),
  pickFirstClip("ikare", "Service Campaign"),
].filter((x): x is PortfolioVideo => x !== null);

export const PORTFOLIO_CONTENT_TYPES: string[] = [
  "All",
  ...Array.from(new Set(PORTFOLIO_VIDEOS.map((v) => v.contentType))),
];

export const PORTFOLIO_SPECIALTIES: string[] = [
  "All",
  ...Array.from(new Set(PORTFOLIO_VIDEOS.map((v) => v.specialty))),
];

export const PORTFOLIO_WEBSITES: PortfolioWebsite[] = [
  {
    id: "ikare-web",
    brand: "Ikare",
    category: "Homecare & Elderly Care",
    image: "/images/work/ikare/02.webp",
    href: "/case-studies/ikare-homecare-website-revamp",
  },
  {
    id: "ikare-mobile",
    brand: "Ikare Mobile Experience",
    category: "Homecare & Elderly Care",
    image: "/images/work/ikare/01.webp",
    href: "/case-studies/ikare-homecare-website-revamp",
  },
  {
    id: "ezra-web",
    brand: "EZRA Clinic",
    category: "Women's Health Clinic",
    image: "/images/portfolio/ezra-full.jpg",
    href: "/portfolio/social-media-marketing#ezra-clinic",
  },
  {
    id: "illumia-web",
    brand: "Illumia Medical",
    category: "Medical Aesthetics Clinic",
    image: "/images/portfolio/illumia-full.jpg",
    href: "/portfolio/social-media-marketing#illumia-medical",
  },
  {
    id: "dermally-web",
    brand: "DermAlly",
    category: "Specialist Skin Clinic",
    image: "/images/portfolio/dermally-full.jpg",
    href: "/portfolio/social-media-marketing#dermally",
  },
  {
    id: "msd-web",
    brand: "MSDermatology",
    category: "Specialist Dermatology",
    image: "/images/portfolio/msd-full.jpg",
    href: "/portfolio/social-media-marketing#msdermatology",
  },
  {
    id: "betterlife-web",
    brand: "BetterLife",
    category: "Mental Health Group",
    image: "/images/portfolio/betterlife-full.jpg",
    href: "/portfolio/social-media-marketing#betterlife-clinic",
  },
  {
    id: "tsc-web",
    brand: "The Skincare Clinic",
    category: "Skin & Aesthetic Clinic",
    image: "/images/portfolio/tsc-full.jpg",
    href: "/portfolio/social-media-marketing#the-skincare-clinic",
  },
  {
    id: "papilla-web",
    brand: "Papilla",
    category: "Hair & Scalp Care",
    image: "/images/portfolio/papilia-full.jpg",
    href: "/portfolio/social-media-marketing#papilla",
  },
  {
    id: "redefine-web",
    brand: "Redefine Perfection",
    category: "TCM Aesthetics Clinic",
    image: "/images/portfolio/redefine-full.jpg",
    href: "/portfolio/social-media-marketing#redefine-perfection",
  },
];
