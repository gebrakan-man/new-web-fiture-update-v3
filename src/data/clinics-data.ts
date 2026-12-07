import type { FaqItem } from "./site-data";

export interface ClinicSpecialtyData {
  slug: string;
  label: string;
  shortLabel: string;
  category: "specialty" | "practice-type";
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroSummary: string;
  heroImage: string;
  secondaryImage: string;
  leadEyebrow: string;
  leadHeading: string;
  leadParagraphs: string[];
  patientJourneyStages: {
    step: string;
    title: string;
    detail: string;
  }[];
  searchQueries: {
    google: string[];
    ai: string[];
  };
  coreServices: {
    title: string;
    description: string;
    href: string;
  }[];
  complianceNotes: {
    title: string;
    detail: string;
  }[];
  relatedCaseSlugs: string[];
  faqs: FaqItem[];
}

export const CLINIC_SPECIALTIES: Record<string, ClinicSpecialtyData> = {
  "aesthetic-clinic": {
    slug: "aesthetic-clinic",
    label: "Aesthetic Clinic Marketing",
    shortLabel: "Aesthetic Clinic",
    category: "specialty",
    metaTitle: "Aesthetic Clinic Marketing Singapore | Fiture Health",
    metaDescription:
      "Strategic marketing for aesthetic and dermatology clinics in Singapore. HCSA-compliant treatment positioning, doctor-led reels, Medical SEO and Meta Ads.",
    heroHeadline:
      "Differentiate your aesthetic clinic beyond promotional clutter.",
    heroSummary:
      "In Singapore's dense aesthetic hubs from Orchard to Novena, patients evaluate clinical authority, doctor clarity, and realistic outcomes long before booking a consultation.",
    heroImage: "/images/clinics/aesthetic-clinic.jpg",
    secondaryImage: "/images/portfolio/illumia-full.jpg",
    leadEyebrow: "Aesthetic & dermatology",
    leadHeading:
      "Built for high-consideration skin, laser and medical aesthetic practices.",
    leadParagraphs: [
      "Aesthetic clinic patients rarely choose on price alone. They compare technologies, watch doctor explanations, verify clinic credentials on Google Maps, and ask AI platforms which clinics treat specific skin concerns safely.",
      "Fiture Health pairs clean clinical positioning with doctor-led video production, condition-level Medical SEO, GEO & AEO, and performance-driven Meta and Google advertising — all structured with Singapore HCSA rules in mind.",
    ],
    patientJourneyStages: [
      {
        step: "01",
        title: "Skin concern discovery",
        detail:
          "Patients research pigmentation, acne scars, skin laxity or hair thinning across Instagram Reels, Google Search and ChatGPT.",
      },
      {
        step: "02",
        title: "Doctor authority & education",
        detail:
          "Clear, factual doctor-to-camera explanations demystify devices, downtime and realistic clinical expectations.",
      },
      {
        step: "03",
        title: "Local & treatment comparison",
        detail:
          "Optimised treatment landing pages and Google Business Profiles capture high-intent nearby searches in Orchard, Novena and CBD.",
      },
      {
        step: "04",
        title: "Enquiry & revenue attribution",
        detail:
          "Direct WhatsApp and booking funnels measure cost per enquiry, consultation conversion and treatment portfolio revenue.",
      },
    ],
    searchQueries: {
      google: [
        "Acne scar treatment Singapore",
        "Aesthetic clinic Orchard",
        "Pigmentation laser clinic Singapore",
        "HIFU skin tightening Singapore",
        "Dermatologist for eczema Singapore",
      ],
      ai: [
        "“Which aesthetic clinics in Singapore treat depressed acne scars safely?”",
        "“How should I choose between picosecond laser and RF microneedling in Singapore?”",
        "“What qualifications should I look for in an aesthetic doctor in Singapore?”",
      ],
    },
    coreServices: [
      {
        title: "Clinic Social Media & Doctor Reels",
        description:
          "Doctor-led treatment explainers, skin education carousels, and clean clinical art direction across Instagram, Facebook and TikTok.",
        href: "/services/clinic-social-media-marketing",
      },
      {
        title: "Meta Advertising for Aesthetic Clinics",
        description:
          "Revenue-led paid social campaigns with original in-house ad creatives tailored to your highest-priority treatments and new devices.",
        href: "/services/meta-ads-for-clinics",
      },
      {
        title: "Google Ads & Treatment SEM",
        description:
          "Capture active high-intent treatment searches with compliant ad copy routed directly to dedicated consultation pages.",
        href: "/services/google-ads-for-clinics",
      },
      {
        title: "Medical SEO, GEO & AEO",
        description:
          "Rank organically for skin concerns and medical technologies across Google Search, ChatGPT, Gemini and Perplexity.",
        href: "/services/medical-seo-geo-aeo",
      },
    ],
    complianceNotes: [
      {
        title: "Singapore HCSA advertising alignment",
        detail:
          "All reels, landing pages and ad creatives avoid prohibited inducements, exaggerated before-and-after framing, or unverified superiority claims.",
      },
      {
        title: "Factual device & treatment communication",
        detail:
          "Device mechanisms, suitability and realistic clinical context are written clearly and reviewed with your medical director prior to launch.",
      },
      {
        title: "Attribution connected to clinic revenue",
        detail:
          "Reporting tracks enquiry quality, consultation bookings and priority treatment growth rather than vanity engagement alone.",
      },
    ],
    relatedCaseSlugs: [
      "new-aesthetic-clinic-financial-district",
      "solo-doctor-aesthetic-clinic-brand-building",
      "aesthetic-clinic-cost-efficient-meta-ads",
    ],
    faqs: [
      {
        question:
          "How can an aesthetic clinic stand out in saturated areas like Orchard or Novena?",
        answer:
          "Standing out requires clear clinical positioning around your doctors' expertise and signature treatment protocols rather than generic discount promotions. Combining doctor-led educational films, clean visual branding and high-intent search visibility builds pre-consultation trust.",
      },
      {
        question:
          "Can aesthetic clinics run Google Ads and Meta Ads in Singapore?",
        answer:
          "Yes, for eligible services subject to Singapore HCSA healthcare advertising regulations and each platform's medical advertising policies. We structure copy, visuals and targeting carefully to minimise rejections while staying compliant.",
      },
      {
        question:
          "How do you showcase new aesthetic devices or skin technologies?",
        answer:
          "We pair treatment landing pages, 3D or visual mechanism-of-action breakdowns, doctor Q&A videos and targeted search and social campaigns so patients understand who a technology is suitable for before booking.",
      },
    ],
  },

  "orthopedic-clinic": {
    slug: "orthopedic-clinic",
    label: "Orthopaedic Clinic Marketing",
    shortLabel: "Orthopedic Clinic",
    category: "specialty",
    metaTitle: "Orthopaedic Clinic Marketing Singapore | Fiture Health",
    metaDescription:
      "Specialised digital marketing for orthopaedic surgeons and clinics in Singapore. Condition-led Medical SEO, Google Ads, doctor education videos and GP authority.",
    heroHeadline:
      "Connect patients experiencing joint, spine and sports injuries with specialist care.",
    heroSummary:
      "Patients researching knee pain, torn ligaments or back conditions seek clear, reassuring medical explanations and credible specialist credentials before scheduling an assessment.",
    heroImage: "/images/clinics/specialist-clinic.jpg",
    secondaryImage: "/images/portfolio/msd-full.jpg",
    leadEyebrow: "Orthopaedic & sports medicine",
    leadHeading:
      "Condition-led discoverability built around clinical authority.",
    leadParagraphs: [
      "Orthopaedic patients typically start with symptoms — persistent knee pain, shoulder stiffness, slipped disc or sports injury recovery — before they know the exact diagnosis or sub-specialty surgeon they need.",
      "We structure orthopaedic websites, Medical SEO, GEO & AEO, Google Search campaigns and specialist explainer videos around real patient symptoms and recovery questions, helping your practice earn trust from both patients and referring GPs.",
    ],
    patientJourneyStages: [
      {
        step: "01",
        title: "Symptom & injury research",
        detail:
          "Patients and family caregivers search Google and AI tools to understand chronic joint pain, sports tears or conservative vs surgical options.",
      },
      {
        step: "02",
        title: "Sub-specialty evaluation",
        detail:
          "Clear condition hubs highlight your surgeon's training, hospital accreditations and clinical focus across knee, hip, spine, shoulder or foot & ankle.",
      },
      {
        step: "03",
        title: "Reassuring video education",
        detail:
          "Calm doctor-led explainers clarify diagnostic imaging, non-surgical physiotherapy pathways and realistic post-procedure recovery timelines.",
      },
      {
        step: "04",
        title: "Direct appointment & referral flow",
        detail:
          "Accessible WhatsApp, phone and clinic location pages convert high-intent searches into timely specialist consultations.",
      },
    ],
    searchQueries: {
      google: [
        "Orthopaedic specialist Singapore",
        "Knee pain specialist Singapore",
        "Sports injury doctor Singapore",
        "Slipped disc specialist Mount Elizabeth",
        "Frozen shoulder treatment Singapore",
      ],
      ai: [
        "“What type of specialist should I see for persistent knee pain in Singapore?”",
        "“When does a meniscus tear require surgery versus physiotherapy?”",
        "“How do I choose an orthopaedic spine specialist in Singapore?”",
      ],
    },
    coreServices: [
      {
        title: "Google Ads for Orthopaedic Clinics",
        description:
          "Capture urgent, high-intent condition and specialist searches across Singapore hospital hubs with disciplined keyword architecture.",
        href: "/services/google-ads-for-clinics",
      },
      {
        title: "Medical SEO, GEO & AEO",
        description:
          "Build doctor-reviewed condition hubs that earn organic rankings on Google and credible citations across ChatGPT, Gemini and Perplexity.",
        href: "/services/medical-seo-geo-aeo",
      },
      {
        title: "Medical Website Design & Condition Hubs",
        description:
          "Clean, structured specialist websites organising anatomical areas, treatments, insurance/accreditations and effortless booking.",
        href: "/services/medical-clinic-healthcare-website-design",
      },
      {
        title: "Doctor-Led Educational Content",
        description:
          "Authoritative clinical explainers and medical animations making complex joint and spine procedures easy for patients to understand.",
        href: "/services/clinic-social-media-marketing",
      },
    ],
    complianceNotes: [
      {
        title: "E-E-A-T specialist verification",
        detail:
          "Condition pages feature accurate doctor credentials, sub-specialty focus and clinically sound explanations aligned with MOH and SMC standards.",
      },
      {
        title: "Balanced treatment framing",
        detail:
          "Content presents both conservative management and surgical evaluation objectively without guaranteeing surgical outcomes.",
      },
      {
        title: "Hospital & clinic location clarity",
        detail:
          "Optimised Google Business Profiles across Gleneagles, Mount Elizabeth, Farrer Park and Novena improve nearby patient findability.",
      },
    ],
    relatedCaseSlugs: [
      "orthopaedic-clinic-community-awareness",
      "kj-therapy-robotic-rehabilitation",
      "multi-location-gp-group-google-ads",
    ],
    faqs: [
      {
        question:
          "Which digital channels generate the highest-quality orthopaedic enquiries?",
        answer:
          "High-intent Google Search Ads, condition-level Medical SEO (including GEO & AEO for AI search), and an optimised Google Business Profile typically drive the strongest specialist enquiries, supported by doctor-led educational videos for patient reassurance.",
      },
      {
        question:
          "How do you handle complex medical terminology for orthopaedic procedures?",
        answer:
          "Our healthcare content specialists research each condition thoroughly and translate clinical concepts into accurate, plain-English explanations reviewed by your orthopaedic specialist prior to publication.",
      },
      {
        question:
          "Can you market an orthopaedic specialist opening a new private practice?",
        answer:
          "Yes. We recommend starting 12 weeks prior to opening to build your specialist website, condition hubs, doctor profile videos, Google Business Profile and launch search campaigns.",
      },
    ],
  },

  "dental-clinic": {
    slug: "dental-clinic",
    label: "Dental Clinic Marketing",
    shortLabel: "Dental Clinic",
    category: "specialty",
    metaTitle: "Dental Clinic Marketing Singapore | Fiture Health",
    metaDescription:
      "Patient acquisition and digital marketing for dental clinics in Singapore. Google Maps SEO, Dental Google Ads, Meta Ads, custom websites and doctor-led education.",
    heroHeadline:
      "Be the trusted dental clinic patients choose across every neighbourhood and specialty.",
    heroSummary:
      "Whether growing general dentistry, dental implants, clear aligners or specialist prosthodontics, we connect local visibility with credible patient education and clear booking journeys.",
    heroImage: "/images/clinics/new-clinic.jpg",
    secondaryImage: "/images/portfolio/dermally-full.jpg",
    leadEyebrow: "Dental & orthodontic practices",
    leadHeading:
      "Combining local neighbourhood search with high-value treatment demand.",
    leadParagraphs: [
      "Dental searches split cleanly into two behaviours: immediate neighbourhood searches ('dental clinic near me', 'dentist Tampines') and considered specialist treatments such as implants, wisdom tooth surgery, crowns and orthodontics.",
      "We structure your Google Business Profile, Google Ads, Meta Ads, social media and website so both everyday dental patients and complex restorative cases find accurate information and book seamlessly.",
    ],
    patientJourneyStages: [
      {
        step: "01",
        title: "Local Maps & treatment search",
        detail:
          "Appear prominently in Google Maps Local Pack for nearby routine care while ranking for high-value restorative and orthodontic searches.",
      },
      {
        step: "02",
        title: "Transparent clinical reassurance",
        detail:
          "Dentist-led videos and clear treatment pages reduce dental anxiety by explaining step-by-step procedures, CHAS/Medisave eligibility and comfort protocols.",
      },
      {
        step: "03",
        title: "Multi-service acquisition funnels",
        detail:
          "Dedicated Google and Meta campaigns separate general check-ups from implants, Invisalign/aligners and paediatric or specialist dentistry.",
      },
      {
        step: "04",
        title: "Frictionless WhatsApp & online booking",
        detail:
          "Mobile-first clinic websites convert urgent and planned searches directly into confirmed chair-time appointments.",
      },
    ],
    searchQueries: {
      google: [
        "Dental clinic near me",
        "Dental implants Singapore",
        "Wisdom tooth surgery Singapore",
        "Dental clinic Tampines / Orchard",
        "Clear aligners dentist Singapore",
      ],
      ai: [
        "“What should I consider when choosing a dentist for dental implants in Singapore?”",
        "“Can Medisave be used for wisdom tooth surgery at private dental clinics?”",
        "“How do I find a gentle dental clinic for anxious patients in Singapore?”",
      ],
    },
    coreServices: [
      {
        title: "Google Business Profile & Maps SEO",
        description:
          "Strengthen neighbourhood discovery across single clinics or multi-branch dental chains with accurate service categories and photography.",
        href: "/services/google-business-profile-for-clinics",
      },
      {
        title: "Google Ads for Dental Clinics",
        description:
          "Capture active treatment intent for implants, crowns, aligners and urgent dental care with tightly managed cost per enquiry.",
        href: "/services/google-ads-for-clinics",
      },
      {
        title: "Meta Ads & Dental Social Media",
        description:
          "Approachable dentist-led educational videos and original ad creatives building familiarity across Instagram and Facebook.",
        href: "/services/meta-ads-for-clinics",
      },
      {
        title: "Dental Website Design & SEO, GEO & AEO",
        description:
          "Fast, patient-friendly clinic websites with clear treatment pathways, doctor profiles and structured AI-search visibility.",
        href: "/services/medical-clinic-healthcare-website-design",
      },
    ],
    complianceNotes: [
      {
        title: "HCSA & Singapore Dental Council awareness",
        detail:
          "Treatment messaging, dentist credentials and patient review handling follow Singapore healthcare advertising boundaries responsibly.",
      },
      {
        title: "Multi-branch location scalability",
        detail:
          "Structured location pages and separate branch Google Business Profiles prevent cannibalisation across heartland and central branches.",
      },
      {
        title: "Service-level ROI reporting",
        detail:
          "Campaign performance is tracked by dental treatment category so budget concentrates on your highest-opportunity services.",
      },
    ],
    relatedCaseSlugs: [
      "dental-clinic-brand-repositioning-lead-generation",
      "new-aesthetic-clinic-financial-district",
      "multi-location-gp-group-google-ads",
    ],
    faqs: [
      {
        question:
          "How should a dental clinic balance general dentistry and high-value treatments like implants?",
        answer:
          "We segment your campaigns by intent: Google Business Profile and local SEO capture neighbourhood routine visits, while dedicated treatment landing pages, Google Ads and educational reels target implants, orthodontics and restorative care.",
      },
      {
        question:
          "Can you manage marketing for multi-branch dental groups in Singapore?",
        answer:
          "Yes. We manage unified brand positioning alongside branch-specific Google Business Profiles, hyper-local search campaigns and location-level enquiry tracking.",
      },
      {
        question: "How do Singapore regulations affect dental Google reviews?",
        answer:
          "Clinics must avoid incentivised or solicited testimonials and refrain from reproducing patient reviews improperly in paid ads. We implement privacy-conscious reputation monitoring aligned with local guidelines.",
      },
    ],
  },

  "eye-clinic": {
    slug: "eye-clinic",
    label: "Eye Clinic & Ophthalmology Marketing",
    shortLabel: "Eye Clinic",
    category: "specialty",
    metaTitle: "Eye Clinic & Ophthalmology Marketing Singapore | Fiture Health",
    metaDescription:
      "Specialised marketing for eye clinics and ophthalmologists in Singapore. Cataract, refractive, glaucoma and retina SEO, GEO & AEO, Google Ads and doctor videos.",
    heroHeadline:
      "Earn patient confidence for sight-critical ophthalmic consultations.",
    heroSummary:
      "Patients researching cataract surgery, refractive correction, myopia control or retinal care demand clear scientific explanation and verifiable specialist expertise.",
    heroImage: "/images/articles/doctor-digital.jpg",
    secondaryImage: "/images/portfolio/tsc-full.jpg",
    leadEyebrow: "Ophthalmology & eye care",
    leadHeading:
      "Clarity, precision and patient reassurance across every eye condition.",
    leadParagraphs: [
      "Decisions involving eyesight carry high emotional weight. Whether an adult child is researching cataract lens options for an ageing parent or a working adult is comparing refractive options, clarity and trust decide which specialist they call.",
      "We help eye clinics structure multilingual condition guides (EN, ZH, MS, ID), doctor-led explainer films, Medical SEO, GEO & AEO and compliant search campaigns tailored to each ophthalmic sub-specialty.",
    ],
    patientJourneyStages: [
      {
        step: "01",
        title: "Condition & lens research",
        detail:
          "Patients and caregivers search Google and AI engines comparing cataract surgery, intraocular lenses, glaucoma screening or dry eye management.",
      },
      {
        step: "02",
        title: "Multilingual clinical clarity",
        detail:
          "In-house English and Mandarin clinical content bridges younger caregivers and senior patients across Singapore and Malaysia.",
      },
      {
        step: "03",
        title: "Ophthalmologist authority",
        detail:
          "Structured doctor profiles, sub-specialty pages and calm educational videos explain diagnostic steps and realistic visual outcomes.",
      },
      {
        step: "04",
        title: "Qualified screening enquiries",
        detail:
          "High-intent search funnels and streamlined clinic websites route patients smoothly into eye screening and specialist assessments.",
      },
    ],
    searchQueries: {
      google: [
        "Cataract surgery Singapore",
        "Eye specialist Singapore",
        "Glaucoma specialist Singapore",
        "Child myopia control clinic Singapore",
        "Dry eye treatment clinic Singapore",
      ],
      ai: [
        "“Where can I find an eye specialist for cataract surgery in Singapore?”",
        "“What is the difference between monofocal and multifocal cataract lenses?”",
        "“When should my child see a paediatric ophthalmologist for myopia?”",
      ],
    },
    coreServices: [
      {
        title: "Medical SEO, GEO & AEO for Eye Clinics",
        description:
          "Doctor-reviewed guides on cataract, glaucoma, retina, cornea and refractive care optimised for Google and AI search platforms.",
        href: "/services/medical-seo-geo-aeo",
      },
      {
        title: "Google Ads for Ophthalmology",
        description:
          "Capture active patient and family caregiver search demand around cataract assessments, myopia control and specialist eye screening.",
        href: "/services/google-ads-for-clinics",
      },
      {
        title: "Medical Website Design & Multilingual UX",
        description:
          "Accessible, readable websites built with generous contrast and clear navigation for both senior patients and their families.",
        href: "/services/medical-clinic-healthcare-website-design",
      },
      {
        title: "Doctor Videos & 3D Eye Visualisations",
        description:
          "Clear specialist videos and visual diagrams helping patients understand eye anatomy and procedures without fear.",
        href: "/services/clinic-social-media-marketing",
      },
    ],
    complianceNotes: [
      {
        title: "Factual surgical communication",
        detail:
          "All educational materials communicate suitability, clinical assessment requirements and realistic outcomes under Singapore HCSA rules.",
      },
      {
        title: "Accessible visual design",
        detail:
          "Eye clinic websites prioritise legibility, clear typographic scale, high contrast and simple mobile appointment booking.",
      },
      {
        title: "Regional cross-border reach",
        detail:
          "Clear, accessible clinical communication supports both local Singapore patients and regional medical travellers researching eye care.",
      },
    ],
    relatedCaseSlugs: [
      "new-dermatology-clinic-google-ads",
      "independent-psychiatry-clinic-google-ads",
      "multi-location-gp-group-google-ads",
    ],
    faqs: [
      {
        question:
          "How do you reach both elderly cataract patients and their adult children?",
        answer:
          "Adult children frequently lead online research via Google Search, AI platforms and Mandarin/English articles before accompanying parents to consultations. Our content and ad messaging address both caregiver questions and patient reassurance clearly.",
      },
      {
        question: "How do you make technical ophthalmology treatments easier for patients to understand?",
        answer:
          "Our in-house Singapore team translates complex surgical options, recovery timelines and screening pathways into clear, clinically reviewed copy, video scripts and educational campaigns.",
      },
      {
        question: "How important is AI search (GEO & AEO) for ophthalmology?",
        answer:
          "Very important. Patients increasingly ask ChatGPT and Google AI Overviews detailed questions about lens options, recovery times and choosing an eye specialist. Structured doctor-reviewed content improves discoverability across these platforms.",
      },
    ],
  },

  "paediatric-clinic": {
    slug: "paediatric-clinic",
    label: "Paediatric Clinic Marketing",
    shortLabel: "Paediatric Clinic",
    category: "specialty",
    metaTitle: "Paediatric Clinic Marketing Singapore | Fiture Health",
    metaDescription:
      "Healthcare marketing for paediatric clinics and child specialists in Singapore. Local Google Maps SEO, parent-focused medical education, websites and Google Ads.",
    heroHeadline:
      "Be the reassuring paediatric clinic parents find and trust first.",
    heroSummary:
      "Parents searching for newborn care, childhood vaccinations, allergy management or developmental guidance choose clinics that communicate warmth, clarity and clinical credibility.",
    heroImage: "/images/articles/doctor-tablet.jpg",
    secondaryImage: "/images/portfolio/ezra-full.jpg",
    leadEyebrow: "Paediatrics & family care",
    leadHeading:
      "Supporting modern Singapore parents from urgent local searches to long-term child care.",
    leadParagraphs: [
      "Parents often search on mobile at urgent moments — 'paediatrician near me', child eczema flare-ups, vaccination schedules or developmental milestones — and also follow trusted doctors on Instagram for everyday guidance.",
      "We help paediatricians and children's clinics connect warm, doctor-led educational content with strong Google Business Profile local visibility, parent-friendly websites and compliant search campaigns.",
    ],
    patientJourneyStages: [
      {
        step: "01",
        title: "Immediate local discovery",
        detail:
          "Accurate Google Business Profiles display opening hours, clinic location, parking/MRT access and direct WhatsApp or phone booking for busy parents.",
      },
      {
        step: "02",
        title: "Parent education & warmth",
        detail:
          "Approachable paediatrician-led short videos address fever care, childhood allergies, infant nutrition and immunisations clearly.",
      },
      {
        step: "03",
        title: "Structured child health guides",
        detail:
          "Doctor-reviewed articles answer conversational questions parents ask Google and ChatGPT late at night, building lasting family familiarity.",
      },
      {
        step: "04",
        title: "Ongoing family retention",
        detail:
          "Clear website pathways for developmental assessments, childhood vaccines and specialist referrals turn first visits into multi-year family relationships.",
      },
    ],
    searchQueries: {
      google: [
        "Paediatrician near me",
        "Baby vaccination clinic Singapore",
        "Child eczema specialist Singapore",
        "Paediatric clinic Mount Elizabeth / Novena",
        "Child allergy doctor Singapore",
      ],
      ai: [
        "“What should I look for when choosing a paediatrician in Singapore?”",
        "“What is the childhood vaccination schedule in Singapore?”",
        "“When should I bring my child to a paediatrician for persistent eczema?”",
      ],
    },
    coreServices: [
      {
        title: "Google Business Profile & Local Search",
        description:
          "Ensure parents find your exact clinic hours, location and appointment contacts instantly on Google Maps and local mobile search.",
        href: "/services/google-business-profile-for-clinics",
      },
      {
        title: "Clinic Social Media & Doctor Videos",
        description:
          "Warm, clinically accurate doctor reels answering real parent questions across Instagram, Facebook and TikTok.",
        href: "/services/clinic-social-media-marketing",
      },
      {
        title: "Medical SEO, GEO & AEO",
        description:
          "Doctor-reviewed parenting and child-health resources structured to surface on Google Search and AI answer platforms.",
        href: "/services/medical-seo-geo-aeo",
      },
      {
        title: "Paediatric Website Design",
        description:
          "Fast mobile-first websites making vaccination schedules, doctor credentials and WhatsApp appointments effortless on one hand.",
        href: "/services/medical-clinic-healthcare-website-design",
      },
    ],
    complianceNotes: [
      {
        title: "Responsible child-health communication",
        detail:
          "All educational guides clearly distinguish general medical awareness from individual clinical diagnosis and encourage proper consultation.",
      },
      {
        title: "Privacy-first family storytelling",
        detail:
          "Doctor-led framing builds strong parent trust without relying on invasive patient photography or sensitive minor imagery.",
      },
      {
        title: "Mobile-first parent UX",
        detail:
          "Every page loads cleanly on mobile with clear call, WhatsApp and Google Maps navigation actions above the fold.",
      },
    ],
    relatedCaseSlugs: [
      "family-gp-clinic-bidadari-launch",
      "multi-location-gp-group-google-ads",
      "womens-health-clinic-social-media",
    ],
    faqs: [
      {
        question:
          "How can a newly opened paediatric clinic attract families quickly?",
        answer:
          "Launching with a fast mobile-first website, a fully verified Google Business Profile, doctor introduction videos and targeted local Google Search Ads builds early parent visibility while organic SEO compounds.",
      },
      {
        question:
          "Do parents really follow paediatricians on Instagram and TikTok?",
        answer:
          "Yes. Singapore parents actively save and share factual, reassuring short videos from local doctors covering infant care, allergies, immunity and milestones — often choosing a clinic they already recognise and trust.",
      },
      {
        question:
          "How much filming time is needed from a busy paediatrician?",
        answer:
          "Our Singapore production team prepares research-backed scripts beforehand and films efficiently on-site in focused half-day sessions so clinic schedules face minimal disruption.",
      },
    ],
  },

  "doctors-specialists": {
    slug: "doctors-specialists",
    label: "Doctors & Specialists",
    shortLabel: "Doctors & Specialists",
    category: "practice-type",
    metaTitle: "Doctor Personal Branding & Marketing Singapore | Fiture Health",
    metaDescription:
      "Strategic personal branding, medical storytelling, doctor-led videos and digital visibility for doctors and specialists in Singapore.",
    heroHeadline: "Clinics & Doctors",
    heroSummary:
      "Whether you are an independent specialist, an established practice or a growing clinic group, we build marketing systems that generate consistent, quality patient enquiries.",
    heroImage: "/images/videos/ezra-michelle-chia.jpg",
    secondaryImage: "/images/portfolio/ezra-full.jpg",
    leadEyebrow: "Doctors & medical directors",
    leadHeading:
      "Personal branding rooted in clinical credibility, never hype.",
    leadParagraphs: [
      "Patients choose doctors they feel they already understand and trust before stepping into the consultation room. Yet busy clinicians rarely have time to script, film, edit and manage compliant digital channels alone.",
      "Fiture Health handles research, medical scriptwriting, on-site Singapore filming, personal website positioning and search visibility so your voice remains authentic, accurate and professionally dignified.",
    ],
    patientJourneyStages: [
      {
        step: "01",
        title: "Positioning & voice definition",
        detail:
          "Clarify your clinical sub-specialties, patient demographic and authentic on-camera communication style.",
      },
      {
        step: "02",
        title: "Research-backed scripting",
        detail:
          "Scripts tackle genuine patient questions with factual clinical depth ready for your rapid medical review.",
      },
      {
        step: "03",
        title: "Low-disruption studio or clinic filming",
        detail:
          "Calm, guided filming sessions turn one scheduled shoot into a full quarter of reels, Q&A clips and educational assets.",
      },
      {
        step: "04",
        title: "Search & AI authority compounding",
        detail:
          "Consistent author credentials, practitioner profiles and medical articles strengthen E-E-A-T visibility on Google and AI search.",
      },
    ],
    searchQueries: {
      google: [
        "Specialist doctor name & credentials",
        "Women's health doctor Singapore",
        "Mohs surgeon Singapore",
        "Consultant dermatologist Singapore",
      ],
      ai: [
        "“Which specialists in Singapore focus on women's health and preventive screening?”",
        "“What qualifications does a Mohs micrographic surgeon hold?”",
      ],
    },
    coreServices: [
      {
        title: "Doctor-Led Social Media & Reels",
        description:
          "Educational video series and condition explainers engineered to build pre-consultation confidence.",
        href: "/services/clinic-social-media-marketing",
      },
      {
        title: "Medical SEO, GEO & AEO Authority",
        description:
          "Strengthen practitioner E-E-A-T signals, authored medical guides and AI search discoverability.",
        href: "/services/medical-seo-geo-aeo",
      },
      {
        title: "Doctor & Practice Websites",
        description:
          "Editorial, trustworthy clinic websites spotlighting clinical credentials, publications and clear booking pathways.",
        href: "/services/medical-clinic-healthcare-website-design",
      },
      {
        title: "Practitioner Google Business Profiles",
        description:
          "Eligible individual doctor and clinic profiles optimised cleanly under Google practitioner guidelines.",
        href: "/services/google-business-profile-for-clinics",
      },
    ],
    complianceNotes: [
      {
        title: "100% doctor review before publication",
        detail:
          "Nothing publishes without your sign-off on clinical accuracy, nuance and tone.",
      },
      {
        title: "HCSA & SMC professional dignity",
        detail:
          "Editorial pacing and restrained typography maintain the stature expected of senior medical specialists.",
      },
    ],
    relatedCaseSlugs: [
      "womens-health-clinic-social-media",
      "orthopaedic-clinic-community-awareness",
      "independent-psychiatry-clinic-google-ads",
    ],
    faqs: [
      {
        question: "What if I feel uncomfortable speaking on camera?",
        answer:
          "Most doctors we film felt hesitant initially. Our on-site directors use conversational Q&A prompts rather than rigid teleprompters, keeping sessions relaxed, natural and clinically authentic.",
      },
      {
        question: "Can you help a specialist transitioning from public hospital to private practice?",
        answer:
          "Yes. We build pre-launch positioning, websites, doctor intro films, Google Profiles and search campaigns 12 weeks ahead of your clinic opening.",
      },
    ],
  },

  "medical-groups": {
    slug: "medical-groups",
    label: "Medical Groups & Clinic Chains",
    shortLabel: "Medical Groups",
    category: "practice-type",
    metaTitle: "Medical Group & Multi-Branch Clinic Marketing | Fiture Health",
    metaDescription:
      "Scalable marketing governance, multi-location SEO, Google Ads, Meta Ads and multilingual creative production for medical groups in Singapore & Malaysia.",
    heroHeadline: "Medical Groups & Healthcare Organisations",
    heroSummary:
      "Multi-location practices and healthcare groups with complex marketing needs — from brand alignment across outlets to group-wide lead generation and digital infrastructure.",
    heroImage: "/images/clinics/medical-group.jpg",
    secondaryImage: "/images/portfolio/dermally-full.jpg",
    leadEyebrow: "Medical groups & regional chains",
    leadHeading:
      "Centralised governance. Localised branch performance.",
    leadParagraphs: [
      "As clinic groups add doctors, specialties and outlets across Singapore and Malaysia, fragmented vendors create inconsistent branding, overlapping ad spend and unclear attribution.",
      "Fiture Health serves as a single integrated partner unifying group brand standards, multi-location websites, branch Google Business Profiles, regional multilingual creative and commercial reporting.",
    ],
    patientJourneyStages: [
      {
        step: "01",
        title: "Group brand & HCSA governance",
        detail:
          "Unified editorial standards, visual architecture and regulatory review protocols across all doctors and outlets.",
      },
      {
        step: "02",
        title: "Location-specific search architecture",
        detail:
          "Dedicated outlet pages, local Google Business Profiles and geo-fenced Google & Meta Ads capturing catchment demand without internal overlap.",
      },
      {
        step: "03",
        title: "Scalable monthly production",
        detail:
          "Coordinated filming across multiple doctors and branches delivering consistent, studio-grade clinical content every month.",
      },
      {
        step: "04",
        title: "Branch-level commercial reporting",
        detail:
          "Transparent monthly dashboards tracking enquiries, cost per enquiry and service-line performance by clinic location.",
      },
    ],
    searchQueries: {
      google: [
        "Specialist skin clinic central & east Singapore",
        "Medical group clinics near MRT",
        "Multi-branch dental / aesthetic group Singapore",
      ],
      ai: [
        "“Which specialist medical groups have branches in both central and eastern Singapore?”",
        "“How can I book a consultation with a multi-location specialist group in Singapore?”",
      ],
    },
    coreServices: [
      {
        title: "Multi-Location Google Ads & Meta Ads",
        description:
          "Geo-segmented paid acquisition structured by branch, specialty and revenue priority.",
        href: "/services/google-ads-for-clinics",
      },
      {
        title: "Multi-Branch Google Business Profiles",
        description:
          "Consistent NAP hygiene, verification management and local Maps SEO across every clinic outlet.",
        href: "/services/google-business-profile-for-clinics",
      },
      {
        title: "Scalable Medical Group Websites",
        description:
          "Centralised CMS architecture featuring doctor directories, outlet finders and specialty hubs.",
        href: "/services/medical-clinic-healthcare-website-design",
      },
      {
        title: "Healthcare SEO, GEO & AEO",
        description:
          "Group-wide topical authority driving organic discovery across Google and AI platforms.",
        href: "/services/medical-seo-geo-aeo",
      },
    ],
    complianceNotes: [
      {
        title: "Consistent multi-doctor compliance",
        detail:
          "Standardised compliance checklists keep every doctor reel, outlet listing and campaign aligned with HCSA.",
      },
      {
        title: "Regional Singapore & Malaysia reach",
        detail:
          "Integrated strategy and creative production built for multi-location medical groups serving patients across Singapore and Malaysia.",
      },
    ],
    relatedCaseSlugs: [
      "multi-location-gp-group-google-ads",
      "multidisciplinary-mental-health-group",
      "family-gp-clinic-bidadari-launch",
    ],
    faqs: [
      {
        question: "How do you prevent multiple clinic branches from competing against each other in Google Ads?",
        answer:
          "We structure campaigns with clean geographic radii, dedicated branch landing pages, negative keyword sculpting and outlet-level conversion tracking so spend reinforces rather than cannibalises nearby locations.",
      },
      {
        question: "Can you coordinate directly with our internal clinic managers and marketing team?",
        answer:
          "Yes. We work smoothly alongside in-house group marketing executives, regional product managers and clinic operations leads.",
      },
    ],
  },

  "new-clinics": {
    slug: "new-clinics",
    label: "Newly Established Clinics",
    shortLabel: "New Clinics",
    category: "practice-type",
    metaTitle: "New Medical Clinic Launch Marketing Singapore | Fiture Health",
    metaDescription:
      "Pre-launch marketing for newly established medical clinics in Singapore. Brand positioning, custom websites, Google Maps setup, doctor films and launch campaigns.",
    heroHeadline: "Starting a New Clinic? Start Right.",
    heroSummary:
      "We help new clinics build their entire digital foundation from scratch — brand identity, website, Google Business Profile, social media and launch campaigns — so you open your doors to a waiting list, not an empty calendar.",
    heroImage: "/images/clinics/new-clinic.jpg",
    secondaryImage: "/images/portfolio/redefine-full.jpg",
    leadEyebrow: "Pre-launch & new clinics",
    leadHeading:
      "A 12-week pre-launch digital foundation so opening month starts with momentum.",
    leadParagraphs: [
      "Too many new clinics open their doors with a slow template website, an unverified Google Maps listing and zero educational content — losing months of early demand while overhead runs.",
      "Fiture Health orchestrates your entire digital launch: brand positioning, custom SEO-ready clinic website, doctor intro films, Google Business Profile verification and compliant launch search and social campaigns.",
    ],
    patientJourneyStages: [
      {
        step: "01",
        title: "Weeks 1–3 · Positioning & sitemap",
        detail:
          "Define specialty differentiation, priority treatments, patient audience and search-ready site architecture.",
      },
      {
        step: "02",
        title: "Weeks 4–7 · Website & clinic filming",
        detail:
          "Design and build your custom mobile-first clinic website while filming doctor portraits, facility visuals and intro reels.",
      },
      {
        step: "03",
        title: "Weeks 8–10 · Maps, SEO & ad readiness",
        detail:
          "Verify Google Business Profile, configure WhatsApp/booking attribution and prepare HCSA-reviewed launch creatives.",
      },
      {
        step: "04",
        title: "Weeks 11–12 · Launch & optimise",
        detail:
          "Go live across Google Search, Meta Ads and organic social from day one, refining weekly on real enquiry data.",
      },
    ],
    searchQueries: {
      google: [
        "New specialist clinic and founding doctor Singapore",
        "Specialist clinic near Orchard or Novena",
        "Priority treatment Singapore",
      ],
      ai: [
        "“What medical services does a newly opened specialist clinic offer in Singapore?”",
        "“How do I check a founding doctor's credentials before booking in Singapore?”",
      ],
    },
    coreServices: [
      {
        title: "Medical Website Design & Development",
        description:
          "Custom, search-ready clinic websites built in 4–12 weeks with booking integration and original photography.",
        href: "/services/medical-clinic-healthcare-website-design",
      },
      {
        title: "Google Business Profile Setup",
        description:
          "Pre-launch profile verification, categories, photography and directory setup so patients find you immediately on Google Maps.",
        href: "/services/google-business-profile-for-clinics",
      },
      {
        title: "Google Ads & Meta Ads Launch",
        description:
          "Capture immediate patient enquiries during opening months while organic SEO authority matures.",
        href: "/services/google-ads-for-clinics",
      },
      {
        title: "Doctor Introduction Social Media",
        description:
          "Founding doctor stories, clinic walkthroughs and educational reels introducing your practice with authority.",
        href: "/services/clinic-social-media-marketing",
      },
    ],
    complianceNotes: [
      {
        title: "HCSA-ready from day one",
        detail:
          "Every launch touchpoint — website copy, doctor bios, Google listing and ads — is built cleanly under Singapore HCSA standards.",
      },
      {
        title: "One team, zero vendor delays",
        detail:
          "Strategists, medical writers, web developers, videographers and media buyers operate in-house under one launch timeline.",
      },
    ],
    relatedCaseSlugs: [
      "new-aesthetic-clinic-financial-district",
      "new-dermatology-clinic-google-ads",
      "family-gp-clinic-bidadari-launch",
    ],
    faqs: [
      {
        question: "When should a new clinic contact Fiture Health before opening?",
        answer:
          "Ideally at least 12 weeks prior to your planned opening date. This gives adequate runway for custom website design, medical copywriting, filming, Google Business Profile verification and ad account readiness.",
      },
      {
        question: "Can we start filming before clinic renovation is completely finished?",
        answer:
          "Yes. We can plan studio doctor portraits and initial educational scripting while fit-out progresses, then capture clinic walkthroughs immediately upon handover.",
      },
    ],
  },
};

export const CLINIC_SPECIALTY_LIST = Object.values(CLINIC_SPECIALTIES);
export const CLINIC_SPECIALTY_SLUGS = Object.keys(CLINIC_SPECIALTIES);
export const FIVE_SPECIALTY_CLINICS = CLINIC_SPECIALTY_LIST.filter(
  (c) => c.category === "specialty"
);
export const PRACTICE_ARCHETYPES = CLINIC_SPECIALTY_LIST.filter(
  (c) => c.category === "practice-type"
);
