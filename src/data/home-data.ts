export interface GrowthStageTab {
  id: "launch" | "grow" | "scale";
  tabLabel: string;
  headline: string;
  audiences: string[];
  body: string;
}

export const HOME_METADATA = {
  title: "Healthcare & Medical Clinic Marketing Agency Singapore | Fiture Health",
  description:
    "Singapore Healthcare & Medical Clinic Marketing Agency specialising in Social Media, Meta Ads, Google Ads, SEO, GEO and doctor-led content to grow your Clinic.",
};

export const HOME_HERO = {
  eyebrow: "SINGAPORE'S SPECIALISED HEALTHCARE MARKETING AGENCY",
  h1: "Medical Marketing for Doctors, Clinics & Healthcare Brands.",
  subhead: "We Understand Healthcare. We Know Marketing.",
  body: "We combine healthcare industry expertise, business strategy, creative intelligence and AI-powered marketing to help doctors, medical clinics and pharmaceutical brands strengthen their market positioning, connect with the right audiences and drive sustainable business growth.",
  primaryCta: { label: "Let's Strategise Your Growth ↗", href: "/contact" },
  secondaryCta: { label: "Explore Our Work", href: "/portfolio" },
  videoCta: { label: "Watch Our Showreel" },
};

export const HOME_IMPACT_NUMBERS = {
  eyebrow: "Our Impact in Numbers",
  heading: "A Decade of Healthcare Marketing. Driven by Business Growth.",
  stats: [
    {
      value: "10 Years",
      numericTarget: 10,
      suffix: " Years",
      label: "Healthcare Industry Experience",
    },
    {
      value: "100+",
      numericTarget: 100,
      suffix: "+",
      label: "Healthcare Brands Worked With",
    },
    {
      value: "50,000+",
      numericTarget: 50000,
      suffix: "+",
      label: "Patient Enquiries Generated",
    },
    {
      value: "90%",
      numericTarget: 90,
      suffix: "%",
      label: "Client Retention Rate",
    },
  ],
  body: "We measure our success beyond likes, views and content deliverables. Our focus is on developing marketing strategies that support patient acquisition, revenue opportunities, brand growth and long-term business success.",
  tagline: "Beyond Content. Beyond Engagement. Focused on Growth.",
};

export const HOME_CLIENTS = {
  eyebrow: "Our Clients",
  heading: "Trusted by Doctors, Clinics & Healthcare Brands.",
  body: "From independent medical practices and specialist doctors to established healthcare groups and pharmaceutical companies, we work with healthcare businesses across different stages of growth.",
};

export const HOME_REEL_SHOWCASE = {
  eyebrow: "Social Media Portfolio",
  heading: "Over 10,000 Creative Assets a Year. Never the Same Story Twice.",
  body: "From doctor-led educational videos to original medical animations and creative advertising campaigns, explore how we approach social media marketing across different medical specialties.",
  contentTypes: [
    "Doctor Branding",
    "Medical Education",
    "Creative Reels",
    "Medical Animation & AI",
    "Clinic Branding",
    "Paid Advertising",
  ],
};

export const HOME_GROWTH_STAGES = {
  eyebrow: "100+ Healthcare Brands",
  heading: "Your Marketing Partner at Every Stage of Growth.",
  kicker: "LAUNCH → GROW → SCALE",
  stages: [
    {
      id: "launch",
      tabLabel: "01 — LAUNCH",
      headline: "Build Your Presence.",
      audiences: [
        "New Medical Clinics",
        "Personal Doctor Brands",
        "New Healthcare Brands",
      ],
      body: "Establish your brand identity, build your digital presence and introduce your business to the right audience.",
    },
    {
      id: "grow",
      tabLabel: "02 — GROW",
      headline: "Accelerate Your Growth.",
      audiences: [
        "Established Medical Clinics",
        "Growing Medical Practices",
        "Healthcare & Pharmaceutical Brands",
      ],
      body: "Strengthen your brand presence, reach more patients and relevant audiences, and create new revenue opportunities.",
    },
    {
      id: "scale",
      tabLabel: "03 — SCALE",
      headline: "Expand Your Business.",
      audiences: [
        "Multi-Location Clinic Chains",
        "Medical & Healthcare Groups",
        "Regional Healthcare & Pharmaceutical Brands",
      ],
      body: "Scale your marketing strategy across multiple locations, strengthen your market presence and support long-term business expansion.",
    },
  ] satisfies GrowthStageTab[],
  closingLine1: "One Marketing Partner. Every Stage of Your Growth.",
  closingLine2: "Fit for the Future of Healthcare Marketing.",
};

export const HOME_SERVICES_INTRO = {
  eyebrow: "Our Services",
  heading: "Everything Your Healthcare Brand Needs to Grow.",
  body: "From patient acquisition and brand positioning to creative production and AI-powered digital visibility, we bring your healthcare marketing needs together under one integrated strategy.",
};

export const HOME_DIFFERENCE_INTRO = {
  eyebrow: "The Fiture Health Difference",
  heading:
    "We Don't Just Market Healthcare. We Understand the Business of Healthcare.",
};

export const HOME_WHO_WE_WORK_WITH_INTRO = {
  eyebrow: "Who We Work With",
  heading: "Different Healthcare Businesses. Different Growth Strategies.",
  body: "Every healthcare business has different commercial objectives, audiences and challenges. Your marketing strategy should reflect yours.",
};

export const HOME_APPROACH = {
  eyebrow: "Our Approach",
  heading: "Your Business Objectives Come Before Your Content Calendar.",
  intro:
    "We believe effective healthcare marketing starts with asking the right questions.",
  questions: [
    "Which services or products are you looking to grow?",
    "Who are your target audiences?",
    "What differentiates your healthcare brand?",
    "Where are your revenue opportunities?",
    "Is your current marketing investment contributing to your business objectives?",
  ],
  closingLine: "Because Your Marketing Should Evolve With Your Business.",
};

export const HOME_WHO_WE_ARE = {
  eyebrow: "Who We Are",
  headingLine1: "Healthcare Is Not Just Another Industry We Market.",
  headingLine2: "It's Our Specialisation.",
  paragraphs: [
    "Healthcare marketing requires a different approach.",
    "Patients are making important decisions about their health. Doctors are communicating complex medical information. Pharmaceutical brands are engaging both healthcare professionals and consumers.",
    "It is an industry where credibility, trust, scientific understanding and regulatory responsibilities matter.",
    "With a decade of healthcare industry experience and having worked with more than 100 healthcare brands, we understand the unique challenges and commercial opportunities within this industry.",
    "At Fiture Health, we don't simply ask what content you want to publish. We ask where you want your business to go.",
  ],
  tagline: "Medical Understanding. Creative Intelligence. Business Strategy.",
  cta: { label: "Get to Know Fiture Health ↗", href: "/about" },
};

export const HOME_PORTFOLIO = {
  eyebrow: "Our Portfolio",
  heading:
    "Real Healthcare Brands. Real Marketing Challenges. Strategic Solutions.",
  paragraphs: [
    "Behind every campaign is a business objective, a marketing challenge and a story worth communicating.",
    "Explore how we bring healthcare knowledge, strategic thinking, creative intelligence and technology together across doctors, medical clinics and pharmaceutical brands.",
  ],
  categories: [
    "Medical Aesthetics & Dermatology",
    "Doctors & Specialist Practices",
    "Dental & Orthodontic Clinics",
    "Healthcare & Pharmaceutical Brands",
    "Medical Technology & Devices",
    "AI & Creative Production",
    "Medical Website Development",
  ],
  cta: {
    label: "Explore Our Healthcare Marketing Portfolio ↗",
    href: "/portfolio",
  },
};

export const HOME_INSIGHTS = {
  eyebrow: "Healthcare Marketing Insights",
  heading: "Stay Informed. Stay Ahead.",
  body: "Healthcare marketing is constantly evolving. From artificial intelligence and changing patient search behaviours to digital advertising and healthcare communication, discover insights designed for doctors, clinic owners and pharmaceutical marketing teams.",
  articles: [
    {
      slug: "beyond-social-media-growing-your-clinic",
      title: "Beyond Social Media: Is Your Marketing Actually Growing Your Clinic?",
      dek: "Understanding the relationship between marketing investment, patient enquiries, appointment conversions and business growth.",
    },
    {
      slug: "seo-geo-aeo-future-of-healthcare-search",
      title: "SEO, GEO & AEO: The Future of Healthcare Search",
      dek: "How AI-powered search is changing the way patients discover doctors, medical clinics and healthcare information.",
    },
    {
      slug: "b2b-vs-b2c-healthcare-pharmaceutical-marketing",
      title:
        "B2B vs B2C: Marketing Strategies for Healthcare & Pharmaceutical Brands",
      dek: "Understanding the different approaches required to engage healthcare professionals and consumer audiences.",
    },
  ],
  cta: {
    label: "Explore Our Healthcare Marketing Insights ↗",
    href: "/resources",
  },
};

export const HOME_FAQ = {
  eyebrow: "Frequently Asked Questions",
  heading: "Frequently Asked Questions",
};

export const HOME_CLOSING_CTA = {
  heading: "Your Expertise Is Healthcare. Ours Is Healthcare Marketing.",
  paragraphs: [
    "Are you a doctor looking to grow your practice, a medical clinic seeking to acquire more patients, or a pharmaceutical brand looking to strengthen your B2B and B2C presence?",
    "Let's develop a marketing strategy built around your business objectives, your audiences and your next stage of growth.",
  ],
  primaryCta: { label: "Let's Strategise Your Growth ↗", href: "/contact" },
  secondaryCta: { label: "Speak to Our Team" },
  readyLine: "Ready for the Future? Meet Fiture Health.",
  slogan: "Fit for the Future of Healthcare Marketing.",
};

export const HOME_FOOTER = {
  wordmark: "fiture health.",
  tagline: "Fit for the Future of Healthcare Marketing.",
  description:
    "Fiture Health is a specialised healthcare marketing agency in Singapore, combining a decade of healthcare industry experience, business strategy, creative intelligence and AI-powered marketing to support the growth of doctors, medical clinics and pharmaceutical brands.",
  columns: [
    {
      title: "Our Services",
      links: [
        {
          label: "Clinic Social Media Marketing",
          href: "/services/clinic-social-media-marketing",
        },
        {
          label: "Clinic Patient Acquisition",
          href: "/services#clinic-patient-acquisition",
        },
        {
          label: "Healthcare & Pharmaceutical Brand Marketing",
          href: "/services/healthcare-pharmaceutical-brand-marketing",
        },
        {
          label: "Medical & Healthcare Creative Production",
          href: "/portfolio/social-media-marketing",
        },
        {
          label: "Medical Website Design & Development",
          href: "/services/medical-clinic-healthcare-website-design",
        },
        {
          label: "Healthcare SEO, GEO & AEO",
          href: "/services/medical-seo-geo-aeo",
        },
      ],
    },
    {
      title: "Who We Work With",
      links: [
        { label: "Doctors & Specialists", href: "/clinics/doctors-specialists" },
        {
          label: "Medical & Aesthetic Clinics",
          href: "/clinics/aesthetic-clinic",
        },
        {
          label: "Dental & Orthodontic Clinics",
          href: "/clinics/dental-clinic",
        },
        { label: "Healthcare Groups", href: "/clinics/medical-groups" },
        {
          label: "Pharmaceutical Brands",
          href: "/services/healthcare-pharmaceutical-brand-marketing",
        },
        {
          label: "Medical Technology Brands",
          href: "/services/healthcare-pharmaceutical-brand-marketing",
        },
      ],
    },
    {
      title: "Discover Fiture Health",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Our Portfolio", href: "/portfolio" },
        { label: "Healthcare Marketing Insights", href: "/resources" },
        { label: "Contact Us", href: "/contact" },
      ],
    },
  ],
  connectHeading: "Connect With Us",
  privacyLabel: "Privacy Policy",
  copyright: "© Fiture Health. All Rights Reserved.",
};
