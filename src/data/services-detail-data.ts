import type { FaqItem } from "./site-data";

export interface ServiceDetailSectionItem {
  title: string;
  subtitle?: string;
  description: string;
  bullets?: string[];
  image?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface ServiceDetailPageData {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heroImage?: string;
  showcaseImage?: string;
  showcaseClient?: string;
  showcaseCaption?: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroBody: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  highlightsBar: string[];
  /** Optional featured KPI strip (e.g. Meta Ads 762 enquiries, $14.88 CPL) */
  featuredStats?: { value: string; label: string }[];
  /** Optional discovery map variant — square map goes on SEO, GEO & AEO page */
  showSquareDiscoveryMap?: boolean;
  /** Section 2: Opportunity / Why / Difference */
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
  };
  /** Optional Landscape / Notice section (e.g., ChatGPT Ads Singapore policy status) */
  landscapeNotice?: {
    eyebrow: string;
    heading: string;
    updatedLabel?: string;
    paragraphs: string[];
    platforms: { name: string; status: string }[];
    footnote?: string;
    ctaLabel?: string;
    ctaHref?: string;
  };
  /** Section 3/4: Core Service Capabilities */
  capabilities: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: ServiceDetailSectionItem[];
    closingLine?: string;
    ctaLabel?: string;
    ctaHref?: string;
  };
  /** Optional Process / Strategy steps */
  processSteps?: {
    eyebrow: string;
    heading: string;
    intro?: string;
    steps: { number: string; title: string; description: string }[];
    closingLine?: string;
  };
  /** Who We Work With for this service */
  whoWeWorkWith: {
    eyebrow: string;
    heading: string;
    intro: string;
    segments: { title: string; subtitle?: string; description: string }[];
    ctaLabel?: string;
    ctaHref?: string;
  };
  /** Performance & Attribution metrics */
  performance: {
    eyebrow: string;
    heading: string;
    intro: string;
    metrics: { title: string; description: string }[];
    closingLine?: string;
  };
  /** Related internal links */
  relatedLinks: { label: string; description: string; href: string }[];
  /** FAQs */
  faqHeading: string;
  faqs: FaqItem[];
  /** Final CTA */
  finalCta: {
    heading: string;
    body: string;
    tagline: string;
    primaryLabel: string;
    secondaryLabel: string;
  };
}

export const SERVICE_DETAIL_PAGES: Record<string, ServiceDetailPageData> = {
  "clinic-social-media-marketing": {
    heroImage: "/images/clinics/aesthetic-clinic.jpg",
    showcaseImage: "/images/portfolio/ezra-full.jpg",
    showcaseClient: "EZRA Clinic & The Skincare Clinic",
    showcaseCaption: "Doctor-led educational reels and medical social positioning engineered around real patient enquiries.",
    slug: "clinic-social-media-marketing",
    metaTitle: "Social Media Marketing for Clinics Singapore | Fiture Health",
    metaDescription:
      "Strategic social media marketing for clinics in Singapore. Instagram, Facebook, TikTok and Meta Ads designed to support patient acquisition and clinic growth.",
    eyebrow: "Social Media Marketing for Clinics in Singapore",
    heroHeadline: "Grow your clinic. Not just your following.",
    heroSubheadline:
      "Built for aesthetic clinics, specialist practices, medical groups and newly established clinics.",
    heroBody:
      "We combine strategic social media marketing, medical content production and Meta advertising to help your clinic build patient trust, generate meaningful enquiries and support revenue growth.",
    primaryCta: { label: "Request a Strategy Session", href: "/contact" },
    secondaryCta: { label: "Explore Our Work", href: "/case-studies" },
    highlightsBar: ["Patient Acquisition", "Brand Authority", "Revenue Growth"],
    opportunity: {
      eyebrow: "Our Difference",
      heading: "You're investing in social media. But is it growing your clinic?",
      intro: [
        "More views. More likes. More followers. But how much of that is translating into patient enquiries, appointments and revenue?",
        "At Fiture Health, we start with your clinic's business objectives, not your content calendar. Our clinic social media marketing strategies are built around four key considerations:",
      ],
      cards: [
        {
          title: "Business & Revenue Objectives",
          description:
            "Identify growth opportunities within your treatment and service portfolio.",
        },
        {
          title: "Patient Demographics",
          description:
            "Understand who your prospective patients are and what influences their healthcare decisions.",
        },
        {
          title: "Market Positioning",
          description:
            "Define what differentiates your clinic in an increasingly competitive healthcare landscape.",
        },
        {
          title: "Marketing Performance",
          description:
            "Use campaign insights to refine your strategy and allocate your marketing investment more effectively.",
        },
      ],
      closingLine: "Strategy first. Content second. Performance always.",
    },
    capabilities: {
      eyebrow: "Our Services",
      heading:
        "Organic Social Media. Paid Advertising. One Connected Healthcare Marketing Strategy.",
      intro:
        "Your organic content and Meta advertising should work towards the same business objectives — connecting Discover, Understand, Trust, Enquire and Book.",
      items: [
        {
          title: "Organic Social Media Marketing",
          subtitle: "Build the reason patients choose you.",
          description:
            "Establish your clinic's identity, communicate your medical expertise and build familiarity through strategically planned content.",
          bullets: [
            "Instagram, Facebook & TikTok Management",
            "Doctor-Led Educational Videos",
            "Medical Scriptwriting & Research",
            "Treatment & Technology Awareness",
            "Creative Production & Content Planning",
          ],
        },
        {
          title: "Meta Advertising for Clinics",
          subtitle: "Turn patient attention into enquiries.",
          description:
            "Reach relevant audiences through strategically planned Facebook and Instagram advertising campaigns aligned with your clinic's commercial priorities.",
          bullets: [
            "Treatment & Service Campaigns",
            "Dedicated Advertising Creatives",
            "Audience Strategy & Testing",
            "Patient Enquiry Generation",
            "Campaign Performance Optimisation",
          ],
          ctaLabel: "Explore Meta Advertising",
          ctaHref: "/services/meta-ads-for-clinics",
        },
      ],
      closingLine:
        "From the First Scroll to the First Consultation: Discover · Understand · Trust · Enquire · Book",
    },
    whoWeWorkWith: {
      eyebrow: "Who We Work With",
      heading: "Different clinics. Different growth strategies.",
      intro:
        "Every medical practice has different business priorities. Your social media strategy should reflect yours.",
      segments: [
        {
          title: "Aesthetic Clinic Social Media Marketing",
          subtitle: "Grow treatment awareness and revenue opportunities.",
          description:
            "From introducing new technologies to growing awareness of existing treatments, we develop aesthetic clinic marketing strategies around service demand, competitive positioning and commercial objectives.",
        },
        {
          title: "Specialist Clinic Social Media Marketing",
          subtitle: "Turn clinical expertise into patient understanding.",
          description:
            "We translate complex medical conditions and procedures into accessible, doctor-led content that builds professional authority and supports relevant patient enquiries.",
        },
        {
          title: "Medical Groups & Clinic Chains",
          subtitle: "Scale your marketing across multiple locations.",
          description:
            "We develop coordinated social media strategies that balance consistent brand communication with individual clinic locations, doctors and service priorities.",
        },
        {
          title: "Newly Established Clinics",
          subtitle: "Build your presence before your doors open.",
          description:
            "From pre-launch positioning and doctor introductions to organic social media and Meta advertising, we help new clinics establish their market presence from the beginning.",
        },
      ],
      ctaLabel: "Build a Strategy for Your Clinic",
      ctaHref: "/contact",
    },
    performance: {
      eyebrow: "Performance & Revenue",
      heading: "Not just social media metrics. Business metrics.",
      intro:
        "A viral video does not necessarily translate into a growing practice. We look beyond engagement metrics to understand how your social media and advertising contribute to your clinic's business objectives.",
      metrics: [
        {
          title: "Patient Enquiries",
          description: "Are your campaigns generating relevant enquiries?",
        },
        {
          title: "Cost Per Enquiry",
          description:
            "How efficiently is your advertising budget being utilised?",
        },
        {
          title: "Appointment Conversion",
          description: "How many enquiries translate into booked appointments?",
        },
        {
          title: "Patient Acquisition Cost",
          description: "What does it cost to acquire a new patient?",
        },
        {
          title: "Revenue Attribution",
          description:
            "Which campaigns and services are contributing to revenue?",
        },
      ],
      closingLine:
        "Your marketing investment should be connected to your business objectives.",
    },
    relatedLinks: [
      {
        label: "Meta Ads for Clinics",
        description:
          "Revenue-led Facebook & Instagram campaigns with original in-house medical creatives.",
        href: "/services/meta-ads-for-clinics",
      },
      {
        label: "Google Ads for Clinics",
        description:
          "Capture high-intent Singapore patients actively searching for treatments.",
        href: "/services/google-ads-for-clinics",
      },
      {
        label: "Medical SEO, GEO & AEO",
        description:
          "Build long-term organic discovery across Google, ChatGPT, Gemini & Perplexity.",
        href: "/services/medical-seo-geo-aeo",
      },
    ],
    faqHeading: "FAQs About Social Media Marketing for Clinics",
    faqs: [
      {
        question: "How can social media marketing help grow my clinic?",
        answer:
          "Social media marketing helps clinics build awareness, educate prospective patients and communicate their medical expertise. Combined with strategically planned paid advertising, it can support patient enquiries, appointment bookings and revenue growth.",
      },
      {
        question: "Should my clinic invest in organic social media or Meta Ads?",
        answer:
          "Both serve complementary purposes. Organic social media builds familiarity and professional credibility, while Meta advertising extends campaign reach and supports enquiry generation. An integrated strategy allows both to work towards shared business objectives.",
      },
      {
        question: "Which social media platforms are best for medical clinics?",
        answer:
          "Instagram, Facebook and TikTok serve different audiences and marketing purposes. The most suitable platforms depend on your medical specialty, patient demographics and clinic objectives.",
      },
      {
        question:
          "How is social media marketing different for aesthetic and specialist clinics?",
        answer:
          "Aesthetic clinic marketing often focuses on treatment awareness, service positioning and competitive differentiation. Specialist clinic marketing places greater emphasis on condition-based education, clinical expertise and relevant patient enquiries.",
      },
      {
        question: "Can Fiture Health help market a newly established clinic?",
        answer:
          "Yes. We support new clinics with pre-launch marketing, brand positioning, doctor introductions, social media management, medical content production and Meta advertising.",
      },
      {
        question: "Do you manage social media for clinic chains?",
        answer:
          "Yes. We develop scalable marketing strategies for medical groups and clinic chains, balancing consistent brand positioning with location-specific advertising and content requirements.",
      },
      {
        question: "Can medical clinics advertise on social media in Singapore?",
        answer:
          "Medical clinics can advertise subject to applicable healthcare advertising regulations, professional guidelines and individual platform policies. Our content and campaign planning incorporates these considerations.",
      },
      {
        question:
          "How do you measure the success of clinic social media marketing?",
        answer:
          "We evaluate content performance, patient enquiries, cost per enquiry and, where tracking permits, appointment conversion, patient acquisition costs and attributable revenue.",
      },
    ],
    finalCta: {
      heading: "Your clinic deserves more than a content calendar.",
      body: "Whether you are launching a new clinic, growing an established practice or scaling a medical group, let's build a social media strategy around your business objectives.",
      tagline: "Grow your presence. Grow your practice.",
      primaryLabel: "Request a Strategy Session",
      secondaryLabel: "Speak to Our Team",
    },
  },

  "google-ads-for-clinics": {
    heroImage: "/images/clinics/specialist-clinic.jpg",
    showcaseImage: "/images/portfolio/illumia-full.jpg",
    showcaseClient: "Illumia Medical & DermAlly",
    showcaseCaption: "High-intent Singapore search capture paired directly with conversion-focused clinic landing pages.",
    slug: "google-ads-for-clinics",
    metaTitle: "Google Ads for Clinics in Singapore | Fiture Health",
    metaDescription:
      "Grow your practice with Google Ads for clinics in Singapore. Strategic campaigns focused on patient acquisition, appointment bookings and clinic revenue.",
    eyebrow: "Google Ads for Clinics in Singapore",
    heroHeadline: "Be found when patients are looking for you.",
    heroSubheadline:
      "Turn high-intent Google searches into meaningful patient enquiries, appointment bookings and opportunities for clinic revenue growth.",
    heroBody:
      "At Fiture Health, we develop medical Google Ads strategies around your clinic's services, patient demographics and business objectives, not just clicks.",
    primaryCta: { label: "Request a Strategy Session", href: "/contact" },
    secondaryCta: { label: "Explore Our Case Studies", href: "/case-studies" },
    highlightsBar: [
      "High-Intent Searches",
      "Patient Acquisition",
      "Revenue Growth",
    ],
    opportunity: {
      eyebrow: "The Opportunity",
      heading: "Your future patients are already searching.",
      intro: [
        "Every day, prospective patients turn to Google to research medical conditions, explore treatment options and find healthcare providers.",
        "These searches represent different patient needs, different intentions and different opportunities for your clinic. Our Google advertising strategies help your clinic become visible at relevant moments in the patient discovery journey.",
      ],
      searchComparisons: {
        leftTitle: "High-Intent Singapore Clinic Searches",
        leftItems: [
          "Paediatrician near me",
          "Orthopaedic specialist Singapore",
          "Dental clinic near me",
          "Acne scar treatment Singapore",
        ],
      },
      cards: [
        {
          title: "Business & Revenue Priorities",
          description:
            "Identify which treatments and medical services offer opportunities for growth and align advertising investment accordingly.",
        },
        {
          title: "Search Intent & Keyword Strategy",
          description:
            "Understand how prospective patients search for medical services, from condition-based research to appointment-related searches.",
        },
        {
          title: "Competitive Analysis",
          description:
            "Assess your competitive landscape, search visibility and opportunities to differentiate your practice.",
        },
        {
          title: "Landing Page & Conversion Strategy",
          description:
            "Create a connected experience between what patients search for, the advertisement they see and the page they visit.",
        },
      ],
      closingLine: "The right search. The right message. The right destination.",
    },
    capabilities: {
      eyebrow: "Our Google Advertising Services",
      heading: "From search intent to patient acquisition.",
      intro:
        "Our medical search engine marketing (SEM) services cover the entire advertising journey, from campaign planning to ongoing performance optimisation.",
      items: [
        {
          title: "Google Search Ads",
          description:
            "Reach prospective patients actively searching for relevant medical services, conditions and healthcare providers.",
        },
        {
          title: "Location-Based Advertising",
          description:
            "Develop geographically focused campaigns around your clinic locations and relevant patient catchment areas.",
        },
        {
          title: "Treatment & Service Campaigns",
          description:
            "Build dedicated campaigns around priority treatments, medical specialties and individual service offerings.",
        },
        {
          title: "Medical Landing Page Optimisation",
          description:
            "Improve the experience between advertisement clicks and patient enquiries through relevant content, clear service information and accessible contact options.",
        },
        {
          title: "Google Ads Management & Optimisation",
          description:
            "Continuously evaluate search terms, keywords, bidding strategies, advertising creatives and campaign performance.",
        },
        {
          title: "Conversion Tracking & Reporting",
          description:
            "Measure relevant enquiries and, where privacy-compliant tracking permits, appointment conversions and attributable revenue.",
        },
      ],
      closingLine:
        "One connected strategy, from Google Search to your clinic's front desk.",
      ctaLabel: "Discuss Your Google Ads Strategy",
      ctaHref: "/contact",
    },
    whoWeWorkWith: {
      eyebrow: "Who We Work With",
      heading: "Different clinics. Different search strategies.",
      intro:
        "Your medical specialty, clinic location and business priorities influence how your Google Ads campaigns should be structured.",
      segments: [
        {
          title: "Aesthetic Clinics",
          subtitle: "Grow awareness of your aesthetic treatments.",
          description:
            "Develop treatment-focused search campaigns that consider service demand, competitive positioning and patient acquisition costs.",
        },
        {
          title: "Specialist Clinics",
          subtitle: "Connect clinical expertise with relevant patient searches.",
          description:
            "Target appropriate condition-based, specialty-related and service-specific searches to support relevant patient enquiries.",
        },
        {
          title: "Dental Clinics",
          subtitle: "Be discovered across different dental needs.",
          description:
            "Develop search campaigns around general dentistry, dental specialties and individual dental services, aligned with your practice's growth priorities.",
        },
        {
          title: "Medical Groups & Clinic Chains",
          subtitle: "Manage performance across multiple locations.",
          description:
            "Build structured advertising campaigns around individual clinic locations, medical services and geographical markets.",
        },
        {
          title: "Newly Established Clinics",
          subtitle: "Establish search visibility from the beginning.",
          description:
            "Introduce your clinic to relevant audiences through strategically planned Google Search campaigns while developing your longer-term organic search presence.",
        },
      ],
      ctaLabel: "Find a Google Ads Strategy for Your Clinic",
      ctaHref: "/contact",
    },
    performance: {
      eyebrow: "Performance & Attribution",
      heading: "Every advertising dollar should have a purpose.",
      intro:
        "We look beyond impressions and clicks to understand how your Google Ads investment contributes to your clinic's business objectives.",
      metrics: [
        {
          title: "Cost Per Enquiry",
          description:
            "Understand how efficiently your campaigns generate patient enquiries.",
        },
        {
          title: "Cost Per Appointment",
          description:
            "Evaluate advertising costs against booked appointments, where tracking is available.",
        },
        {
          title: "Patient Acquisition Cost",
          description:
            "Understand the cost of acquiring new patients across different campaigns.",
        },
        {
          title: "Return on Advertising Spend",
          description:
            "Evaluate attributable revenue against advertising expenditure, where reliable data is available.",
        },
      ],
    },
    relatedLinks: [
      {
        label: "Medical SEO, GEO & AEO",
        description:
          "Complement paid search with compounding organic visibility on Google & AI platforms.",
        href: "/services/medical-seo-geo-aeo",
      },
      {
        label: "Google Business Profile for Clinics",
        description:
          "Appear in the Google Maps Local Pack for nearby patient searches.",
        href: "/services/google-business-profile-for-clinics",
      },
      {
        label: "Meta Ads for Clinics",
        description:
          "Build treatment awareness and generate enquiries across Facebook & Instagram.",
        href: "/services/meta-ads-for-clinics",
      },
    ],
    faqHeading: "FAQs About Google Ads for Clinics",
    faqs: [
      {
        question: "Do Google Ads work for medical clinics?",
        answer:
          "Google Ads can help clinics reach prospective patients actively searching for relevant medical services. Effectiveness depends on search demand, campaign strategy, competition, landing page quality and the clinic's enquiry-handling processes.",
      },
      {
        question: "How much should a clinic spend on Google Ads in Singapore?",
        answer:
          "Advertising budgets depend on your medical specialty, location, keyword competition and patient acquisition objectives. We recommend developing a budget based on your clinic's priorities rather than applying a standard amount across every practice.",
      },
      {
        question:
          "What is the difference between medical SEO and Google Ads?",
        answer:
          "Medical SEO focuses on improving organic search visibility over time. Google Ads provide paid visibility for relevant searches. Both strategies can complement each other to support short-term patient acquisition and long-term digital visibility.",
      },
      {
        question: "Are Google Ads or Meta Ads better for clinics?",
        answer:
          "Google Search Ads primarily capture existing search demand, while Meta advertising can help build treatment awareness and introduce your clinic to relevant audiences. The right combination depends on your services, target audience and business objectives.",
      },
      {
        question: "Can medical clinics advertise on Google in Singapore?",
        answer:
          "Medical clinics can advertise on Google subject to applicable Singapore healthcare advertising regulations and Google's healthcare advertising policies. Certain services, advertising claims and targeting methods may be restricted.",
      },
      {
        question: "Can Google Ads help newly established clinics?",
        answer:
          "Yes. Google Ads can help newly established clinics build search visibility and reach prospective patients while their organic search presence develops.",
      },
      {
        question: "How do you measure Google Ads performance for clinics?",
        answer:
          "We evaluate relevant search terms, campaign costs, enquiries and, where appropriate tracking is available, appointment conversion, patient acquisition costs and attributable revenue.",
      },
      {
        question:
          "Does Fiture Health manage Google Ads for multiple clinic locations?",
        answer:
          "Yes. We develop location-specific advertising strategies for medical groups and clinic chains, allowing campaign budgets and performance to be evaluated across different locations and services.",
      },
    ],
    finalCta: {
      heading: "Your next patient could already be searching.",
      body: "Whether you are launching a new practice, growing your treatment portfolio or expanding into multiple locations, let's develop a Google advertising strategy around your clinic's growth objectives.",
      tagline: "Be found. Be relevant. Grow your practice.",
      primaryLabel: "Request a Google Ads Strategy Session",
      secondaryLabel: "Speak to Our Team",
    },
  },

  "meta-ads-for-clinics": {
    heroImage: "/images/reels/clinic-campaign.jpg",
    showcaseImage: "/images/portfolio/papilia-full.jpg",
    showcaseClient: "Singapore Clinic Paid Campaigns",
    showcaseCaption: "Original in-house medical ad creatives delivering 762 messaging enquiries at $14.88 cost per enquiry.",
    slug: "meta-ads-for-clinics",
    metaTitle: "Meta Ads for Medical Clinics Singapore | Fiture Health",
    metaDescription:
      "Meta Ads for clinics in Singapore. Revenue-led Facebook & Instagram campaigns, in-house medical creatives, and compliant patient acquisition by Fiture Health.",
    eyebrow: "Meta Ads for Clinics in Singapore",
    heroHeadline:
      "500% Medical Clinic Revenue Growth. Here's the Strategy Behind It.",
    heroSubheadline:
      "Growing a clinic takes more than running promotional advertisements.",
    heroBody:
      "At Fiture Health, we combine revenue-led marketing strategies, medical creative production and performance-driven Meta advertising to help clinics turn patient awareness into meaningful business growth.",
    primaryCta: { label: "Request a Strategy Session", href: "/contact" },
    secondaryCta: { label: "Explore Our Case Studies", href: "/case-studies" },
    highlightsBar: [
      "Revenue-Led Strategy",
      "Original Advertising Creatives",
      "Measurable Performance",
    ],
    featuredStats: [
      { value: "762", label: "Messaging Enquiries Generated" },
      { value: "$14.88", label: "Cost Per Enquiry" },
      { value: "208", label: "Enquiries From a Single Campaign" },
    ],
    opportunity: {
      eyebrow: "Performance & Proven Results",
      heading: "Real Clinics. Real Revenue. Real Results.",
      intro: [
        "We don't measure the success of Meta Ads for clinics by the number of leads alone. We look at what happens after an advertisement generates an enquiry, from appointment bookings to patient acquisition costs and attributable revenue.",
        "Our approach connects advertising performance with your clinic's commercial objectives, allowing us to identify which campaigns generate meaningful business value and where further growth opportunities exist.",
      ],
      closingLine:
        "Because affordable leads don't always translate into profitable campaigns.",
    },
    processSteps: {
      eyebrow: "Our Strategy",
      heading:
        "We Start With Your Revenue Objectives. Not Your Advertising Budget.",
      intro:
        "Before deciding how much to spend on Meta advertising, we look at what your clinic needs to achieve.",
      steps: [
        {
          number: "01",
          title: "Understand Your Clinic's Business",
          description:
            "We assess your treatment portfolio, service priorities, business objectives and opportunities for growth.",
        },
        {
          number: "02",
          title: "Identify Market Opportunities",
          description:
            "We study treatment demand, competitive positioning, audience behaviour and relevant market opportunities to shape your campaigns.",
        },
        {
          number: "03",
          title: "Develop Your Campaign Strategy",
          description:
            "We determine which services to advertise, how to position them and which creative approaches support your campaign objectives.",
        },
        {
          number: "04",
          title: "Create, Test & Optimise",
          description:
            "We develop original advertising creatives, test different campaign angles and refine performance based on meaningful data.",
        },
        {
          number: "05",
          title: "Connect Performance With Revenue",
          description:
            "Where appropriate tracking is available, we evaluate patient enquiries, appointment conversions, acquisition costs and attributable revenue to guide future advertising decisions.",
        },
      ],
      closingLine:
        "Every campaign starts with a business objective. Every creative has a strategic purpose.",
    },
    capabilities: {
      eyebrow: "Our Meta Advertising Services",
      heading: "From Campaign Planning to Patient Acquisition.",
      intro:
        "Effective Meta Ads for clinics require more than media buying. The treatment strategy, advertising message, creative execution and campaign optimisation must work together.",
      items: [
        {
          title: "Facebook & Instagram Advertising",
          description:
            "Strategically planned advertising campaigns across relevant Meta placements, aligned with your clinic's business and patient acquisition objectives.",
        },
        {
          title: "Treatment & Service Campaigns",
          description:
            "Dedicated campaigns developed around priority treatments, new medical technologies, service demand and growth opportunities.",
        },
        {
          title: "In-House Advertising Creative Production",
          description:
            "Original static advertisements, short-form videos, medical animations and campaign-specific copywriting produced around your advertising strategy.",
        },
        {
          title: "Creative Testing & Campaign Optimisation",
          description:
            "Continuous testing of advertising hooks, messaging, visual directions and creative formats to identify opportunities for improved performance.",
        },
        {
          title: "Patient Enquiry Generation",
          description:
            "Develop appropriate enquiry pathways through messaging platforms, contact forms and dedicated landing pages.",
        },
        {
          title: "Performance Management & Reporting",
          description:
            "Monitor advertising investment, lead quality, acquisition costs and relevant business metrics to inform ongoing campaign decisions.",
        },
      ],
      closingLine:
        "Strategy. Creative. Advertising. Performance. All Under One Roof.",
      ctaLabel: "Discuss Your Meta Advertising Strategy",
      ctaHref: "/contact",
    },
    whoWeWorkWith: {
      eyebrow: "Who We Work With",
      heading: "Different Clinics. Different Growth Strategies.",
      intro:
        "There is no single advertising formula that works for every medical practice. We tailor our Meta Ads strategies to your medical specialty, business model and stage of growth.",
      segments: [
        {
          title: "Aesthetic Clinics",
          subtitle: "Grow your treatment portfolio strategically.",
          description:
            "Focus on treatment awareness, service differentiation and revenue opportunities around your priority treatments, medical technologies and competitive positioning.",
        },
        {
          title: "Specialist Clinics",
          subtitle: "Connect clinical expertise with relevant patients.",
          description:
            "Combine condition-based medical education, doctor-led communication and strategically planned advertising to support professional authority and relevant enquiries.",
        },
        {
          title: "Dental Clinics",
          subtitle: "Build awareness across your dental services.",
          description:
            "From general dentistry to orthodontics and aesthetic dentistry, develop campaigns around your practice's service priorities and patient acquisition objectives.",
        },
        {
          title: "Medical Groups & Clinic Chains",
          subtitle: "Scale your advertising across multiple locations.",
          description:
            "Coordinated Meta advertising strategies across different doctors, clinic locations and service offerings with location-specific performance insights.",
        },
        {
          title: "Newly Established Clinics",
          subtitle: "Start building your market presence before opening day.",
          description:
            "From pre-launch awareness to doctor introductions and service campaigns, help new clinics build early-stage patient acquisition.",
        },
      ],
      ctaLabel: "Build a Growth Strategy for Your Clinic",
      ctaHref: "/contact",
    },
    performance: {
      eyebrow: "Our Advertising Creative",
      heading: "The Creatives Behind the Campaigns.",
      intro:
        "We don't simply boost existing social media posts. Our in-house creative team combines medical understanding, patient insights and strategic storytelling to produce dedicated advertising creatives.",
      metrics: [
        {
          title: "Static Advertising Creatives",
          description:
            "Strategically designed Facebook and Instagram advertisements across medical specialties and treatment categories.",
        },
        {
          title: "Video Advertising Creatives",
          description:
            "Doctor-led advertisements, treatment education, medical animations and 9:16 campaign videos designed specifically for paid advertising.",
        },
      ],
    },
    relatedLinks: [
      {
        label: "Clinic Social Media Marketing",
        description:
          "Build the organic trust and brand familiarity that amplifies your Meta Ads.",
        href: "/services/clinic-social-media-marketing",
      },
      {
        label: "Google Ads for Clinics",
        description:
          "Capture existing high-intent search demand alongside Meta awareness campaigns.",
        href: "/services/google-ads-for-clinics",
      },
      {
        label: "Medical Website Design",
        description:
          "Dedicated treatment landing pages engineered to convert paid clicks into enquiries.",
        href: "/services/medical-clinic-healthcare-website-design",
      },
    ],
    faqHeading: "FAQs About Meta Ads for Clinics",
    faqs: [
      {
        question: "Do Meta Ads work for medical clinics?",
        answer:
          "Meta Ads can help medical clinics build treatment awareness, communicate their services and generate patient enquiries through Facebook and Instagram. Performance depends on campaign strategy, creative quality, service demand and the clinic's enquiry-handling processes.",
      },
      {
        question: "How much should a clinic spend on Meta Ads in Singapore?",
        answer:
          "Advertising budgets depend on your medical specialty, treatment priorities, competition and growth objectives. At Fiture Health, we develop advertising budget recommendations around your clinic's business needs rather than applying a standard amount to every practice.",
      },
      {
        question: "Can Meta Ads help increase clinic revenue?",
        answer:
          "Strategically planned Meta advertising can support revenue growth through patient discovery, enquiries and appointment bookings. Actual revenue outcomes depend on campaign performance, patient decisions, service demand and the clinic's appointment conversion processes.",
      },
      {
        question: "Are Facebook Ads or Instagram Ads better for clinics?",
        answer:
          "Both platforms offer different advertising opportunities. Instagram is particularly suited to visual storytelling and video content, while Facebook provides additional audience and placement opportunities. We recommend placements based on campaign objectives and performance.",
      },
      {
        question:
          "What is the difference between Meta Ads and Google Ads for clinics?",
        answer:
          "Meta Ads help build awareness and introduce medical services to prospective patients, while Google Ads for clinics primarily capture existing search demand. Both can work together within an integrated patient acquisition strategy.",
      },
      {
        question: "Does Fiture Health produce the advertising creatives?",
        answer:
          "Yes. Our creative team develops original advertising visuals, videos, medical animations, copywriting and campaign concepts specifically around your clinic's advertising objectives.",
      },
      {
        question: "Can medical and aesthetic clinics advertise on Meta in Singapore?",
        answer:
          "Medical and aesthetic clinics can advertise eligible services subject to applicable Singapore healthcare advertising regulations, professional guidelines and Meta's advertising policies. Campaign messaging, imagery, targeting and data collection must be carefully considered.",
      },
      {
        question: "How do you measure the return on Meta advertising?",
        answer:
          "We evaluate campaign costs, enquiry quality and creative performance. Where reliable and privacy-compliant tracking is available, we also assess appointment conversion, patient acquisition costs and attributable revenue.",
      },
    ],
    finalCta: {
      heading: "The Future of Your Practice Starts With Fiture Health.",
      body: "Whether you're launching a new clinic, introducing a new treatment or growing an established medical practice, let's identify your growth opportunities and develop a Meta advertising strategy around them.",
      tagline: "More Than Leads. Marketing Built for Growth.",
      primaryLabel: "Request a Meta Ads Strategy Session",
      secondaryLabel: "Speak to Our Team",
    },
  },

  "medical-seo-geo-aeo": {
    heroImage: "/images/articles/doctor-digital.jpg",
    showcaseImage: "/images/portfolio/tsc-full.jpg",
    showcaseClient: "Specialist & Multi-Branch Practices",
    showcaseCaption: "Doctor-reviewed E-E-A-T architecture built for Google Search, ChatGPT, Gemini, Perplexity & Copilot.",
    slug: "medical-seo-geo-aeo",
    metaTitle: "Medical SEO, GEO & AEO Services Singapore | Fiture Health",
    metaDescription:
      "Medical SEO, GEO & AEO services in Singapore for clinics and healthcare brands. Improve Google rankings, ChatGPT visibility and organic patient growth.",
    eyebrow: "Medical SEO, GEO & AEO Services in Singapore",
    heroHeadline: "When Patients Search for Your Services, Who Appears First?",
    heroSubheadline: "On Google. On ChatGPT. Across AI-powered search platforms.",
    heroBody:
      "At Fiture Health, we combine medical SEO, Generative Engine Optimisation (GEO) and Answer Engine Optimisation (AEO) to help clinics and healthcare brands strengthen their organic visibility, establish authority and generate relevant business opportunities.",
    primaryCta: {
      label: "Get Your Search & AI Visibility Assessment",
      href: "/contact",
    },
    secondaryCta: { label: "Explore Our Case Studies", href: "/case-studies" },
    highlightsBar: [
      "Google",
      "ChatGPT",
      "Gemini",
      "Perplexity",
      "Microsoft Copilot",
    ],
    showSquareDiscoveryMap: true,
    opportunity: {
      eyebrow: "The Opportunity",
      heading: "How Much Business Are You Losing to Your Competitors on Search?",
      intro: [
        "Every day, prospective patients search for medical conditions, treatments, doctors and healthcare services. If your competitors consistently appear ahead of you, they have more opportunities to introduce their services, educate prospective patients and generate enquiries.",
        "And today, that competition extends beyond Google.",
      ],
      searchComparisons: {
        leftTitle: "Google Search",
        leftItems: [
          "Acne scar treatment Singapore",
          "Gynaecologist near me",
          "Dental implants Singapore",
          "Knee pain specialist Singapore",
          "Eczema specialist Singapore",
          "Cataract surgery Singapore",
          "Colonoscopy screening Singapore",
          "ENT specialist Singapore",
        ],
        rightTitle: "AI Search (ChatGPT, Gemini, Perplexity)",
        rightItems: [
          "“Which clinics in Singapore offer acne scar treatments?”",
          "“How do I choose a gynaecologist in Singapore?”",
          "“What should I consider when choosing a dentist for dental implants?”",
          "“What type of specialist should I see for persistent knee pain?”",
          "“Which dermatology clinics in Singapore treat eczema?”",
          "“Where can I find an eye specialist for cataract surgery in Singapore?”",
        ],
      },
      closingLine:
        "More relevant visibility. More opportunities for your medical clinic.",
    },
    capabilities: {
      eyebrow: "Our Services",
      heading: "SEO, GEO & AEO: Three Ways to Get Your Healthcare Brand Found.",
      intro:
        "Search is no longer limited to a list of website links. We develop an integrated organic search strategy that considers how people search, ask questions and discover healthcare information.",
      items: [
        {
          title: "Search Engine Optimisation (SEO)",
          subtitle: "Improve your Google rankings.",
          description:
            "Our medical SEO services strengthen your website's organic search visibility through keyword research, technical optimisation, medical content and website authority.",
          bullets: [
            "Medical & Commercial Keyword Research",
            "On-Page & Technical SEO",
            "Medical Content Development",
            "Local SEO & Backlink Authority",
          ],
        },
        {
          title: "Generative Engine Optimisation (GEO)",
          subtitle: "Improve your visibility across AI-generated answers.",
          description:
            "We help AI-powered search platforms discover and understand your healthcare brand through credible medical information, accessible website content and consistent professional positioning.",
          bullets: [
            "ChatGPT & AI Visibility Assessment",
            "AI Brand Mention & Citation Monitoring",
            "AI Crawler Accessibility",
            "Competitor AI Visibility Analysis",
          ],
        },
        {
          title: "Answer Engine Optimisation (AEO)",
          subtitle: "Answer the questions your prospective patients are asking.",
          description:
            "We develop structured, medically accurate content that directly addresses relevant healthcare questions, supporting discoverability across search and AI answer features.",
          bullets: [
            "Patient Question Research",
            "Conversational Search Optimisation",
            "Medical FAQ & Structured Content",
            "Doctor-Reviewed Educational Content",
          ],
        },
      ],
      closingLine:
        "One search strategy covering Google, AI platforms and the questions that matter to your audience.",
      ctaLabel: "Discuss Your Search Strategy",
      ctaHref: "/contact",
    },
    processSteps: {
      eyebrow: "Our Strategic Approach",
      heading:
        "We Don't Just Rank Keywords. We Understand What Your Business Needs to Rank For.",
      intro:
        "Our approach incorporates E-E-A-T principles — Experience, Expertise, Authoritativeness and Trustworthiness — working with healthcare professionals to serve both search visibility and responsible medical communication.",
      steps: [
        {
          number: "01",
          title: "Business & Revenue Priorities",
          description:
            "Identify your priority treatments, medical services, products and business growth opportunities.",
        },
        {
          number: "02",
          title: "Keyword & Competitor Research",
          description:
            "Analyse relevant search demand, keyword competition, patient search behaviour and competitor online visibility.",
        },
        {
          number: "03",
          title: "Technical Website Optimisation",
          description:
            "Review website architecture, crawlability, indexing, mobile experience, loading performance and internal linking.",
        },
        {
          number: "04",
          title: "Medical Content & Topical Authority",
          description:
            "Develop connected content around medical conditions, treatments and specialties to demonstrate clinical depth.",
        },
        {
          number: "05",
          title: "Doctor & Healthcare Brand Authority",
          description:
            "Strengthen professional profiles, author credentials, medical references and original content.",
        },
        {
          number: "06",
          title: "Local Search & Continuous Optimisation",
          description:
            "Optimise location-specific pages and Google Business Profile, while monitoring rankings, AI mentions and enquiries.",
        },
      ],
      closingLine:
        "Written for people. Built to be discovered. Reviewed for medical accuracy.",
    },
    whoWeWorkWith: {
      eyebrow: "Who We Work With",
      heading: "Different Healthcare Businesses. Different Search Strategies.",
      intro:
        "Your medical specialty, business model and target audience determine how your search strategy should be structured.",
      segments: [
        {
          title: "Aesthetic Clinics",
          subtitle: "Be discovered for your priority treatments.",
          description:
            "Develop organic visibility across treatment-related searches, skin concerns, medical technologies and doctor-led educational content.",
        },
        {
          title: "Specialist Clinics & Doctors",
          subtitle: "Be found for your clinical expertise.",
          description:
            "Build search visibility around medical conditions, specialist services, professional credentials and relevant patient questions.",
        },
        {
          title: "Dental Clinics",
          subtitle: "Reach patients across your dental services.",
          description:
            "Develop search strategies for general dentistry, orthodontics, aesthetic dentistry and specialist dental treatments.",
        },
        {
          title: "Medical Groups & Clinic Chains",
          subtitle: "Strengthen search visibility across every location.",
          description:
            "Build scalable website structures, location-specific service pages and coordinated medical SEO strategies across multiple clinics.",
        },
        {
          title: "Newly Established Clinics",
          subtitle: "Build your search presence from the beginning.",
          description:
            "Establish a search-ready website, relevant medical content and local search visibility before or during your clinic's launch.",
        },
        {
          title: "Pharmaceutical & Healthcare Brands",
          subtitle: "Build visibility beyond your brand name.",
          description:
            "Develop healthcare SEO, GEO and AEO strategies around product categories, scientific information and relevant B2B or B2C searches.",
        },
      ],
      ctaLabel: "Find a Search Strategy for Your Healthcare Business",
      ctaHref: "/contact",
    },
    performance: {
      eyebrow: "Performance & Evidence",
      heading: "What Have We Helped Healthcare Brands Rank For?",
      intro:
        "Search performance should be demonstrated through evidence, not promises. We evaluate performance across relevant rankings, traffic, AI citations and business enquiries.",
      metrics: [
        {
          title: "Google Search Rankings",
          description:
            "Tracked visibility across priority treatments, medical conditions and local Singapore search intent.",
        },
        {
          title: "Organic Traffic Growth",
          description:
            "Verified Google Search Console trends connecting educational and service pages to qualified visits.",
        },
        {
          title: "AI Search Visibility",
          description:
            "Dated ChatGPT, Gemini and Perplexity brand mentions and website citation monitoring.",
        },
        {
          title: "Organic Patient Acquisition",
          description:
            "Organic enquiries, appointment conversions and acquisition data where tracking permits.",
        },
      ],
    },
    relatedLinks: [
      {
        label: "ChatGPT & AI Advertising for Clinics",
        description:
          "Understand Singapore's AI advertising landscape and how to prepare your clinic.",
        href: "/services/chatgpt-ai-advertising-for-clinics",
      },
      {
        label: "Google Business Profile for Clinics",
        description:
          "Strengthen local visibility across Google Maps and nearby searches.",
        href: "/services/google-business-profile-for-clinics",
      },
      {
        label: "Google Ads for Clinics",
        description:
          "Pair long-term organic SEO with immediate paid search capture.",
        href: "/services/google-ads-for-clinics",
      },
    ],
    faqHeading: "FAQs About Medical SEO, GEO & AEO",
    faqs: [
      {
        question: "What is medical SEO?",
        answer:
          "Medical SEO is the process of improving the organic search visibility of doctors, medical clinics and healthcare brands. It combines technical website optimisation, keyword research, medical content development and website authority to help relevant audiences discover healthcare information and services.",
      },
      {
        question: "What is the difference between SEO, GEO and AEO?",
        answer:
          "SEO focuses on improving traditional search engine visibility. GEO focuses on discoverability within AI-generated responses, while AEO focuses on developing clear answers to relevant user questions. All three share many of the same technical, content and credibility foundations.",
      },
      {
        question: "How can my clinic rank on ChatGPT?",
        answer:
          "Unlike Google, ChatGPT does not have a fixed keyword ranking system. Clinics can improve their opportunities for discovery through credible medical content, accessible websites, professional profiles and relevant external references. Specific mentions, recommendations and citations cannot be guaranteed.",
      },
      {
        question: "How long does medical SEO take to show results?",
        answer:
          "Medical SEO is a long-term marketing investment. Results depend on your website's existing authority, technical condition, keyword competition and content quality. Meaningful improvements may take several months, with ongoing optimisation required.",
      },
      {
        question: "Can Fiture Health help my clinic rank in the top three on Google?",
        answer:
          "Our medical SEO strategies are designed to improve your website's competitiveness for relevant keywords through technical optimisation, medical content and website authority development. However, no agency can guarantee a specific Google ranking.",
      },
      {
        question: "Should my clinic invest in SEO or Google Ads?",
        answer:
          "Both serve different purposes. Google Ads for clinics provide paid search visibility, while medical SEO develops organic visibility over time. Combining both can support immediate patient acquisition and long-term search growth.",
      },
      {
        question: "Do you provide SEO for pharmaceutical companies and healthcare brands?",
        answer:
          "Yes. We develop healthcare SEO, GEO and AEO strategies around pharmaceutical products, medical devices, healthcare technologies and relevant professional or consumer audiences, taking applicable regulatory requirements into consideration.",
      },
      {
        question: "How do you measure GEO and AEO performance?",
        answer:
          "We monitor selected search questions, AI brand mentions, website citations, competitor visibility and available referral traffic data. Because AI-generated answers can change, performance is evaluated across multiple queries and measurement periods rather than a single fixed ranking.",
      },
    ],
    finalCta: {
      heading: "Ready for the Future? Meet Fiture Health.",
      body: "From Google rankings to AI-generated answers, we help your healthcare business strengthen its organic presence and become more discoverable to the audiences that matter.",
      tagline: "Fit for the Future of Healthcare Marketing.",
      primaryLabel: "Get Your Search & AI Visibility Assessment",
      secondaryLabel: "Speak to Our Team",
    },
  },

  "chatgpt-ai-advertising-for-clinics": {
    heroImage: "/images/resources/resources-hero-dark.jpg",
    showcaseImage: "/images/articles/doctor-tablet.jpg",
    showcaseClient: "Singapore AI Search Readiness",
    showcaseCaption: "Structured conversational medical content paired with eligible Google AI Overviews campaigns.",
    slug: "chatgpt-ai-advertising-for-clinics",
    metaTitle: "ChatGPT & AI Ads for Clinics Singapore | Fiture Health",
    metaDescription:
      "ChatGPT & AI advertising for clinics in Singapore. Build AI search visibility with healthcare GEO, AEO, and eligible Google AI campaigns by Fiture Health.",
    eyebrow: "ChatGPT & AI Advertising for Clinics in Singapore",
    heroHeadline: "When Patients Ask AI, Will Your Clinic Be Found?",
    heroSubheadline:
      "The way patients search for doctors, treatments and medical services is changing.",
    heroBody:
      "Beyond Google, patients are turning to ChatGPT, Gemini, Perplexity and other AI-powered platforms to research their healthcare options. At Fiture Health, we help clinics prepare for this shift through AI search optimisation, emerging advertising opportunities and strategic medical content development.",
    primaryCta: { label: "Get Your AI Visibility Assessment", href: "/contact" },
    secondaryCta: {
      label: "Explore Medical SEO, GEO & AEO",
      href: "/services/medical-seo-geo-aeo",
    },
    highlightsBar: [
      "AI Search Visibility",
      "Healthcare GEO & AEO",
      "AI Advertising Readiness",
    ],
    opportunity: {
      eyebrow: "The Shift in Patient Behaviour",
      heading: "Patients Are No Longer Just Searching. They're Asking.",
      intro: [
        "Instead of browsing multiple websites, patients can now receive consolidated answers, explanations and sources through a single conversation.",
        "For clinics, this introduces another consideration: how easily can AI-powered platforms discover and understand your medical expertise?",
      ],
      searchComparisons: {
        leftTitle: "Traditional Search",
        leftItems: [
          "“Dermatologist Singapore”",
          "“Dental implants Singapore”",
          "“Orthopaedic specialist near me”",
        ],
        rightTitle: "AI-Powered Conversational Search",
        rightItems: [
          "“What type of doctor should I see for persistent acne, and which clinics in Singapore offer acne treatments?”",
          "“What should I consider when choosing a dentist for dental implants in Singapore?”",
          "“Which medical specialist should I consult for persistent knee pain?”",
        ],
      },
      closingLine:
        "Being visible on Google is important. Being discoverable across AI search is becoming increasingly relevant.",
    },
    landscapeNotice: {
      eyebrow: "The Current AI Advertising Landscape",
      heading: "Can Your Clinic Advertise on ChatGPT?",
      updatedLabel: "Last updated: November 2026",
      paragraphs: [
        "ChatGPT advertising began rolling out in Singapore in September 2026. However, under OpenAI's current advertising policies, healthcare and medical service advertisements outside the United States remain generally prohibited.",
        "This means Singapore medical clinics should not currently plan on running direct ChatGPT advertising campaigns. At Fiture Health, we monitor emerging advertising opportunities, platform developments and healthcare-specific eligibility requirements.",
      ],
      platforms: [
        {
          name: "ChatGPT Ads",
          status:
            "Healthcare advertising in Singapore is currently generally prohibited. Our focus is on organic AI search visibility and future campaign readiness.",
        },
        {
          name: "Google AI Overviews",
          status:
            "Eligible Google Ads campaigns may appear within or alongside AI-generated search experiences, subject to healthcare advertising policies.",
        },
        {
          name: "Google AI Mode",
          status:
            "Explore advertising opportunities through eligible Google Search campaigns within conversational search experiences.",
        },
        {
          name: "Microsoft Copilot & Bing",
          status:
            "Explore eligible Microsoft Advertising campaigns that may appear across AI-powered search experiences.",
        },
        {
          name: "Gemini, Perplexity & Emerging AI Platforms",
          status:
            "We monitor emerging advertising formats while building organic brand citations and mentions today.",
        },
      ],
      footnote:
        "All advertising opportunities are subject to platform availability, healthcare eligibility and applicable Singapore regulations.",
      ctaLabel: "Explore Google Ads for Clinics",
      ctaHref: "/services/google-ads-for-clinics",
    },
    capabilities: {
      eyebrow: "What Can Your Clinic Do Today?",
      heading: "AI Search Optimisation & Advertising Readiness.",
      intro:
        "While direct ChatGPT advertising remains restricted for medical clinics, there are clear opportunities to strengthen your presence across AI-powered search and eligible advertising platforms.",
      items: [
        {
          title: "AI-Powered Google Advertising",
          description:
            "Review eligible Google Search campaigns for opportunities across traditional and AI-powered search experiences.",
        },
        {
          title: "Conversational Search Strategy",
          description:
            "Develop campaign and content strategies around the longer, more detailed questions patients ask when researching healthcare services.",
        },
        {
          title: "AI-Ready Medical Landing Pages",
          description:
            "Structure your clinic's service pages to communicate clear, relevant and medically accurate information that supports both patient understanding and discoverability.",
        },
        {
          title: "Generative & Answer Engine Optimisation (GEO & AEO)",
          description:
            "Support brand mentions, citations, doctor authority, and crawler accessibility across ChatGPT, Gemini, Perplexity and Copilot.",
        },
        {
          title: "Microsoft Advertising Opportunities",
          description:
            "Assess whether Microsoft Search advertising and its AI-powered placements suit your clinic's specialty and business objectives.",
        },
        {
          title: "Future ChatGPT Advertising Readiness",
          description:
            "Prepare your clinic's digital assets, brand positioning, landing pages and advertising strategy for future healthcare advertising eligibility.",
        },
      ],
      closingLine:
        "You cannot pay to control an AI-generated answer. But you can improve the quality and accessibility of the information available about your clinic.",
    },
    processSteps: {
      eyebrow: "Our Approach",
      heading: "Building Your Clinic's Presence Beyond Traditional Search.",
      steps: [
        {
          number: "01",
          title: "AI Visibility Assessment",
          description:
            "Assess how your clinic, doctors and medical services currently appear across relevant AI-powered search platforms.",
        },
        {
          number: "02",
          title: "Patient Question Research",
          description:
            "Identify the questions prospective patients ask about medical conditions, treatment options, specialists and healthcare providers.",
        },
        {
          number: "03",
          title: "Medical Content & Authority Development",
          description:
            "Develop original, doctor-reviewed educational content and strengthen your clinic's online professional information.",
        },
        {
          number: "04",
          title: "Search & AI Visibility Monitoring",
          description:
            "Monitor brand mentions, website citations, referral traffic and relevant search visibility across selected platforms.",
        },
        {
          number: "05",
          title: "Continuous Optimisation",
          description:
            "Refine your content and search strategy based on platform developments, visibility insights and patient discovery behaviour.",
        },
      ],
    },
    whoWeWorkWith: {
      eyebrow: "Built for Forward-Thinking Practices",
      heading: "Preparing Singapore Healthcare for AI Discovery.",
      intro:
        "Our AI search strategies complement your wider clinic patient acquisition objectives.",
      segments: [
        {
          title: "Specialist Doctors & Medical Clinics",
          description:
            "Ensure your clinical credentials, sub-specialties, and condition guides are clearly structured for AI answer engines.",
        },
        {
          title: "Aesthetic & Dental Practices",
          description:
            "Capture high-consideration conversational research around treatments, technology comparisons, and clinic selection.",
        },
        {
          title: "Medical Groups & Healthcare Brands",
          description:
            "Maintain consistent multi-location authority and brand citations across traditional and generative search.",
        },
      ],
    },
    performance: {
      eyebrow: "Measurement",
      heading: "Transparent AI Visibility Tracking.",
      intro:
        "Because AI responses vary dynamically, we evaluate visibility across structured query sets over time rather than promising a single fixed position.",
      metrics: [
        {
          title: "AI Brand Mentions",
          description:
            "Track how often your clinic and doctors appear across priority conversational healthcare queries.",
        },
        {
          title: "Website Citations",
          description:
            "Monitor direct source links and citations back to your clinic's medical articles and service pages.",
        },
        {
          title: "AI Referral & Search Traffic",
          description:
            "Measure referral visits and enquiries originating from AI-assisted discovery pathways.",
        },
      ],
    },
    relatedLinks: [
      {
        label: "Medical SEO, GEO & AEO",
        description:
          "Build the organic E-E-A-T foundation powering Google and AI search citations.",
        href: "/services/medical-seo-geo-aeo",
      },
      {
        label: "Google Ads for Clinics",
        description:
          "Run eligible Search campaigns appearing across Google AI Overviews and AI Mode.",
        href: "/services/google-ads-for-clinics",
      },
      {
        label: "Medical Website Design",
        description:
          "Technical architecture built for fast crawling by search engines and AI bots.",
        href: "/services/medical-clinic-healthcare-website-design",
      },
    ],
    faqHeading: "FAQs About ChatGPT & AI Advertising for Clinics",
    faqs: [
      {
        question: "Can medical clinics advertise on ChatGPT in Singapore?",
        answer:
          "As of November 2026, ChatGPT advertising is available in Singapore for eligible businesses. However, healthcare and medical service advertising outside the United States remains generally prohibited under OpenAI's current policies. We monitor these developments and will update our services when healthcare advertising eligibility changes.",
      },
      {
        question: "How can my clinic appear on ChatGPT?",
        answer:
          "Clinics can improve their eligibility for organic discovery through accessible website content, credible medical information, accurate professional profiles and appropriate technical search optimisation. Specific mentions, citations and recommendations cannot be guaranteed.",
      },
      {
        question: "Can I pay ChatGPT to recommend my clinic?",
        answer:
          "No. Paid advertising and organic ChatGPT responses operate separately. Advertising does not influence which clinics ChatGPT mentions or recommends in its answers.",
      },
      {
        question: "Where can clinics run AI advertising?",
        answer:
          "Clinics can explore eligible advertising opportunities through Google Ads and Microsoft Advertising, which integrate with certain AI-powered search experiences. Availability depends on the campaign type, medical service, location and applicable advertising policies.",
      },
      {
        question: "What is the difference between Medical SEO, GEO and AEO?",
        answer:
          "SEO focuses on traditional search visibility. GEO focuses on discoverability within generative AI responses, while AEO focuses on providing clear answers to user questions. These approaches share many of the same content quality and technical SEO foundations.",
      },
      {
        question: "Does Fiture Health guarantee rankings on ChatGPT?",
        answer:
          "No. AI platforms generate responses dynamically, and there is no guaranteed ranking position. Our strategies focus on strengthening your clinic's online credibility, accessibility and opportunities for relevant discovery.",
      },
    ],
    finalCta: {
      heading: "Ready for the Future? Meet Fiture Health.",
      body: "From traditional Google Search to conversational AI platforms, we help your clinic prepare for new patient discovery and advertising opportunities.",
      tagline: "Fit for the Future of Healthcare Marketing.",
      primaryLabel: "Get Your AI Visibility Assessment",
      secondaryLabel: "Speak to Our Team",
    },
  },

  "google-business-profile-for-clinics": {
    heroImage: "/images/clinics/medical-group.jpg",
    showcaseImage: "/images/portfolio/betterlife-full.jpg",
    showcaseClient: "Multi-Location Singapore Clinics",
    showcaseCaption: "Google Maps Local Pack management across Orchard, Novena, Central and East Singapore.",
    slug: "google-business-profile-for-clinics",
    metaTitle: "Google Business Profile Clinics Singapore | Fiture Health",
    metaDescription:
      "Improve your clinic's local visibility with Google Business Profile optimisation in Singapore. Reach nearby patients through Google Maps and local search.",
    eyebrow: "Google Business Profile Optimisation for Clinics",
    heroHeadline:
      "When Patients Search for a Clinic Nearby, Do They Find Yours?",
    heroSubheadline:
      "Google Business Profile Optimisation for Clinics in Singapore.",
    heroBody:
      "Your Google Business Profile is often one of the first things prospective patients see before visiting your website, calling your clinic or booking an appointment. We optimise and manage Google Business Profiles for medical clinics, doctors and healthcare practices to strengthen local search visibility and support patient acquisition.",
    primaryCta: {
      label: "Get Your Google Business Profile Assessment",
      href: "/contact",
    },
    secondaryCta: { label: "Explore Our Case Studies", href: "/case-studies" },
    highlightsBar: [
      "Google Maps",
      "Local Search Visibility",
      "Patient Acquisition",
    ],
    opportunity: {
      eyebrow: "The Opportunity & Local Pack Factors",
      heading: "Your Clinic Could Be Around the Corner. But Invisible on Google.",
      intro: [
        "When patients need medical care, proximity often influences their search. They want to know which clinics are nearby, what services are available, when the clinic is open and how they can make an appointment.",
        "When patients perform a local search, Google displays the Local Pack based primarily on three factors:",
      ],
      searchComparisons: {
        leftTitle: "What Are Nearby Patients Searching For?",
        leftItems: [
          "“Medical clinic near me”",
          "“Aesthetic clinic Orchard”",
          "“Dental clinic Tampines”",
          "“Gynaecologist Novena”",
          "“Orthopaedic specialist Singapore”",
          "“Dermatologist near me”",
          "“ENT clinic Mount Elizabeth”",
          "“Physiotherapy clinic CBD”",
        ],
      },
      cards: [
        {
          title: "Relevance",
          description:
            "How closely your clinic's business information, medical services and categories match what a prospective patient is searching for.",
        },
        {
          title: "Distance",
          description:
            "How close your clinic is to the location associated with the patient's search.",
        },
        {
          title: "Prominence",
          description:
            "How established and recognisable your clinic is, based on information available across the web and other relevant signals.",
        },
      ],
      closingLine:
        "A Google Business Profile is more than a listing. It is part of your clinic's patient acquisition strategy.",
    },
    capabilities: {
      eyebrow: "Our Services",
      heading:
        "We Don't Just Set Up Your Google Business Profile. We Manage It.",
      intro:
        "Creating a Google Business Profile is only the beginning. Maintaining accurate information, monitoring performance and developing your local search presence require ongoing attention.",
      items: [
        {
          title: "Google Business Profile Setup & Optimisation",
          description:
            "Set up, claim and optimise eligible clinic profiles, including business categories, clinic descriptions, contact information and operating hours.",
        },
        {
          title: "Google Maps SEO",
          description:
            "Develop local search strategies around your clinic's medical specialty, physical location, service offerings and relevant patient searches.",
        },
        {
          title: "Clinic Services & Business Information",
          description:
            "Maintain accurate information about your medical services, doctors, clinic locations and appointment contact options.",
        },
        {
          title: "Healthcare Photography & Profile Content",
          description:
            "Showcase your clinic environment, facilities and medical team through appropriate professional photography and factual business updates.",
        },
        {
          title: "Online Reputation Monitoring",
          description:
            "Monitor patient feedback and develop appropriate, privacy-conscious response processes that consider applicable Singapore healthcare advertising requirements.",
        },
        {
          title: "Multi-Location Profile & Directory Management",
          description:
            "Maintain consistent, accurate business information across multiple clinic branches, location pages and healthcare directories.",
        },
      ],
      closingLine:
        "Our Google Business Profile management services complement your wider Medical SEO, GEO & AEO strategy.",
      ctaLabel: "Discuss Your Google Business Profile Strategy",
      ctaHref: "/contact",
    },
    whoWeWorkWith: {
      eyebrow: "Who We Work With",
      heading:
        "Different Locations. Different Clinics. Different Local Search Strategies.",
      intro:
        "Your clinic's specialty, location and target patient demographics influence how your local search strategy should be developed.",
      segments: [
        {
          title: "Aesthetic Clinics",
          subtitle: "Stand out in competitive locations.",
          description:
            "Strengthen local visibility across relevant aesthetic treatment searches, particularly in high-density hubs like Orchard and Novena.",
        },
        {
          title: "Specialist Clinics & Doctors",
          subtitle: "Be found for your medical specialty.",
          description:
            "Optimise relevant clinic and eligible practitioner profiles to communicate clinical expertise, specialisations and practice locations.",
        },
        {
          title: "Dental Clinics",
          subtitle: "Reach patients looking for dental care nearby.",
          description:
            "Develop local search strategies around general dentistry, orthodontics, specialist dental services and clinic accessibility.",
        },
        {
          title: "General Practitioner Clinics",
          subtitle: "Build visibility within your neighbourhood.",
          description:
            "Maintain accurate clinic information, opening hours and contact details to support community-based patient discovery.",
        },
        {
          title: "Medical Groups & Newly Established Clinics",
          subtitle: "Make every clinic location discoverable from day one.",
          description:
            "Manage multiple branch profiles with consistent brand governance, verification support and individual location performance reporting.",
        },
      ],
      ctaLabel: "Find a Local Search Strategy for Your Clinic",
      ctaHref: "/contact",
    },
    performance: {
      eyebrow: "Performance Tracking",
      heading: "From Google Maps Visibility to Clinic Enquiries.",
      intro:
        "We look beyond profile views to understand how your Google Business Profile contributes to local patient discovery.",
      metrics: [
        {
          title: "Google Maps Rankings",
          description:
            "Monitor your clinic's visibility for relevant local medical searches across selected geographical areas.",
        },
        {
          title: "Profile Views & Website Clicks",
          description:
            "Understand how frequently your clinic is discovered on Search & Maps and drives website visits.",
        },
        {
          title: "Call Clicks & Direction Requests",
          description:
            "Track telephone button taps, direction requests, and enquiry attribution where available.",
        },
      ],
    },
    relatedLinks: [
      {
        label: "Medical SEO, GEO & AEO",
        description:
          "Connect your Google Business Profile with strong website medical SEO authority.",
        href: "/services/medical-seo-geo-aeo",
      },
      {
        label: "Google Ads for Clinics",
        description:
          "Pair organic Google Maps discovery with targeted paid search campaigns.",
        href: "/services/google-ads-for-clinics",
      },
      {
        label: "HCSA Compliance Guide",
        description:
          "Learn how Singapore HCSA rules apply to online reviews and clinic profiles.",
        href: "/resources",
      },
    ],
    faqHeading: "FAQs About Google Business Profile for Clinics",
    faqs: [
      {
        question: "What is Google Business Profile for clinics?",
        answer:
          "Google Business Profile, formerly known as Google My Business, is a free Google tool that allows medical clinics and eligible doctors to manage their business information across Google Search and Google Maps. It helps prospective patients discover clinic locations, services, operating hours and contact information.",
      },
      {
        question: "How can my clinic rank higher on Google Maps?",
        answer:
          "Clinics can strengthen their local search visibility through accurate business information, appropriate business categories, relevant website content and a credible online presence. Google also considers the searcher's location, meaning rankings can vary across different geographical areas.",
      },
      {
        question:
          "Can Fiture Health help my clinic rank in the top three on Google Maps?",
        answer:
          "Our Google Maps SEO strategies focus on improving the factors that can support local search visibility. However, no agency can guarantee a permanent top-three ranking because results depend on relevance, distance, competition and Google's ranking systems.",
      },
      {
        question: "Can individual doctors have their own Google Business Profile?",
        answer:
          "Eligible public-facing doctors and medical practitioners may have individual profiles in accordance with Google's practitioner guidelines. We assess whether a separate doctor profile is appropriate based on the practice structure and eligibility requirements.",
      },
      {
        question: "Can clinics collect Google reviews in Singapore?",
        answer:
          "Singapore healthcare providers must consider applicable healthcare advertising regulations when handling patient reviews. Unsolicited, unpaid and authentic reviews may be permitted under relevant conditions. We do not encourage incentivised reviews, fabricated testimonials or the inappropriate reproduction of patient reviews in advertising.",
      },
      {
        question:
          "What is the difference between Google Business Profile and medical SEO?",
        answer:
          "Google Business Profile optimisation primarily focuses on local visibility across Google Maps and local search results. Medical SEO focuses on the organic visibility of your website. Both complement each other in supporting patient discovery.",
      },
      {
        question: "Do you manage Google Business Profiles for multiple clinic locations?",
        answer:
          "Yes. We develop coordinated profile management and local SEO strategies for medical groups and clinic chains, with individual optimisation and performance monitoring for eligible locations.",
      },
    ],
    finalCta: {
      heading: "Ready for the Future? Meet Fiture Health.",
      body: "Your clinic's next patient could be searching just around the corner. Let's strengthen your local search presence and make your clinic easier to discover.",
      tagline: "Fit for the Future of Healthcare Marketing.",
      primaryLabel: "Get Your Google Business Profile Assessment",
      secondaryLabel: "Speak to Our Team",
    },
  },

  "healthcare-pharmaceutical-brand-marketing": {
    heroImage: "/images/resources/resources-studio-film.jpg",
    showcaseImage: "/images/portfolio/msd-full.jpg",
    showcaseClient: "Hyphens Pharma & MSDermatology",
    showcaseCaption: "Integrated B2B doctor collaborations, workshops, 3D scientific animations and compliant B2C campaigns.",
    slug: "healthcare-pharmaceutical-brand-marketing",
    metaTitle: "Healthcare & Pharma Marketing Singapore | Fiture Health",
    metaDescription:
      "Healthcare and pharmaceutical brand marketing in Singapore. B2B and B2C campaigns, doctor collaborations, influencer marketing, social media and advertising.",
    eyebrow: "Healthcare & Pharmaceutical Brand Marketing in Singapore",
    heroHeadline: "From the Medical Community to the Consumer Market.",
    heroSubheadline:
      "Doctor collaborations, influencer marketing, social media, digital advertising and creative production, all under one roof.",
    heroBody:
      "Are you a healthcare or pharmaceutical brand looking to strengthen your B2B and B2C marketing in Singapore? From engaging doctors and healthcare professionals to building brand awareness among consumers, Fiture Health develops integrated marketing strategies tailored to your commercial objectives.",
    primaryCta: {
      label: "Discuss Your Brand Marketing Strategy",
      href: "/contact",
    },
    secondaryCta: { label: "Explore Our Portfolio", href: "/case-studies" },
    highlightsBar: [
      "Doctor Collaborations",
      "Influencer Marketing",
      "Brand Marketing",
      "Social Media",
    ],
    opportunity: {
      eyebrow: "Why Fiture Health",
      heading: "You Know Your Product. We Know Healthcare Marketing.",
      intro: [
        "Marketing a healthcare brand requires more than good-looking content and advertising. It requires an understanding of the medical community, consumer behaviour, scientific communication and the regulatory landscape.",
        "At Fiture Health, we work closely with doctors, medical clinics and healthcare brands, giving us a unique understanding of both the professional and consumer sides of healthcare marketing.",
      ],
      cards: [
        {
          title: "We Understand Doctors",
          description:
            "We understand medical communication and the information that matters to healthcare professionals.",
        },
        {
          title: "We Understand Consumers",
          description:
            "We develop relatable content and campaigns that make complex healthcare information easier to understand.",
        },
        {
          title: "We Understand Brands",
          description:
            "We align your marketing strategy with your brand positioning, commercial objectives and growth priorities.",
        },
        {
          title: "We Understand Healthcare",
          description:
            "We develop campaigns with consideration for Singapore's healthcare and health product advertising requirements.",
        },
      ],
      closingLine:
        "Healthcare is not just one of the industries we serve. It's the industry we specialise in.",
    },
    capabilities: {
      eyebrow: "B2B, B2C & Full-Service Capabilities",
      heading: "Your Healthcare Brand Marketing, All Under One Roof.",
      intro:
        "Two audiences. Different marketing strategies — bringing together brand strategy, doctor collaborations, creator marketing, creative production and digital advertising.",
      items: [
        {
          title: "01. Brand Strategy & Marketing",
          subtitle: "Give your brand a stronger position in the market.",
          description:
            "Brand positioning, market & competitor research, brand messaging, campaign conceptualisation, creative direction and product launch strategy.",
        },
        {
          title: "02. Doctor Collaborations & KOL Marketing",
          subtitle: "Connect your brand with the medical community.",
          description:
            "Doctor & KOL identification, doctor-led educational videos, medical expert interviews, scientific discussions, professional education and medical workshops.",
        },
        {
          title: "03. Influencer & Content Creator Marketing",
          subtitle: "Work with creators who fit your brand.",
          description:
            "Creator research, outreach, campaign briefing, product seeding (where permitted), sponsored content management and performance reporting.",
        },
        {
          title: "04. Social Media & Digital Advertising",
          subtitle: "Build your brand across B2B and B2C channels.",
          description:
            "Instagram, Facebook, TikTok, LinkedIn marketing, B2B lead generation, brand awareness campaigns, retargeting and original advertising creatives.",
        },
        {
          title: "05. Healthcare Content & Creative Production",
          subtitle: "Make the science behind your brand easier to understand.",
          description:
            "Commercial videos, product photography, medical animations, mechanism-of-action visualisations, scientific storytelling and 3D product visualisations.",
        },
        {
          title: "06. Product Launches, Websites, SEO & AI Search",
          subtitle: "Give your next product the introduction it deserves.",
          description:
            "Pre-launch campaigns, professional launch events, healthcare websites, campaign landing pages, and SEO, GEO & AEO organic discoverability.",
        },
      ],
      closingLine: "One brand strategy, with the right approach for each audience.",
      ctaLabel: "Let's Discuss Your Brand Marketing Objectives",
      ctaHref: "/contact",
    },
    whoWeWorkWith: {
      eyebrow: "Who We Work With",
      heading: "Different Healthcare Brands. Different Commercial Objectives.",
      intro:
        "We work with healthcare and pharmaceutical companies across different product categories, distribution channels and stages of brand development.",
      segments: [
        {
          title: "Pharmaceutical Companies",
          description:
            "Professional engagement strategies, medical education, scientific communication and pharmaceutical brand campaigns for appropriate audiences.",
        },
        {
          title: "Medical Device & Technology Companies",
          description:
            "Communicate scientific foundations, intended applications and product features through professional content and B2B marketing.",
        },
        {
          title: "Medical Aesthetic Brands & Distributors",
          description:
            "Strengthen presence within the aesthetic medical community through doctor collaborations, professional education and industry campaigns.",
        },
        {
          title: "Dermatological, Skincare & Health Supplement Brands",
          description:
            "Bring formulations and ingredients to life through brand storytelling, influencer campaigns and eligible consumer marketing.",
        },
        {
          title: "Consumer Healthcare, Digital Health & Distributors",
          description:
            "Build recognition and consumer engagement through integrated social media, localised marketing strategies and brand activations.",
        },
      ],
    },
    performance: {
      eyebrow: "Results & Measurement",
      heading: "Creative Work. Commercial Objectives. Measurable Results.",
      intro:
        "We evaluate campaign performance based on your brand's objectives, from professional engagement and consumer awareness to digital performance and commercial opportunities.",
      metrics: [
        {
          title: "Healthcare Professionals Reached",
          description:
            "Track B2B medical community engagement across workshops, doctor videos and LinkedIn campaigns.",
        },
        {
          title: "Influencer & Brand Awareness Reach",
          description:
            "Evaluate creator campaign performance, social engagement and share of voice across consumer audiences.",
        },
        {
          title: "B2B Enquiries & Commercial Performance",
          description:
            "Measure qualified trade, clinic and distributor enquiries alongside advertising return.",
        },
      ],
    },
    relatedLinks: [
      {
        label: "Medical SEO, GEO & AEO",
        description:
          "Develop your healthcare brand's discoverability across Google and AI search.",
        href: "/services/medical-seo-geo-aeo",
      },
      {
        label: "Medical Website Design & Development",
        description:
          "Corporate, product and scientific websites built for pharma & healthcare brands.",
        href: "/services/medical-clinic-healthcare-website-design",
      },
      {
        label: "Our Healthcare Portfolio",
        description:
          "See our real work across clinics, doctors and regional healthcare partners.",
        href: "/case-studies",
      },
    ],
    faqHeading: "FAQs About Healthcare & Pharmaceutical Brand Marketing",
    faqs: [
      {
        question: "What is healthcare brand marketing?",
        answer:
          "Healthcare brand marketing involves developing strategies to strengthen a healthcare company's brand identity, market presence and audience engagement. It includes brand positioning, professional communication, creative production, social media, digital advertising and relevant collaborations.",
      },
      {
        question:
          "Does Fiture Health work with established pharmaceutical brands?",
        answer:
          "Yes. We work with healthcare and pharmaceutical brands looking to strengthen their existing market presence, introduce new products, engage healthcare professionals and develop ongoing brand marketing campaigns.",
      },
      {
        question: "Can Fiture Health help our brand launch in Singapore?",
        answer:
          "Yes. We support healthcare brands with product launch strategies, localised marketing, doctor collaborations, influencer campaigns, social media management and creative production, subject to applicable requirements.",
      },
      {
        question: "Can you help our pharmaceutical brand collaborate with doctors?",
        answer:
          "We identify and coordinate relevant opportunities for collaboration with doctors and healthcare professionals through medical education, scientific discussions, professional interviews and industry events. Each collaboration is structured according to its purpose, product category and applicable regulations.",
      },
      {
        question:
          "What is the difference between B2B and B2C pharmaceutical marketing?",
        answer:
          "B2B pharmaceutical marketing focuses on healthcare professionals, medical organisations, distributors and commercial decision-makers. B2C marketing focuses on appropriate consumer education and permitted public-facing brand or product communication. Each requires a different strategy, messaging approach and choice of channels.",
      },
      {
        question:
          "Can pharmaceutical brands advertise directly to consumers in Singapore?",
        answer:
          "Public advertising eligibility depends on the product classification. Prescription-only medicines and professional-use-only medical devices are subject to restrictions on public promotion. Other healthcare products may be advertised in accordance with applicable HSA requirements.",
      },
      {
        question: "Can you work with our existing international marketing team?",
        answer:
          "Yes. We can work alongside your regional or international marketing teams to adapt global brand guidelines, campaign concepts and approved marketing materials for the Singapore market.",
      },
    ],
    finalCta: {
      heading: "Ready for the Future? Meet Fiture Health.",
      body: "Whether you are looking to strengthen your pharmaceutical brand, reach more healthcare professionals, engage consumers or introduce your next product, we bring the right marketing capabilities together.",
      tagline: "Fit for the Future of Healthcare Marketing.",
      primaryLabel: "Discuss Your Brand Marketing Strategy",
      secondaryLabel: "Speak to Our Team",
    },
  },

  "medical-clinic-healthcare-website-design": {
    heroImage: "/images/clinics/new-clinic.jpg",
    showcaseImage: "/images/portfolio/dermally-full.jpg",
    showcaseClient: "DermAlly & Redefine Perfection",
    showcaseCaption: "Custom mobile-first clinic and pharma websites built for brand trust, search visibility and bookings.",
    slug: "medical-clinic-healthcare-website-design",
    metaTitle: "Medical Website Design & Dev Singapore | Fiture Health",
    metaDescription:
      "Medical website design and development in Singapore for clinics, doctors and healthcare brands. Custom websites built for branding, SEO and patient enquiries.",
    eyebrow: "Medical & Healthcare Website Design in Singapore",
    heroHeadline: "Your Website Is Often Your Patient's First Consultation.",
    heroSubheadline:
      "Medical & Healthcare Website Design and Development in Singapore.",
    heroBody:
      "Before patients meet your doctors, visit your clinic or make an appointment, they may already have formed an impression of your practice through your website. At Fiture Health, we design and develop custom websites for doctors, medical clinics, pharmaceutical companies and healthcare brands.",
    primaryCta: { label: "Let's Build Your Website", href: "/contact" },
    secondaryCta: {
      label: "Explore Our Website Portfolio",
      href: "/case-studies",
    },
    highlightsBar: [
      "Website Design",
      "Website Development",
      "SEO, GEO & AEO",
      "Conversion Optimisation",
    ],
    opportunity: {
      eyebrow: "Our Difference",
      heading:
        "A Beautiful Website Means Little If It Doesn't Work for Your Business.",
      intro: [
        "Your website should do more than introduce your clinic or showcase your products. It should help your audience understand what you offer, find the information they need and know what to do next.",
      ],
      cards: [
        {
          title: "Designed for Your Brand",
          description:
            "Establish a digital identity that reflects your medical expertise, brand positioning and professional image.",
        },
        {
          title: "Designed for Your Audience",
          description:
            "Create an intuitive experience that makes healthcare information easier to navigate and understand.",
        },
        {
          title: "Designed for Search",
          description:
            "Build strong technical and content foundations for visibility across Google and AI-powered search platforms.",
        },
        {
          title: "Designed for Business",
          description:
            "Create clear user journeys that support patient enquiries, appointment bookings, product discovery and business opportunities.",
        },
      ],
      closingLine: "We design around your business, not around a template.",
    },
    capabilities: {
      eyebrow: "Our Website Services",
      heading: "From the First Design to the Final Launch.",
      intro:
        "Our medical website design and development services bring strategy, design, content and technology together.",
      items: [
        {
          title: "01. Website Strategy & Planning",
          description:
            "Develop your website structure around your medical specialties, services, target audience and commercial priorities.",
        },
        {
          title: "02. Custom Website Design",
          description:
            "Create a distinctive digital identity through customised layouts, typography, colour palettes and visual storytelling.",
        },
        {
          title: "03. Website Development",
          description:
            "Develop responsive, mobile-friendly websites with scalable content management systems.",
        },
        {
          title: "04. Medical Website Copywriting",
          description:
            "Produce clear, professionally written content for medical treatments, conditions, doctor profiles, healthcare products and brand pages.",
        },
        {
          title: "05. SEO, GEO & AEO Integration",
          description:
            "Develop search-friendly website structures and content foundations that support discoverability across traditional and AI-powered search platforms.",
        },
        {
          title: "06. Landing Pages, Photography & Ongoing Care",
          description:
            "Build campaign landing pages, shoot original doctor portraits & clinic photography, and support ongoing maintenance and optimisation.",
        },
      ],
      ctaLabel: "Discuss Your Website Project",
      ctaHref: "/contact",
    },
    processSteps: {
      eyebrow: "Opening a Clinic Soon?",
      heading: "Your Website Should Be Ready Before You Are.",
      intro:
        "A medical website typically takes 4–12 weeks to design and develop. If you are preparing for a new clinic opening, we recommend starting at least 12 weeks before your official launch.",
      steps: [
        {
          number: "01",
          title: "Discovery & Strategy",
          description:
            "Understand your business objectives, medical specialties, brand identity, target audience and website requirements.",
        },
        {
          number: "02",
          title: "Website Structure & Content",
          description:
            "Develop your sitemap, treatment pages, doctor profiles, medical copywriting and SEO keyword strategy.",
        },
        {
          number: "03",
          title: "UI/UX Design & Creative Production",
          description:
            "Design your website's visual identity, desktop and mobile layouts, alongside original photography, videos and creative assets.",
        },
        {
          number: "04",
          title: "Website Development",
          description:
            "Bring the approved designs to life through responsive development, content integration and relevant functionalities.",
        },
        {
          number: "05",
          title: "Testing & Optimisation",
          description:
            "Review functionality, mobile responsiveness, loading performance, SEO foundations and enquiry pathways.",
        },
        {
          number: "06",
          title: "Website Launch & Ongoing Support",
          description:
            "Launch your website and support your business through ongoing maintenance, content updates and digital marketing.",
        },
      ],
      closingLine:
        "Don't wait until your clinic opens to start building its digital presence.",
    },
    whoWeWorkWith: {
      eyebrow: "Who We Build Websites For",
      heading: "Different Healthcare Businesses. Different Websites.",
      intro: "Your website should reflect the way your healthcare business operates.",
      segments: [
        {
          title: "Aesthetic Clinics",
          description:
            "Premium, visually driven websites featuring treatments, skin concerns, medical technologies and doctor expertise.",
        },
        {
          title: "Specialist Clinics & Doctors",
          description:
            "Professional websites structured around medical conditions, specialist services, clinical expertise and patient education.",
        },
        {
          title: "Dental Clinics",
          description:
            "Patient-friendly websites covering dental services, treatment options, doctor profiles and appointment enquiries.",
        },
        {
          title: "Medical Groups & Clinic Chains",
          description:
            "Scalable websites with individual clinic locations, doctor directories, medical specialties and centralised brand management.",
        },
        {
          title: "Pharmaceutical, Medical Device & Consumer Healthcare Brands",
          description:
            "Corporate, product and technology websites communicating scientific information, educational resources and B2B or e-commerce pathways.",
        },
      ],
    },
    performance: {
      eyebrow: "Website Performance",
      heading: "We Don't Just Build Websites. We Build Them to Perform.",
      intro:
        "A website is the foundation of your digital marketing ecosystem. Every visit from Google Ads, social media, organic search or brand campaigns should have a clear next step.",
      metrics: [
        {
          title: "Search Visibility & Speed",
          description:
            "Search-friendly architecture, structured medical content, and optimised media performance.",
        },
        {
          title: "Mobile & User Experience",
          description:
            "Responsive layouts across mobile phones, tablets and desktops with intuitive navigation.",
        },
        {
          title: "Conversion & Tracking",
          description:
            "Strategic enquiry buttons, appointment booking integration, and analytics tracking.",
        },
      ],
    },
    relatedLinks: [
      {
        label: "Medical SEO, GEO & AEO Services",
        description:
          "Build ongoing search visibility on top of your high-converting website.",
        href: "/services/medical-seo-geo-aeo",
      },
      {
        label: "Google Ads & Social Media Campaigns",
        description:
          "Drive high-intent prospective patients directly to your optimised landing pages.",
        href: "/services/google-ads-for-clinics",
      },
      {
        label: "Healthcare & Pharmaceutical Brand Marketing",
        description:
          "Develop a consistent B2B and B2C digital presence beyond your website.",
        href: "/services/healthcare-pharmaceutical-brand-marketing",
      },
    ],
    faqHeading: "FAQs About Medical Website Design & Development",
    faqs: [
      {
        question: "How much does a medical website cost in Singapore?",
        answer:
          "Website development costs depend on the number of pages, design requirements, functionality, content development and technical integrations. We provide customised proposals based on your business requirements.",
      },
      {
        question: "Do you design websites specifically for medical clinics?",
        answer:
          "Yes. We specialise in website design for aesthetic clinics, specialist practices, dental clinics, medical groups, doctors and healthcare businesses.",
      },
      {
        question: "Do you build websites for pharmaceutical companies?",
        answer:
          "Yes. We develop corporate websites, healthcare product websites, professional education platforms and campaign landing pages, with consideration for product classifications and applicable advertising requirements.",
      },
      {
        question: "Do you provide medical website copywriting?",
        answer:
          "Yes. Our services include medical treatment pages, condition-based content, doctor profiles, brand copywriting, healthcare product information and SEO-focused content, subject to appropriate medical and regulatory review.",
      },
      {
        question: "Will my website be optimised for Google?",
        answer:
          "We incorporate technical and on-page SEO foundations into our website development process. Ongoing SEO services are also available to support long-term organic search visibility.",
      },
      {
        question: "Can you integrate appointment booking systems?",
        answer:
          "Yes, subject to the compatibility of your existing booking platform. We can also integrate appropriate enquiry forms, contact buttons and appointment pathways.",
      },
      {
        question: "Can you produce the photography and videos for our website?",
        answer:
          "Yes. Our creative production services include doctor portraits, clinic photography, corporate videos, product photography and medical animations.",
      },
      {
        question: "How long does it take to develop a medical website?",
        answer:
          "A medical website typically takes 4–12 weeks depending on the project scope, number of pages, functionality, content requirements and approval process.",
      },
    ],
    finalCta: {
      heading: "Ready for the Future? Meet Fiture Health.",
      body: "Your website should reflect where your healthcare business is going, not just where it is today. Let's build a digital presence that fits your brand, your audience and your ambitions.",
      tagline: "Fit for the Future of Healthcare Marketing.",
      primaryLabel: "Let's Build Your Website",
      secondaryLabel: "Speak to Our Team",
    },
  },
};

export const SERVICE_SLUGS = Object.keys(SERVICE_DETAIL_PAGES);
