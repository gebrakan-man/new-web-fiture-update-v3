export interface ClientBrand {
  name: string;
  logo: string;
  specialty: string;
  heightClass: string;
}

export interface FeaturedVideoItem {
  id: string;
  shortLabel: string;
  filmTitle: string;
  youtubeId: string;
  youtubeUrl: string;
  poster: string;
  duration: string;
  client: string;
  specialty: string;
  title: string;
  reasonToWatch: string;
}

export interface ServiceGroupItem {
  id: string;
  slug: string;
  buyerNeed: string;
  headline: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  ctaLabel: string;
  services: string[];
  exampleClient: string;
  exampleOutput: string;
  exampleImage: string;
  href: string;
}

export interface DifferenceSlide {
  id: string;
  number: string;
  category: string;
  headline: string;
  body: string[];
  stats?: { value: string; label: string }[];
  steps?: { title: string; detail: string }[];
  highlights?: string[];
  tags?: string[];
  footerLine?: string;
}

export interface AudienceSegment {
  id: string;
  title: string;
  subtitle: string;
  question: string;
  body: string;
  ctaLabel: string;
  href: string;
  image: string;
}

export interface ClinicSegment {
  id: string;
  slug: string;
  title: string;
  shortLabel: string;
  summary: string;
  needs: string[];
  clients: string[];
  deliverables: string;
  image: string;
}

export interface VerifiedMetric {
  value: string;
  numericTarget: number;
  prefix?: string;
  suffix: string;
  decimals?: number;
  label: string;
  period: string;
  source: string;
  detail: string;
}

export interface PortfolioCase {
  id: string;
  slug: string;
  clinicName: string;
  segment: string;
  filterKey: "aesthetic" | "specialist" | "medical-group";
  image: string;
  goal: string;
  delivered: string[];
  contextNote: string;
  officialUrl: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  clinic: string;
  initials: string;
  featured?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ResourceArticle {
  slug: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  body: string[];
  takeaways: string[];
  image: string;
  officialReference?: string;
}

export interface OnboardingStep {
  number: string;
  phase: string;
  title: string;
  body: string;
  highlight: string;
}

export interface EngagementModel {
  code: string;
  tier: string;
  title: string;
  summary: string;
  highlights: string[];
}

export const SITE_META = {
  brandName: "Fiture Health",
  wordmarkText: "fiture health.",
  tagline: "We Understand Healthcare. We Know Marketing.",
  footerSlogan: "Fit for the Future of Healthcare Marketing.",
  footerDescription:
    "Fiture Health is a specialised healthcare marketing agency in Singapore, combining a decade of healthcare industry experience, business strategy, creative intelligence and AI-powered marketing to support the growth of doctors, medical clinics and pharmaceutical brands.",
  location: "Headquartered in Singapore · Serving Singapore & Malaysia",
  officeAddress: "62 Ubi Rd 1, #02-01 Oxley Bizhub 2, Singapore 408734",
  hours: "Mon–Fri, 9:00am – 7:00pm SGT",
  email: "marketing@thefiture.co",
  whatsappDisplay: "+65 9817 8036",
  whatsappUrl:
    "https://api.whatsapp.com/send?phone=6598178036&text=Hi%20*FitureHealth*",
  instagramUrl: "https://www.instagram.com/fiturehealth/",
  facebookUrl: "https://www.facebook.com/fiturehealth",
  tiktokUrl: "https://www.tiktok.com/@fiturehealth",
  linkedinUrl: "https://sg.linkedin.com/company/fiturehealth",
  youtubeUrl: "https://www.youtube.com/@fiturehealth",
  officialSiteUrl: "https://fiturehealth.com/",
  languages: "English, Mandarin, Bahasa Melayu, and Bahasa Indonesia",
};

export const VERIFIED_CLIENTS: ClientBrand[] = [
  {
    name: "Parkway",
    logo: "/images/clients/parkway.png",
    specialty: "Hospital & Specialist Network",
    heightClass: "h-[22px]",
  },
  {
    name: "EZRA Clinic",
    logo: "/images/clients/ezra.png",
    specialty: "Women's Health Clinic",
    heightClass: "h-[22px]",
  },
  {
    name: "Sozo Aesthetic Clinic",
    logo: "/images/clients/sozo.png",
    specialty: "Medical Aesthetics",
    heightClass: "h-[28px]",
  },
  {
    name: "Astria Aesthetic",
    logo: "/images/clients/astria.png",
    specialty: "Aesthetic Dermatology",
    heightClass: "h-[22px]",
  },
  {
    name: "Papilla",
    logo: "/images/clients/papilla.png",
    specialty: "Hair & Scalp Care Centre",
    heightClass: "h-[26px]",
  },
  {
    name: "The Skincare Clinic",
    logo: "/images/clients/skincareclinic.png",
    specialty: "Skin & Aesthetic Clinic",
    heightClass: "h-[34px]",
  },
  {
    name: "Redefine Perfection",
    logo: "/images/clients/redefine.png",
    specialty: "TCM Aesthetics",
    heightClass: "h-[18px]",
  },
  {
    name: "Clarion",
    logo: "/images/clients/clarion.png",
    specialty: "Medical Practice",
    heightClass: "h-[24px]",
  },
  {
    name: "Stem Cell First",
    logo: "/images/clients/stemcell.png",
    specialty: "Regenerative Medicine",
    heightClass: "h-[28px]",
  },
  {
    name: "J Medical",
    logo: "/images/clients/jmedical.png",
    specialty: "Medical Group",
    heightClass: "h-[30px]",
  },
];

export const FEATURED_VIDEOS: FeaturedVideoItem[] = [
  {
    id: "vidaskin-aesthetic-film",
    shortLabel: "VIDASKIN",
    filmTitle: "Inside a CoolSculpting consultation",
    youtubeId: "dkdUtyFPyHg",
    youtubeUrl: "https://www.youtube.com/watch?v=dkdUtyFPyHg",
    poster: "/images/hero/vidaskin-film-still.webp",
    duration: "1:00",
    client: "VIDASKIN Aesthetic Clinic",
    specialty: "Medical Aesthetics",
    title: "Framing an aesthetic procedure with clarity, not hype",
    reasonToWatch:
      "See how an aesthetic clinic walks prospective patients through a non-invasive treatment without exaggerated claims.",
  },
  {
    id: "ezra-clinic-film",
    shortLabel: "EZRA Clinic",
    filmTitle: "Dr Michelle Chia on women's health",
    youtubeId: "mbLZ6oZ1CsE",
    youtubeUrl: "https://www.youtube.com/watch?v=mbLZ6oZ1CsE",
    poster: "/images/videos/ezra-michelle-chia.jpg",
    duration: "0:59",
    client: "EZRA Clinic",
    specialty: "Women's Health",
    title: "Helping a women's health doctor speak naturally on camera",
    reasonToWatch:
      "See how Dr Michelle Chia addresses sensitive women's health concerns with calm clinical authority before a patient books.",
  },
  {
    id: "dermally-eczema-film",
    shortLabel: "DermAlly",
    filmTitle: "Dr Kok Wai Leong explains eczema",
    youtubeId: "bWkwbUcJe4k",
    youtubeUrl: "https://www.youtube.com/watch?v=bWkwbUcJe4k",
    poster: "/images/videos/dermally-eczema.jpg",
    duration: "1:56",
    client: "DermAlly Specialist Skin Clinic",
    specialty: "Dermatology",
    title: "Explaining medical conditions clearly under HCSA guidelines",
    reasonToWatch:
      "Watch how Dr Kok Wai Leong turns everyday eczema questions into factual patient education built for search and social.",
  },
];

export const HOMEPAGE_CORE_SERVICES: ServiceGroupItem[] = [
  {
    id: "clinic-social-media",
    slug: "clinic-social-media-marketing",
    buyerNeed: "Organic social & Meta Ads",
    shortTitle: "Clinic Social Media",
    headline: "Clinic Social Media Marketing",
    tagline: "Grow your clinic. Not just your following.",
    summary:
      "We combine strategic social media management, doctor-led videos, medical education and Meta advertising to strengthen your clinic's positioning, build brand credibility and support patient acquisition.",
    ctaLabel: "Explore Clinic Social Media Marketing",
    services: [
      "Instagram, Facebook & TikTok Management",
      "Doctor-Led Educational Videos",
      "Medical Scriptwriting & Research",
      "Meta Advertising for Clinics",
    ],
    exampleClient: "EZRA Clinic & The Skincare Clinic",
    exampleOutput:
      "Doctor-led reels and condition education engineered for patient trust and clinic enquiries.",
    exampleImage: "/images/portfolio/ezra-full.jpg",
    href: "/services/clinic-social-media-marketing",
  },
  {
    id: "patient-acquisition",
    slug: "google-ads-for-clinics",
    buyerNeed: "Google Ads, Meta Ads & GBP",
    shortTitle: "Patient Acquisition",
    headline: "Clinic Patient Acquisition",
    tagline: "Turn digital visibility into business opportunities.",
    summary:
      "Through Google Ads, Meta Ads, healthcare SEO and conversion-focused strategies, we help clinics reach relevant audiences, generate patient enquiries and identify opportunities to improve appointment conversions.",
    ctaLabel: "Explore Patient Acquisition",
    services: [
      "Google Ads for Clinics (Medical SEM)",
      "Meta Ads for Clinics (Facebook & IG)",
      "Google Business Profile Optimisation",
      "Conversion & Enquiry Attribution",
    ],
    exampleClient: "Illumia Medical & DermAlly",
    exampleOutput:
      "High-intent search and social campaigns connecting visibility directly to booked consultations.",
    exampleImage: "/images/portfolio/illumia-full.jpg",
    href: "/services/google-ads-for-clinics",
  },
  {
    id: "healthcare-brand-marketing",
    slug: "healthcare-pharmaceutical-brand-marketing",
    buyerNeed: "B2B & B2C Brand Growth",
    shortTitle: "Healthcare & Pharma Brands",
    headline: "Healthcare & Pharmaceutical Brand Marketing",
    tagline: "From the medical community to the consumer market.",
    summary:
      "We develop integrated B2B and B2C marketing strategies for healthcare and pharmaceutical brands through doctor collaborations, KOL engagement, influencer marketing, brand campaigns and eligible digital advertising.",
    ctaLabel: "Explore Healthcare Brand Marketing",
    services: [
      "Doctor Collaborations & KOL Marketing",
      "Influencer & Content Creator Marketing",
      "B2B Healthcare & LinkedIn Campaigns",
      "Product Launches & Medical Events",
    ],
    exampleClient: "Hyphens Pharma & MSDermatology",
    exampleOutput:
      "Integrated B2B doctor engagement, medical workshops, and compliant B2C awareness campaigns.",
    exampleImage: "/images/portfolio/msd-full.jpg",
    href: "/services/healthcare-pharmaceutical-brand-marketing",
  },
  {
    id: "creative-production",
    slug: "meta-ads-for-clinics",
    buyerNeed: "Filming, 3D & AI Creative",
    shortTitle: "Creative Production",
    headline: "Medical & Healthcare Creative Production",
    tagline: "Where medical knowledge meets creative intelligence.",
    summary:
      "From medical scriptwriting and professional videography to commercial campaigns, AI-powered visuals and 3D medical animations, we transform complex healthcare information into meaningful creative experiences.",
    ctaLabel: "Explore Creative Production",
    services: [
      "Medical Scriptwriting & Videography",
      "Original Meta & Social Ad Creatives",
      "3D Medical & Scientific Animations",
      "AI-Powered Creative Production",
    ],
    exampleClient: "VIDASKIN & Papilla",
    exampleOutput:
      "Approximately 40 productions monthly across doctor films, ad creatives, and 3D treatment visuals.",
    exampleImage: "/images/portfolio/papilia-full.jpg",
    href: "/services/meta-ads-for-clinics",
  },
  {
    id: "medical-website",
    slug: "medical-clinic-healthcare-website-design",
    buyerNeed: "UX, SEO & Conversion",
    shortTitle: "Website Design & Dev",
    headline: "Medical Website Design & Development",
    tagline: "More than a digital brochure.",
    summary:
      "We design and develop healthcare websites that combine medical content, brand identity, patient experience, search visibility and conversion strategies to support your business objectives.",
    ctaLabel: "Explore Medical Website Development",
    services: [
      "Custom Clinic & Pharma UI/UX Design",
      "Medical Treatment & Condition Copywriting",
      "SEO, GEO & AEO Technical Foundations",
      "Booking Systems & Conversion Pathways",
    ],
    exampleClient: "DermAlly & Redefine Perfection",
    exampleOutput:
      "Custom, mobile-first healthcare websites built to convert high-intent patient searches.",
    exampleImage: "/images/portfolio/dermally-full.jpg",
    href: "/services/medical-clinic-healthcare-website-design",
  },
  {
    id: "seo-geo-aeo",
    slug: "medical-seo-geo-aeo",
    buyerNeed: "Google, ChatGPT & AI Search",
    shortTitle: "SEO, GEO & AEO",
    headline: "Healthcare SEO, GEO & AEO",
    tagline: "Be discovered where your audiences are searching.",
    summary:
      "As search behaviour evolves, we help healthcare businesses strengthen their digital discoverability across traditional search engines, generative AI platforms and answer engines through medically informed content and strategic optimisation.",
    ctaLabel: "Explore Healthcare Search Marketing",
    services: [
      "Medical SEO & Technical Optimisation",
      "Generative Engine Optimisation (GEO)",
      "Answer Engine Optimisation (AEO)",
      "ChatGPT & AI Visibility Assessment",
    ],
    exampleClient: "Specialist & Multi-Branch Clinics",
    exampleOutput:
      "E-E-A-T doctor-reviewed search architecture built for Google, ChatGPT, Gemini, Perplexity & Copilot.",
    exampleImage: "/images/portfolio/tsc-full.jpg",
    href: "/services/medical-seo-geo-aeo",
  },
];

// Keep SERVICE_GROUPS alias for backwards compatibility across subpages
export const SERVICE_GROUPS = HOMEPAGE_CORE_SERVICES;

export const FITURE_DIFFERENCE_SLIDES: DifferenceSlide[] = [
  {
    id: "industry-expertise",
    number: "01",
    category: "Healthcare Industry Expertise",
    headline: "A Decade in Healthcare. Not Just Digital Marketing.",
    body: [
      "Having worked with more than 100 healthcare brands over a decade in the industry, we understand the business of healthcare beyond marketing.",
      "From patient behaviour and treatment demand to competitive positioning, healthcare communication and regulatory considerations, our industry experience informs the strategies we develop.",
    ],
    stats: [
      { value: "10 Years", label: "Healthcare Industry Experience" },
      { value: "100+", label: "Healthcare Brands Worked With" },
      { value: "90%", label: "Client Retention Rate" },
    ],
    tags: [
      "Medical Aesthetics",
      "Dermatology",
      "Dental",
      "Specialist Medicine",
      "Pharmaceutical",
      "Medical Technology",
    ],
  },
  {
    id: "strategy-growth",
    number: "02",
    category: "Strategy & Business Growth",
    headline: "We Don't Just Create Content. We Strategise Your Growth.",
    body: [
      "Your marketing strategy should begin with your business objectives, not your content calendar.",
      "We analyse your clinic's treatment offerings, revenue opportunities, patient demographics, competitive landscape and existing marketing performance to identify where your business can grow.",
      "For pharmaceutical and healthcare brands, we align marketing strategies with commercial objectives, audience engagement and market positioning.",
    ],
    steps: [
      {
        title: "Analyse",
        detail: "Business objectives, market trends and audience insights.",
      },
      {
        title: "Strategise",
        detail: "Brand positioning, revenue opportunities and growth strategies.",
      },
      {
        title: "Execute",
        detail: "Integrated marketing campaigns and creative production.",
      },
      {
        title: "Optimise",
        detail: "Performance analysis and continuous improvement.",
      },
    ],
  },
  {
    id: "creative-production",
    number: "03",
    category: "Creative & Production",
    headline: "Content With Purpose. Production at Scale.",
    body: [
      "Every piece of content begins with a strategic purpose. From medical research and scriptwriting to professional filming, creative design and post-production, we combine healthcare understanding with creative intelligence to communicate your brand's expertise.",
      "With approximately 40 productions every month, our creative capabilities allow us to support healthcare brands with consistent, distinctive and strategically developed content.",
    ],
    stats: [
      { value: "~480", label: "Productions Annually" },
      { value: "~2,880", label: "Videos Annually" },
      { value: "~7,200", label: "Social Media Pieces Annually" },
      { value: "~10,000", label: "Creative Assets Annually" },
    ],
    tags: [
      "Medical Scriptwriting",
      "Videography",
      "Photography",
      "Creative Design",
      "Motion Graphics",
      "AI Production",
    ],
  },
  {
    id: "ai-innovation",
    number: "04",
    category: "AI, Technology & Innovation",
    headline: "Healthcare Marketing for an AI-Driven World.",
    body: [
      "The future of healthcare marketing goes beyond conventional content creation and traditional digital advertising.",
      "We combine human expertise with artificial intelligence, advanced creative production and data-driven marketing — from AI-powered medical visualisations and scientific animations to Generative Engine Optimisation (GEO) and Answer Engine Optimisation (AEO).",
    ],
    highlights: [
      "AI-Powered Creative Production",
      "3D Medical & Scientific Visualisation",
      "AI-Enhanced Marketing Analysis",
      "SEO, GEO & AEO",
    ],
    footerLine:
      "Human Intelligence. Artificial Intelligence. One Integrated Strategy.",
  },
  {
    id: "long-term-partnership",
    number: "05",
    category: "Long-Term Partnership",
    headline: "Your Growth Is Our Business, Too.",
    body: [
      "We believe healthcare marketing should go beyond monthly deliverables. With a 90% client retention rate, our approach is centred on building long-term partnerships with doctors, clinic owners and pharmaceutical teams.",
      "As your business evolves, so should your marketing strategy. We work alongside your team to identify new opportunities, navigate market challenges, refine marketing performance and develop strategies aligned with your next stage of growth.",
    ],
    stats: [
      { value: "90%", label: "Client Retention Rate" },
      { value: "50,000+", label: "Patient Enquiries Generated" },
    ],
    footerLine: "Not Just an Agency. An Extension of Your Team.",
  },
];

export const WHO_WE_WORK_WITH: AudienceSegment[] = [
  {
    id: "doctors-specialists",
    title: "Doctors & Specialists",
    subtitle: "Your medical expertise deserves to be understood.",
    question:
      "Are you a doctor looking to establish your own practice, strengthen your professional presence or communicate your expertise to a broader audience?",
    body: "We help doctors build a recognisable professional brand through strategic personal branding, medical storytelling, professional content and digital visibility.",
    ctaLabel: "Explore Doctor Marketing",
    href: "/services/clinic-social-media-marketing",
    image: "/images/portfolio/ezra-full.jpg",
  },
  {
    id: "medical-clinics-groups",
    title: "Medical Clinics & Healthcare Groups",
    subtitle: "Grow your practice with a connected marketing strategy.",
    question:
      "Are you looking to acquire more patients, grow specific treatment categories, strengthen your clinic's positioning or improve your marketing performance?",
    body: "We analyse your business objectives and develop integrated marketing strategies designed around your clinic's growth opportunities.",
    ctaLabel: "Explore Clinic Marketing",
    href: "/services/google-ads-for-clinics",
    image: "/images/portfolio/dermally-full.jpg",
  },
  {
    id: "pharma-healthcare-brands",
    title: "Healthcare & Pharmaceutical Brands",
    subtitle: "Your healthcare innovation. The right audiences.",
    question:
      "Are you a healthcare or pharmaceutical brand looking to strengthen your B2B and B2C marketing in Singapore?",
    body: "From doctor collaborations and professional education to influencer campaigns, consumer marketing and digital advertising, we develop strategies that connect your brand with the right audiences, where appropriate.",
    ctaLabel: "Explore Healthcare Brand Marketing",
    href: "/services/healthcare-pharmaceutical-brand-marketing",
    image: "/images/portfolio/msd-full.jpg",
  },
];

export const SPECIALTY_CLINICS = [
  "Aesthetic Clinic",
  "Orthopedic Clinic",
  "Dental Clinic",
  "Eye Clinic",
  "Paediatric Clinic",
];

export const PORTFOLIO_CATEGORIES = [
  "Medical Aesthetics & Dermatology",
  "Doctors & Specialist Practices",
  "Dental & Orthodontic Clinics",
  "Healthcare & Pharmaceutical Brands",
  "Medical Technology & Devices",
  "AI & Creative Production",
  "Medical Website Development",
];

export const ALL_14_CAPABILITIES = [
  "Clinic Social Media Marketing",
  "Meta Advertising for Clinics",
  "Google Ads for Clinics (Medical SEM)",
  "Medical SEO, GEO & AEO",
  "Google Business Profile Optimisation",
  "ChatGPT & AI Search Readiness",
  "Medical Website Design & Development",
  "Doctor-Led Video Production",
  "Medical & Patient-Centric Content",
  "3D Medical & Scientific Visualisation",
  "Healthcare & Pharmaceutical Brand Marketing",
  "Doctor Collaborations & KOL Engagement",
  "Influencer & Content Creator Marketing",
  "Patient Acquisition & Revenue Attribution",
];

export const CLINIC_SEGMENTS: ClinicSegment[] = [
  {
    id: "aesthetic",
    slug: "aesthetic",
    title: "Aesthetic, Skin & Hair Clinics",
    shortLabel: "Aesthetic & Dermatology",
    summary:
      "Spanning doctor-led medical aesthetics, dermatology & skin practices, hair restoration centres, and TCM aesthetics — balancing aspirational clarity with strict Singapore HCSA advertising boundaries.",
    needs: [
      "Positioning non-surgical skin, anti-ageing, acne-scar, and scalp treatments clearly",
      "Differentiating a clinic inside dense medical hubs like Orchard or Novena",
      "Replacing promotional clutter with credible medical branding and compliant paid reach",
    ],
    clients: [
      "Illumia Medical",
      "Sozo Aesthetic",
      "Astria Aesthetic",
      "Papilla",
      "The Skincare Clinic",
      "Redefine Perfection",
    ],
    deliverables:
      "Brand repositioning, launch campaigns, doctor-led reels, Medical SEM, and KOL engagement.",
    image: "/images/portfolio/illumia-full.jpg",
  },
  {
    id: "specialist",
    slug: "specialist",
    title: "Specialist & Women's Health Practices",
    shortLabel: "Specialist Clinics",
    summary:
      "Patients researching specialist care look for competence and empathy long before picking up the phone. We build doctor-led condition education and clinical search authority.",
    needs: [
      "Addressing sensitive or stigmatised health topics respectfully on social media",
      "Educating patients on complex procedures like Mohs surgery or psychiatric therapy",
      "Expanding referral relationships with local GPs and pharmaceutical partners",
    ],
    clients: [
      "EZRA Clinic",
      "MSDermatology",
      "BetterLife Clinic",
      "The Green Onion Clinic",
    ],
    deliverables:
      "Doctor video series, Medical SEO, GEO & AEO, optimised landing pages, and doctor collaborations.",
    image: "/images/portfolio/ezra-full.jpg",
  },
  {
    id: "medical-group",
    slug: "medical-group",
    title: "Medical Groups & Regional Healthcare Brands",
    shortLabel: "Medical Groups",
    summary:
      "Multi-branch clinic chains and regional providers need unified brand governance alongside district-level search and social visibility across Singapore, Malaysia, and Indonesia.",
    needs: [
      "Consistent visual identity across central, east, and regional clinic branches",
      "Multilingual patient communication in English, Mandarin, Bahasa Melayu & Bahasa Indonesia",
      "Location-specific Google Business Profiles and paid acquisition attribution",
    ],
    clients: ["DermAlly", "Parkway", "J Medical", "Stem Cell First"],
    deliverables:
      "Multi-location Medical SEM, unified social governance, custom medical websites, and regional media planning.",
    image: "/images/portfolio/dermally-full.jpg",
  },
  {
    id: "new-clinic",
    slug: "new-clinic",
    title: "Newly Established Clinics",
    shortLabel: "New Clinics",
    summary:
      "Opening a new practice requires day-one patient trust: a search-ready website with online booking, doctor introduction films, and local visibility from month one.",
    needs: [
      "Introducing founding doctors with clear clinical credentials before opening day",
      "Setting up mobile-ready clinic websites, appointment booking, and Google Business Profiles",
      "Launching HCSA-compliant social and search presence without guesswork",
    ],
    clients: ["Redefine Perfection", "The Green Onion", "Newly launched SG clinics"],
    deliverables:
      "Pre-launch positioning, clinic website & booking UX, doctor intro filming, and launch media plans.",
    image: "/images/clinics/new-clinic.jpg",
  },
];

export const VERIFIED_PERFORMANCE_METRICS: VerifiedMetric[] = [
  {
    value: "10 Years",
    numericTarget: 10,
    suffix: " Years",
    label: "Healthcare Industry Experience",
    period: "Dedicated Specialisation",
    source: "Singapore & Malaysia",
    detail:
      "A decade focused exclusively on doctors, medical clinics, dental practices, healthcare groups and pharmaceutical brands.",
  },
  {
    value: "100+",
    numericTarget: 100,
    suffix: "+",
    label: "Healthcare Brands Worked With",
    period: "Multi-Specialty Track Record",
    source: "Clinics & Pharma",
    detail:
      "Spanning aesthetic clinics, dermatology, dental, specialist medicine, medical groups and regional pharmaceutical companies.",
  },
  {
    value: "50,000+",
    numericTarget: 50000,
    suffix: "+",
    label: "Patient Enquiries Generated",
    period: "Measurable Growth",
    source: "Search & Paid Campaigns",
    detail:
      "Supporting patient acquisition, appointment conversions and attributable business growth across integrated channels.",
  },
  {
    value: "90%",
    numericTarget: 90,
    suffix: "%",
    label: "Client Retention Rate",
    period: "Long-Term Partnerships",
    source: "Fiture Health Singapore",
    detail:
      "Not just an agency — working as an extension of your team as your practice or healthcare brand scales.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "dr-michelle-chia",
    quote:
      "I have been working with Fiture Health for the past 1 year. The team has good creative direction and is receptive to feedback and the working relationship has been positive thus far. Will recommend!",
    author: "Dr Michelle Chia",
    role: "Medical Director",
    clinic: "EZRA Clinic",
    initials: "MC",
    featured: true,
  },
  {
    id: "dr-tan-rui-qi",
    quote:
      "It’s been an enjoyable working relationship with Fiture Health thus far. Their creative marketing graphics and pleasant sense of aesthetics are a winning combination for digital marketing for my company. They are also responsive to feedback and handle it professionally.",
    author: "Dr Tan Rui Qi",
    role: "Psychiatrist & Psychodynamic Therapist",
    clinic: "The Green Onion Clinic",
    initials: "TR",
  },
  {
    id: "dr-jowell-cheng",
    quote:
      "Fiture Health has been very prompt in attending to my requests and produces top quality work. Having Fiture Health to handle my marketing puts my mind at ease. Strongly recommend!",
    author: "Dr Jowell Cheng",
    role: "Medical Practitioner",
    clinic: "J Medical",
    initials: "JC",
  },
  {
    id: "chloe-ngoh",
    quote:
      "We’ve been working with Cheryl & team for the past few months and have found them to be a creative, enthusiastic and passionate team. They understand our brand and translate that into great ideas and execution.",
    author: "Chloe Ngoh",
    role: "Regional Product Manager",
    clinic: "Hyphens Pharma",
    initials: "CN",
  },
  {
    id: "dr-lynette-lee",
    quote:
      "Love working with the team. They have been effective with my marketing needs in the clinic. I highly recommend them for your digital marketing campaigns!",
    author: "Dr Lynette Lee",
    role: "Medical Director",
    clinic: "The Skincare Clinic",
    initials: "LL",
  },
  {
    id: "adelina-chan",
    quote:
      "Highly recommend Fiture Health! They have been amazing partners, offering constant support and brainstorming creative, out-of-the-box ideas for our social media. Their human touch makes all the difference.",
    author: "Adelina Chan",
    role: "Senior Marketing Executive",
    clinic: "Healthcare Partner",
    initials: "AC",
  },
];

export const PORTFOLIO_CASES: PortfolioCase[] = [
  {
    id: "ezra-clinic",
    slug: "ezra-clinic",
    clinicName: "EZRA Clinic",
    segment: "Women's Health Clinic",
    filterKey: "specialist",
    image: "/images/portfolio/ezra-full.jpg",
    goal: "Establish leadership in all aspects of women's health clinic services and raise the visibility of rarely discussed women's health topics.",
    delivered: [
      "Clinic Social Media Marketing",
      "KOL Engagement",
      "Profile Optimisation",
    ],
    contextNote:
      "Includes the #EzraConversations series with Medical Director Dr Michelle Chia addressing real patient questions under Singapore HCSA standards.",
    officialUrl: "https://fiturehealth.com/ezraclinic/",
  },
  {
    id: "illumia-medical",
    slug: "illumia-medical",
    clinicName: "Illumia Medical",
    segment: "Medical Aesthetics Clinic",
    filterKey: "aesthetic",
    image: "/images/portfolio/illumia-full.jpg",
    goal: "Revamp online social media branding to reflect a more professional medical image, enhance patient trust and confidence, and drive patient bookings.",
    delivered: [
      "Clinic Social Media Marketing",
      "Creative Production",
      "Meta Ads for Clinics",
    ],
    contextNote:
      "Repositioned clinic feed around clean medical typography and procedure clarity.",
    officialUrl: "https://fiturehealth.com/illumiamedical/",
  },
  {
    id: "dermally",
    slug: "dermally",
    clinicName: "DermAlly",
    segment: "Specialist Skin Clinic",
    filterKey: "medical-group",
    image: "/images/portfolio/dermally-full.jpg",
    goal: "Build a strong online presence to effectively reach various regions in Singapore, with a focus on central and eastern clinics.",
    delivered: [
      "Clinic Social Media Marketing",
      "Medical Website & Landing Pages",
      "Google Ads for Clinics",
    ],
    contextNote:
      "Paired specialist doctor Q&A videos on eczema and skin screening with regional search capture.",
    officialUrl: "https://fiturehealth.com/dermally/",
  },
  {
    id: "papilla",
    slug: "papilla",
    clinicName: "Papilla",
    segment: "Hair & Scalp Care Centre",
    filterKey: "aesthetic",
    image: "/images/portfolio/papilia-full.jpg",
    goal: "Position the practice as an innovative hair care centre and introduce Salmon PDRN hair growth treatment in Singapore.",
    delivered: [
      "Clinic Social Media Marketing",
      "Creative Production & Launch",
    ],
    contextNote:
      "Translated treatment science into clear visual breakdowns for social discovery.",
    officialUrl: "https://fiturehealth.com/papilia/",
  },
  {
    id: "redefine-perfection",
    slug: "redefine-perfection",
    clinicName: "Redefine Perfection",
    segment: "TCM Aesthetics Clinic",
    filterKey: "aesthetic",
    image: "/images/portfolio/redefine-full.jpg",
    goal: "Introduce the new concept of TCM Aesthetics in Singapore and build an efficient patient booking journey.",
    delivered: [
      "Clinic Social Media Marketing",
      "KOL Engagement",
      "Paid Advertising",
    ],
    contextNote:
      "Educated Singapore audiences on facial acupuncture within regulatory guidelines.",
    officialUrl: "https://fiturehealth.com/redefine/",
  },
  {
    id: "the-skincare-clinic",
    slug: "the-skincare-clinic",
    clinicName: "The Skincare Clinic",
    segment: "Skin & Aesthetic Clinic",
    filterKey: "aesthetic",
    image: "/images/portfolio/tsc-full.jpg",
    goal: "Differentiate and stand out among competing skin clinics inside the same medical building through distinct online branding.",
    delivered: [
      "Clinic Social Media Marketing",
      "Google Ads for Clinics",
    ],
    contextNote:
      "Doctor-to-camera family & dermatology Q&A reels paired with search intent capture.",
    officialUrl: "https://fiturehealth.com/tsc/",
  },
  {
    id: "betterlife-clinic",
    slug: "betterlife-clinic",
    clinicName: "BetterLife Clinic",
    segment: "Mental Health Clinic Group",
    filterKey: "specialist",
    image: "/images/portfolio/betterlife-full.jpg",
    goal: "Build an approachable online mental health community, strengthen the group brand, and spotlight each clinician's expertise.",
    delivered: [
      "Clinic Social Media Marketing",
      "Google Business Profile Optimisation",
    ],
    contextNote:
      "Featured specialist psychiatrists and therapists discussing accessible everyday mental health themes.",
    officialUrl: "https://fiturehealth.com/betterlife-2/",
  },
  {
    id: "stem-cell-first",
    slug: "stem-cell-first",
    clinicName: "Stem Cell First",
    segment: "Regional Regenerative Clinic",
    filterKey: "medical-group",
    image: "/images/portfolio/stemcell-full.jpg",
    goal: "Establish regional leadership in regenerative medicine while reaching prospective patients across Malaysia, Singapore, and Indonesia.",
    delivered: [
      "Clinic Social Media Marketing",
      "Paid Advertising & Media Planning",
    ],
    contextNote:
      "Cross-border healthcare messaging engineered for multilingual regional patient audiences.",
    officialUrl: "https://fiturehealth.com/stemcell/",
  },
  {
    id: "msdermatology",
    slug: "msdermatology",
    clinicName: "MSDermatology",
    segment: "Specialist Dermatology & Surgery",
    filterKey: "specialist",
    image: "/images/portfolio/msd-full.jpg",
    goal: "Strengthen GP referral networks and pharmaceutical collaborations around Mohs Micrographic Surgery in Singapore.",
    delivered: [
      "Clinic Social Media Marketing",
      "Medical SEO, GEO & AEO",
      "Doctor Collaborations",
      "Medical Landing Pages",
    ],
    contextNote:
      "Combined specialist clinical positioning with co-hosted medical industry engagements.",
    officialUrl: "https://fiturehealth.com/msdermatology/",
  },
];

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    number: "01",
    phase: "01. Discover & Analyse",
    title: "Discover & Analyse",
    body: "We begin by understanding your business, market positioning, target audiences, competitors, commercial objectives and current marketing performance.",
    highlight: "Business objectives before content calendar",
  },
  {
    number: "02",
    phase: "02. Strategise & Position",
    title: "Strategise & Position",
    body: "We identify opportunities for growth, refine your brand positioning and develop a tailored healthcare marketing strategy that aligns with your business priorities.",
    highlight: "Commercial & clinical positioning",
  },
  {
    number: "03",
    phase: "03. Create & Execute",
    title: "Create & Execute",
    body: "We bring your strategy to life through integrated marketing campaigns, creative production, digital advertising, social media, websites and AI-powered marketing.",
    highlight: "In-house Singapore production & media",
  },
  {
    number: "04",
    phase: "04. Measure & Optimise",
    title: "Measure & Optimise",
    body: "We look beyond surface-level marketing metrics. Where tracking permits, we evaluate patient enquiries, acquisition costs, appointment conversions and attributable revenue to continuously refine your marketing strategy.",
    highlight: "Continuous revenue-led refinement",
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    code: "01 / FOUNDATION",
    tier: "Clinic Presence & Education",
    title: "Doctor-led content & compliant stewardship",
    summary:
      "Ideal for clinics building credible pre-consultation trust across Instagram, Facebook, and TikTok.",
    highlights: [
      "Monthly on-site doctor video shoot in Singapore",
      "HCSA-aware medical carousels & short-form reels",
      "Quarterly editorial & condition-topic roadmap",
      "Google Business Profile optimisation & review monitoring",
    ],
  },
  {
    code: "02 / CONNECTED GROWTH",
    tier: "Organic Social + Paid Acquisition",
    title: "Full-funnel patient discovery & enquiry engine",
    summary:
      "Combines educational authority with high-intent Medical SEO, GEO & AEO, Google Ads and Meta Ads.",
    highlights: [
      "Full doctor-led organic production + editorial calendar",
      "Dedicated Meta & Google Ads creative testing",
      "Optimised condition landing pages & WhatsApp booking flows",
      "Monthly commercial KPI & enquiry performance review",
    ],
  },
  {
    code: "03 / MULTI-BRANCH & PHARMA",
    tier: "Medical Group & Healthcare Brand Scale",
    title: "Unified governance across branches or regional markets",
    summary:
      "Engineered for multi-location clinic groups, newly opening practices, and pharmaceutical brands.",
    highlights: [
      "Multi-branch brand governance & local geo-targeted campaigns",
      "B2B doctor collaborations, KOLs & consumer brand activations",
      "AI-powered creative production & 3D medical visualisations",
      "Dedicated senior healthcare strategist & creative pod",
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What does Fiture Health specialise in?",
    answer:
      "Fiture Health is a specialised healthcare marketing agency in Singapore providing integrated marketing services for doctors, medical clinics, dental practices, healthcare groups and pharmaceutical brands. Our services include social media marketing, patient acquisition, healthcare brand marketing, creative production, website development, SEO, GEO and AEO.",
  },
  {
    question:
      "How is Fiture Health different from other digital marketing agencies?",
    answer:
      "With a decade of healthcare industry experience and having worked with more than 100 healthcare brands, we combine industry knowledge, business analysis, strategic marketing, creative production and AI-powered technology. Our focus goes beyond content creation — we develop marketing strategies aligned with your business objectives, growth opportunities and long-term brand positioning.",
  },
  {
    question: "Can Fiture Health help my clinic acquire more patients?",
    answer:
      "We develop integrated patient acquisition strategies through social media marketing, Google Ads, Meta Ads, healthcare SEO and conversion-focused websites. Our approach considers patient demographics, treatment demand, competitive positioning and available marketing performance data to identify opportunities to support patient enquiries and appointments.",
  },
  {
    question:
      "Do you work with newly established and established medical clinics?",
    answer:
      "Yes. We work with doctors preparing to establish their own practice, established clinics looking to strengthen their market presence and healthcare groups seeking continued growth. Our strategies are tailored to your business objectives and stage of growth.",
  },
  {
    question: "Do you provide B2B and B2C pharmaceutical marketing?",
    answer:
      "Yes. We develop distinct marketing strategies for healthcare professionals, doctors, clinics, distributors and consumer audiences. Our services include doctor collaborations, professional education, KOL engagement, influencer marketing, creative production and digital campaigns, subject to applicable product classifications and advertising requirements.",
  },
  {
    question: "How do you measure healthcare marketing performance?",
    answer:
      "Depending on your business objectives and available tracking, we evaluate relevant metrics including patient enquiries, cost per enquiry, patient acquisition costs, appointment conversion rates, brand visibility and attributable revenue. Our objective is to understand how marketing can contribute to your business growth, rather than focusing solely on engagement metrics.",
  },
  {
    question: "Does Fiture Health use AI in healthcare marketing?",
    answer:
      "Yes. We integrate AI into creative production, medical visualisation, content development, marketing analysis and search optimisation, with human oversight and appropriate medical review. We also provide SEO, GEO and AEO services to help healthcare businesses adapt to evolving digital discovery behaviours.",
  },
  {
    question:
      "Do you consider Singapore's healthcare advertising regulations?",
    answer:
      "Yes. Healthcare marketing requires a different level of responsibility. We develop strategies and creative content with applicable Singapore Healthcare Services Act (HCSA) advertising requirements, professional credibility and appropriate client review processes in mind.",
  },
];

export const RESOURCES_ARTICLES: ResourceArticle[] = [
  {
    slug: "beyond-social-media-growing-your-clinic",
    category: "Clinic Growth",
    readTime: "6 min read",
    date: "Singapore",
    title: "Beyond Social Media: Is Your Marketing Actually Growing Your Clinic?",
    excerpt:
      "Understanding the relationship between marketing investment, patient enquiries, appointment conversions and business growth.",
    body: [
      "More views, more likes, and more followers do not automatically translate into booked consultations or sustainable clinic revenue. Effective clinic marketing starts with your business objectives — identifying priority treatments, patient demographics, and conversion bottlenecks before building a content calendar.",
      "By connecting doctor-led organic social media with high-intent Google Search, Meta Ads, and front-desk enquiry attribution, medical practices can evaluate cost per enquiry, appointment conversion rates, patient acquisition cost, and attributable revenue.",
    ],
    takeaways: [
      "Audit which treatments offer the strongest patient demand and margin opportunity before allocating ad spend.",
      "Connect organic educational reels with dedicated paid acquisition creatives and clear WhatsApp or booking pathways.",
      "Track enquiry quality, appointment show-up rates, and attributable revenue alongside surface engagement.",
    ],
    image: "/images/articles/doctor-tablet.jpg",
    officialReference: "https://fiturehealth.com/label/article/",
  },
  {
    slug: "seo-geo-aeo-future-of-healthcare-search",
    category: "SEO, GEO & AEO",
    readTime: "6 min read",
    date: "Singapore",
    title: "SEO, GEO & AEO: The Future of Healthcare Search",
    excerpt:
      "How AI-powered search is changing the way patients discover doctors, medical clinics and healthcare information across Google, ChatGPT, Gemini and Perplexity.",
    body: [
      "Patients in Singapore are no longer just typing short keywords like 'Dermatologist Singapore'. Increasingly, they ask full conversational questions on ChatGPT, Google AI Overviews, Gemini, Perplexity, and Microsoft Copilot to compare conditions, specialists, and treatment considerations.",
      "Combining Medical SEO, Generative Engine Optimisation (GEO), and Answer Engine Optimisation (AEO) ensures your clinic's doctor-reviewed content, structured FAQs, technical crawlability, and local Google Business Profile signals work together across both traditional and AI-powered search.",
    ],
    takeaways: [
      "Structure medical service pages around real conversational patient questions and doctor-reviewed E-E-A-T authority.",
      "Ensure AI crawlers and search engines can cleanly index doctor credentials, clinic locations, and treatment details.",
      "Pair long-term organic SEO, GEO & AEO compounding with eligible Google Search campaigns for immediate demand.",
    ],
    image: "/images/articles/doctor-digital.jpg",
    officialReference: "https://fiturehealth.com/label/article/",
  },
  {
    slug: "b2b-vs-b2c-healthcare-pharmaceutical-marketing",
    category: "Healthcare & Pharma",
    readTime: "5 min read",
    date: "Singapore",
    title: "B2B vs B2C: Marketing Strategies for Healthcare & Pharmaceutical Brands",
    excerpt:
      "Understanding the different approaches required to engage healthcare professionals, doctors and consumer audiences in Singapore.",
    body: [
      "Marketing a healthcare or pharmaceutical brand in Singapore demands distinct strategies for medical professionals versus everyday consumers. B2B engagement centres on scientific credibility, doctor collaborations, KOL interviews, LinkedIn campaigns, and medical workshops.",
      "B2C healthcare marketing — strictly for eligible product classifications under HSA and local advertising guidelines — translates scientific foundations into relatable consumer education, creator collaborations, and brand awareness campaigns.",
    ],
    takeaways: [
      "Separate professional B2B medical education from public-facing consumer campaigns based on product classification.",
      "Use 3D medical animations and mechanism-of-action visuals to make scientific foundations immediately clear.",
      "Align regional brand guidelines with Singapore's healthcare and health product advertising frameworks.",
    ],
    image: "/images/clinics/new-clinic.jpg",
    officialReference: "https://fiturehealth.com/label/article/",
  },
  {
    slug: "hcsa-advertising-regulations-singapore-clinics",
    category: "Compliance",
    readTime: "6 min read",
    date: "Singapore",
    title: "Navigating HCSA Advertising Regulations for Singapore Clinics",
    excerpt:
      "How Singapore's Healthcare Services Act (HCSA) framework shapes clinic websites, Google Ads, Instagram Reels, and patient review moderation.",
    body: [
      "Under Singapore's Healthcare Services Act (HCSA) advertising regulations — which replaced the earlier PHMC framework — clinics and healthcare brands must keep public communication factual, balanced, and free from claims that create unrealistic expectations.",
      "For clinic marketing teams, regulatory responsibility starts at topic selection, doctor scripting, visual framing, and the exact wording used on search landing pages.",
    ],
    takeaways: [
      "Anchor short-form video scripts in factual condition education and realistic clinical context.",
      "Avoid prohibited inducements, exaggerated before-and-after framing, or unverified superiority claims.",
      "Review Google Ads copy, Meta headlines, and clinic landing pages together as one connected funnel.",
    ],
    image: "/images/clinics/aesthetic-clinic.jpg",
    officialReference: "https://fiturehealth.com/label/article/",
  },
];
