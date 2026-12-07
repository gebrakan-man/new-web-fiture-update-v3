import type { FaqItem } from "../site-data";

export interface ServiceDetailSectionItem {
  title: string;
  subtitle?: string;
  description: string;
  extraParagraphs?: string[];
  bullets?: string[];
  image?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export interface ServiceExtraSection {
  afterField:
    | "opportunity"
    | "capabilities"
    | "processSteps"
    | "whoWeWorkWith"
    | "performance"
    | "faqs";
  eyebrow?: string;
  heading: string;
  paragraphs?: string[];
  questions?: string[];
  items?: ServiceDetailSectionItem[];
  steps?: { number: string; title: string; description: string }[];
  chips?: string[];
  closingLine?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export interface ServiceDetailPageData {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heroImage?: string;
  showcaseImage?: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroBody: string;
  heroExtraParagraphs?: string[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  highlightsBar: string[];
  featuredStats?: { value: string; label: string }[];
  featuredStatsDisclaimer?: string;
  showSquareDiscoveryMap?: boolean;
  opportunity: {
    eyebrow: string;
    heading: string;
    intro: string[];
    searchComparisons?: {
      leftTitle: string;
      leftItems: string[];
      rightTitle?: string;
      rightItems?: string[];
    };
    cards?: ServiceDetailSectionItem[];
    closingLine: string;
    ctaLabel?: string;
    ctaHref?: string;
  };
  landscapeNotice?: {
    eyebrow: string;
    heading: string;
    updatedLabel?: string;
    subHeading?: string;
    paragraphs: string[];
    platforms: { name: string; status: string }[];
    footnote?: string;
    ctaLabel?: string;
    ctaHref?: string;
  };
  capabilities: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: ServiceDetailSectionItem[];
    closingLine?: string;
    ctaLabel?: string;
    ctaHref?: string;
  };
  processSteps?: {
    eyebrow: string;
    heading: string;
    intro?: string;
    introParagraphs?: string[];
    questions?: string[];
    steps: { number: string; title: string; description: string }[];
    closingLine?: string;
    ctaLabel?: string;
    ctaHref?: string;
  };
  whoWeWorkWith: {
    eyebrow: string;
    heading: string;
    intro: string;
    segments: { title: string; subtitle?: string; description: string }[];
    closingLine?: string;
    ctaLabel?: string;
    ctaHref?: string;
  };
  performance: {
    eyebrow: string;
    heading: string;
    intro: string;
    metrics: { title: string; description: string }[];
    closingLine?: string;
    ctaLabel?: string;
    ctaHref?: string;
    highlightsBar?: string[];
  };
  extraSections?: ServiceExtraSection[];
  relatedLinks: { label: string; description: string; href: string }[];
  faqHeading: string;
  faqs: FaqItem[];
  finalCta: {
    eyebrow?: string;
    heading: string;
    body: string;
    extraParagraphs?: string[];
    tagline: string;
    primaryLabel: string;
    secondaryLabel: string;
    brandLine?: string;
  };
}
