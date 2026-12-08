/**
 * Centralized Media Asset Manifest — Fiture Health
 * Replace any `src` below to swap photography, video, or brand media globally
 * without touching layout or component code.
 */

export interface MediaAssetSpec {
  id: string;
  section: string;
  placement: string;
  src: string;
  fallbackSrc?: string;
  alt: string;
  aspectRatio: string;
  recommendedResolution: string;
  objectFit: "cover" | "contain";
  objectPosition: string;
  status: "ready" | "replaceable-visual";
}

export const MEDIA_ASSETS = {
  brandLogoWhite: {
    id: "brand-logo-white",
    section: "Global Navbar & Footer",
    placement: "Primary wordmark on dark surfaces (inverted on light navbar)",
    src: "/images/brand/logo-white.png",
    alt: "Fiture Health",
    aspectRatio: "6.4:1",
    recommendedResolution: "360x56 PNG/SVG",
    objectFit: "contain",
    objectPosition: "left center",
    status: "ready",
  },
  brandLogoWordmark: {
    id: "brand-logo-wordmark",
    section: "Global Light Surfaces",
    placement: "Primary logo without tagline (Drive source of truth)",
    src: "/images/brand/fiture-health-logo-stacked.webp",
    fallbackSrc: "/images/brand/fiture-health-logo-stacked.png",
    alt: "Fiture Health",
    aspectRatio: "2.2:1",
    recommendedResolution: "512x230 PNG/WebP",
    objectFit: "contain",
    objectPosition: "left center",
    status: "ready",
  },
  brandLogoStacked: {
    id: "brand-logo-stacked",
    section: "Compact & Stacked Brand Lockup",
    placement: "Stacked Fiture Health logo (cross mark above wordmark)",
    src: "/images/brand/fiture-health-logo-stacked.png",
    alt: "Fiture Health",
    aspectRatio: "1:1",
    recommendedResolution: "512x512 PNG",
    objectFit: "contain",
    objectPosition: "center",
    status: "ready",
  },
  brandIcon: {
    id: "brand-icon",
    section: "Metadata & Compact UI",
    placement: "Favicon & compact icon mark",
    src: "/images/brand/icon.png",
    alt: "Fiture Health mark",
    aspectRatio: "1:1",
    recommendedResolution: "128x128 PNG",
    objectFit: "contain",
    objectPosition: "center",
    status: "ready",
  },
  heroAtmosphere: {
    id: "hero-backdrop-primary",
    section: "Homepage Hero (Xweather style)",
    placement: "Full-bleed sticky backdrop with deep teal multiply tint",
    src: "/images/hero/hero-atmosphere.png",
    fallbackSrc: "/images/hero/vidaskin-film-still.webp",
    alt: "Fiture Health clinical film and digital production atmosphere",
    aspectRatio: "16:9",
    recommendedResolution: "2560x1440 MP4/WebP",
    objectFit: "cover",
    objectPosition: "center 35%",
    status: "replaceable-visual",
  },
  manifestoPill1: {
    id: "manifesto-pill-1",
    section: "Homepage Manifesto",
    placement: "Inline rounded photo pill 1",
    src: "/images/videos/ezra-michelle-chia.jpg",
    alt: "Doctor-led clinical video consultation",
    aspectRatio: "2.2:1",
    recommendedResolution: "400x180 WebP",
    objectFit: "cover",
    objectPosition: "center 25%",
    status: "ready",
  },
  manifestoPill2: {
    id: "manifesto-pill-2",
    section: "Homepage Manifesto",
    placement: "Inline rounded photo pill 2",
    src: "/images/clinics/aesthetic-clinic.jpg",
    alt: "Singapore medical aesthetic clinic environment",
    aspectRatio: "2.2:1",
    recommendedResolution: "400x180 WebP",
    objectFit: "cover",
    objectPosition: "center",
    status: "ready",
  },
  manifestoPill3: {
    id: "manifesto-pill-3",
    section: "Homepage Manifesto",
    placement: "Inline rounded photo pill 3",
    src: "/images/videos/dermally-doctor.webp",
    alt: "Specialist doctor speaking on camera",
    aspectRatio: "2.2:1",
    recommendedResolution: "400x180 WebP",
    objectFit: "cover",
    objectPosition: "center 25%",
    status: "ready",
  },
  solutionsStage1Bg: {
    id: "solutions-stage-1-bg",
    section: "Homepage Solutions Pipeline — Stage 01",
    placement: "Dark card background photography behind mobile mockup",
    src: "/images/clinics/specialist-clinic.jpg",
    alt: "Specialist clinic consultation room",
    aspectRatio: "16:10",
    recommendedResolution: "1600x1000 WebP",
    objectFit: "cover",
    objectPosition: "center",
    status: "ready",
  },
  aboutTeam: {
    id: "about-team-primary",
    section: "Homepage About & /about Page",
    placement: "Editorial team portrait",
    src: "/images/team/team.webp",
    alt: "Fiture Health Singapore healthcare marketing team",
    aspectRatio: "4:3",
    recommendedResolution: "1600x1200 WebP",
    objectFit: "cover",
    objectPosition: "center 35%",
    status: "ready",
  },
  megaMenuFeaturedClinic: {
    id: "nav-megamenu-featured",
    section: "Navbar Mega-Menu Featured Card",
    placement: "Right featured card full-bleed background",
    src: "/images/portfolio/ezra-full.jpg",
    alt: "EZRA Clinic #EzraConversations campaign",
    aspectRatio: "9:14",
    recommendedResolution: "800x1200 WebP",
    objectFit: "cover",
    objectPosition: "center 30%",
    status: "ready",
  },
} as const satisfies Record<string, MediaAssetSpec>;
