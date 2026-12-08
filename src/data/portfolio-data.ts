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

// Content types & medical specialties strictly match copy/20 §06:
// Content Types: Doctor Branding | Medical Education | Creative Reels | Medical Animation & AI | Clinic Branding | Paid Advertising
// Specialties: Aesthetic Medicine | Dermatology | Dentistry | Obstetrics & Gynaecology | Orthopaedics | General Practice | Paediatrics | Ophthalmology | ENT | Physiotherapy & Rehabilitation | Specialist Medicine
const BRAND_META: Record<string, { contentType: string; specialty: string }> = {
  arte: { contentType: "Clinic Branding", specialty: "Aesthetic Medicine" },
  astria: { contentType: "Paid Advertising", specialty: "Aesthetic Medicine" },
  betterlife: { contentType: "Medical Education", specialty: "Specialist Medicine" },
  "cove-medispa": { contentType: "Creative Reels", specialty: "Aesthetic Medicine" },
  "cove-ortho": { contentType: "Medical Education", specialty: "Orthopaedics" },
  "crystal-tomato": { contentType: "Clinic Branding", specialty: "Dermatology" },
  "elevate-dental": { contentType: "Creative Reels", specialty: "Dentistry" },
  elixir: { contentType: "Clinic Branding", specialty: "Aesthetic Medicine" },
  "eu-yan-sang": { contentType: "Clinic Branding", specialty: "General Practice" },
  "eu-yan-sang-tcm": { contentType: "Medical Education", specialty: "General Practice" },
  "ezra-clinic": { contentType: "Doctor Branding", specialty: "Obstetrics & Gynaecology" },
  fdc: { contentType: "Medical Education", specialty: "Dentistry" },
  ikare: { contentType: "Clinic Branding", specialty: "General Practice" },
  "j-medical": { contentType: "Doctor Branding", specialty: "Aesthetic Medicine" },
  "kj-therapy": { contentType: "Creative Reels", specialty: "Physiotherapy & Rehabilitation" },
  linerase: { contentType: "Medical Animation & AI", specialty: "Aesthetic Medicine" },
  mirae: { contentType: "Paid Advertising", specialty: "Aesthetic Medicine" },
  "the-hera-clinic": { contentType: "Doctor Branding", specialty: "Aesthetic Medicine" },
  "the-skincare-clinic": { contentType: "Medical Education", specialty: "Dermatology" },
  ultimed: { contentType: "Clinic Branding", specialty: "General Practice" },
  visiopro: { contentType: "Paid Advertising", specialty: "Specialist Medicine" },
};

export const PORTFOLIO_VIDEOS: PortfolioVideo[] = ALL_BRAND_VIDEO_LIST.flatMap(
  (group) => {
    const meta = BRAND_META[group.slug] ?? {
      contentType: "Clinic Branding",
      specialty: "Specialist Medicine",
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
    contentType: "Clinic Branding",
    specialty: "Specialist Medicine",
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

// 6 real Drive clips from 6 different brands for Homepage ClinicalImpactSection (07 §6),
// labelled strictly with the 6 verbatim content-type chips from copy/20 §06.
export const HOMEPAGE_REEL_CLIPS: PortfolioVideo[] = [
  pickFirstClip("ezra-clinic", "Doctor Branding"),
  pickFirstClip("cove-ortho", "Medical Education"),
  pickFirstClip("elevate-dental", "Creative Reels"),
  pickFirstClip("linerase", "Medical Animation & AI"),
  pickFirstClip("crystal-tomato", "Clinic Branding"),
  pickFirstClip("astria", "Paid Advertising"),
].filter((x): x is PortfolioVideo => x !== null);

// 6 real Drive clips from 6 different brands for Hero "Watch Our Showreel" modal sequence (Q12)
export const SHOWREEL_CLIPS: PortfolioVideo[] = [
  pickFirstClip("crystal-tomato", "Clinic Branding"),
  pickFirstClip("ezra-clinic", "Doctor Branding"),
  pickFirstClip("kj-therapy", "Creative Reels"),
  pickFirstClip("linerase", "Medical Animation & AI"),
  pickFirstClip("cove-ortho", "Medical Education"),
  pickFirstClip("astria", "Paid Advertising"),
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
