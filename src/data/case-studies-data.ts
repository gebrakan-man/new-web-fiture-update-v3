// AUTO-GENERATED FROM docs/revamp-2027/copy/40-case-studies.md (16 verbatim case studies)
// Anonymity rule (03 §6.4): Cases 1-11 are anonymous (named=false) and MUST NEVER carry brand media, logos, or brand names.
// Disclaimer rule (03 §6.2 & Q18): Stat tiles (results) are ONLY populated when a verbatim disclaimer exists in the source.

export interface CaseStudyProfileItem {
  label: string;
  value: string;
}

export interface CaseStudyBullet {
  lead?: string;
  text: string;
}

export interface CaseStudySection {
  heading: string;
  paragraphs?: string[];
  bullets?: CaseStudyBullet[];
}

export interface CaseStudyResultTile {
  value: string;
  label: string;
  group?: string;
}

export interface CaseStudyFaq {
  question: string;
  answer: string;
}

export interface CaseStudyMedia {
  videos?: { src: string; poster: string }[];
  images?: string[];
  logo?: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  eyebrow?: string;
  named: boolean;
  brand?: string;
  industry: string;
  profile: CaseStudyProfileItem[];
  sections: CaseStudySection[];
  results?: CaseStudyResultTile[];
  disclaimer?: string;
  faqs?: CaseStudyFaq[];
  closing?: string[];
  ctaLine?: string;
  neutralImage?: string;
  neutralAlt?: string;
  media?: CaseStudyMedia;
}

export const CASE_STUDY_INDUSTRIES: string[] = [
  "All",
  "Aesthetic",
  "Orthopaedic",
  "Dental",
  "Specialist",
  "GP",
  "Paediatric / GP",
  "Dermatology",
  "Mental health",
  "Allied health",
  "Homecare / Website",
  "Healthcare brand",
  "Pharma / Med-aesthetics brand",
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    "slug": "new-aesthetic-clinic-financial-district",
    "title": "Building a distinctive aesthetic clinic brand to capture Singapore's financial district professionals and drive sustainable patient acquisition.",
    "named": false,
    "industry": "Aesthetic",
    "profile": [
      {
        "label": "Services",
        "value": "Brand Strategy, Doctor's Personal Branding, Social Media Marketing, Content Production, Meta Advertising, Creative Strategy & Performance Optimisation"
      }
    ],
    "sections": [
      {
        "heading": "The Challenge",
        "paragraphs": [
          "“Building a distinctive aesthetic clinic brand to capture Singapore's financial district professionals and drive sustainable patient acquisition.”",
          "With the vision of establishing a new aesthetic clinic in the heart of Singapore's financial district, the doctor sought to build a distinctive clinic brand that would appeal to working professionals, executives and a discerning clientele.",
          "Operating within a highly competitive aesthetic market, a prime location alone was not enough. The clinic needed a clear brand positioning, a strong professional identity and a strategic marketing direction that reflected its treatment offerings, pricing strategy and approach to patient care.",
          "The challenge was to identify the clinic's key treatment pillars, understand the needs of its target audience and develop a structured marketing strategy that supported both brand recognition and patient enquiry generation."
        ]
      },
      {
        "heading": "Our Strategy",
        "paragraphs": [
          "At Fiture Health, we developed a comprehensive marketing direction aligned with the doctor's vision, the clinic's geographical positioning and its business growth objectives.",
          "Through ongoing strategic discussions with the doctor, we ensure that branding, content production and paid advertising work together towards the clinic's long-term business objectives."
        ],
        "bullets": [
          {
            "lead": "Brand Strategy & Clinic Positioning",
            "text": "Develop a distinctive brand identity that resonates with working professionals in Singapore's financial district, while communicating the clinic's treatment philosophy, service offerings and approach to patient care."
          },
          {
            "lead": "Doctor's Personal Branding",
            "text": "Establish the doctor's professional presence through educational videos, treatment discussions, professional insights and personalised storytelling, allowing prospective patients to become more familiar with the doctor and the clinic's approach."
          },
          {
            "lead": "Strategic Treatment Planning",
            "text": "Work closely with the doctor to identify key treatments, understand patient demand and determine which services should form the clinic's core marketing pillars. Campaign priorities are planned in alignment with the clinic's business objectives and treatment capabilities."
          },
          {
            "text": "Audience-Relevant Content Strategy - Develop timely and relevant content that addresses the aesthetic concerns, lifestyle considerations and treatment interests of the clinic's target audience. Content direction evolves alongside changing consumer interests and industry developments."
          },
          {
            "lead": "Weekly Content Updates & Planning",
            "text": "Maintain regular communication and weekly content updates to ensure the clinic's digital presence remains consistent, relevant and aligned with ongoing marketing initiatives, treatment priorities and emerging opportunities."
          },
          {
            "lead": "Monthly Advertising Performance Evaluation",
            "text": "Conduct monthly evaluations of advertising performance, analysing patient enquiry volume, cost per enquiry, creative effectiveness and campaign efficiency. These insights guide subsequent campaign planning, creative development and advertising optimisation."
          }
        ]
      },
      {
        "heading": "The Outcome",
        "paragraphs": [
          "By combining strategic clinic positioning, doctor's personal branding, audience-focused content and data-driven performance marketing, Fiture Health helped the clinic establish a stronger digital presence and a measurable patient enquiry pipeline within Singapore's competitive aesthetic market.",
          "Our approach extends beyond managing social media and executing advertising campaigns. Through weekly content updates, monthly advertising evaluations and ongoing discussions with the doctor, we continuously refine the clinic's marketing direction to reflect evolving patient needs, treatment priorities and business growth opportunities.",
          "For a newly established aesthetic clinic, this integrated approach provides a marketing foundation that supports both immediate patient enquiry generation and long-term brand development.",
          "From establishing a new clinic brand to generating measurable patient enquiries, we build marketing strategies around the business of healthcare."
        ]
      }
    ],
    "results": [
      {
        "value": "2,600+",
        "label": "Patient Enquiries Generated"
      },
      {
        "value": "$13.34",
        "label": "Lowest Cost Per Enquiry Among Reviewed Campaigns"
      },
      {
        "value": "$4.35",
        "label": "Estimated Average Cost Per Click (CPC)"
      },
      {
        "value": "$20.29",
        "label": "Average Cost Per Enquiry*"
      },
      {
        "value": "57",
        "label": "Advertising Campaigns Managed"
      },
      {
        "value": "738",
        "label": "Enquiries Generated From a Single Campaign"
      }
    ],
    "disclaimer": "Results based on selected Meta Ads campaign performance data. Patient enquiries refer to messaging conversions, not confirmed patient bookings. Individual results may vary.",
    "closing": [
      "Your Medical Clinic Marketing Agency in Singapore",
      "Fiture Health is a specialised medical clinic and healthcare marketing agency in Singapore, working with doctors, aesthetic clinics, dental clinics, specialist practices and healthcare brands.",
      "From doctor branding and social media management to content production, digital advertising and patient lead generation, we develop integrated healthcare marketing strategies aligned with your clinic's business objectives.",
      "With 5 years of healthcare industry experience and having worked with over 100 healthcare brands, we understand the importance of building brand recognition while delivering measurable marketing outcomes.",
      "Looking for a medical clinic marketing agency to support your clinic's next stage of growth? Speak to Fiture Health."
    ],
    "ctaLine": "Looking for a medical clinic marketing agency to support your clinic's next stage of growth? Speak to Fiture Health.",
    "neutralImage": "/images/clinics/aesthetic-clinic.jpg",
    "neutralAlt": "Singapore aesthetic clinic consultation environment"
  },
  {
    "slug": "solo-doctor-aesthetic-clinic-brand-building",
    "title": "Aesthetic Clinic (Established for 1 Year)",
    "named": false,
    "industry": "Aesthetic",
    "profile": [
      {
        "label": "Clinic Profile",
        "value": "Aesthetic Clinic (Established for 1 Year)"
      },
      {
        "label": "Services",
        "value": "Brand Strategy, Social Media Marketing, Monthly Content Production, Meta Advertising, Creative Strategy & Performance Optimisation"
      }
    ],
    "sections": [
      {
        "heading": "The Challenge",
        "paragraphs": [
          "Operating within Singapore's highly competitive aesthetic industry, the clinic needed a distinct marketing direction to strengthen its brand positioning, differentiate its treatment offerings and establish a consistent pipeline of prospective patient enquiries.",
          "As a solo-doctor practice, competing against larger aesthetic groups with greater resources, newer technologies and extensive treatment portfolios presented a unique challenge. Rather than competing on the latest machines or treatment trends, the focus was to build a brand around the doctor's personal approach to care, highlighting her expertise, direct doctor-patient relationship and commitment to individualised treatment recommendations over high-volume, fast-paced treatments.",
          "The challenge was to turn this more personal model of practice into a distinctive brand identity, building the doctor's personal brand and establishing patient trust through consistent, educational content and brand messaging."
        ]
      },
      {
        "heading": "Our Strategy",
        "paragraphs": [
          "At Fiture Health, we developed an integrated marketing strategy that balances long-term brand building with performance-driven lead generation.",
          "Through ongoing discussions with the doctor, we ensure that the marketing direction remains aligned with the clinic's clinical approach, business priorities and growth objectives."
        ],
        "bullets": [
          {
            "lead": "Brand Positioning & Clinic Differentiation",
            "text": "Establish a distinctive brand identity by communicating the clinic's treatment approach, expertise and unique differentiating factors."
          },
          {
            "lead": "Doctor's Personal Branding",
            "text": "Strengthen the doctor's professional presence through educational content, treatment discussions and personality-driven storytelling."
          },
          {
            "lead": "Monthly Content Production",
            "text": "Conduct monthly filming sessions to maintain a consistent pipeline of fresh, relevant and professionally produced content across digital platforms."
          },
          {
            "lead": "Seasonal Campaign Planning",
            "text": "Adapt marketing campaigns and creative strategies to seasonal trends, patient interests and evolving market demands."
          },
          {
            "lead": "New Treatment & Product Launches",
            "text": "Work closely with the doctor to understand new treatment offerings, technologies and products before developing appropriate marketing communication and launch strategies."
          },
          {
            "lead": "Continuous Performance Optimisation",
            "text": "Regularly review campaign performance, refine advertising creatives and adapt targeting strategies to support cost-efficient patient enquiry generation."
          }
        ]
      },
      {
        "heading": "The Outcome",
        "paragraphs": [
          "By combining strategic brand development, consistent monthly content production and data-driven advertising, Fiture Health helped the clinic strengthen its digital presence while generating measurable patient enquiries.",
          "Rather than relying solely on promotional campaigns, our approach focuses on building a recognisable clinic brand, strengthening the doctor's professional presence and adapting marketing strategies to the clinic's evolving treatment portfolio and business objectives.",
          "Beyond advertising, we build a marketing direction that evolves with the clinic."
        ]
      }
    ],
    "results": [
      {
        "value": "1,400+",
        "label": "Patient Enquiries Generated"
      },
      {
        "value": "$13.12",
        "label": "Lowest Observed Cost Per Enquiry"
      },
      {
        "value": "$1.74",
        "label": "Estimated Average Cost Per Click"
      },
      {
        "value": "17,600+",
        "label": "Instagram Profile Visits Generated"
      },
      {
        "value": "$0.22",
        "label": "Lowest Observed Cost Per Profile Visit"
      },
      {
        "value": "45",
        "label": "Advertising Campaigns Managed"
      }
    ],
    "disclaimer": "Results based on available Meta Ads campaign data. Enquiries refer to messaging conversions, not confirmed patient bookings. Individual results may vary.",
    "closing": [
      "Your Medical Clinic Marketing Agency in Singapore",
      "Fiture Health is a specialised medical clinic and healthcare marketing agency in Singapore, working with doctors, aesthetic clinics, dental clinics, specialist practices and healthcare brands.",
      "From doctor branding and social media management to content production, digital advertising and patient lead generation, we develop integrated healthcare marketing strategies aligned with your clinic's business objectives.",
      "With 5 years of healthcare industry experience and having worked with over 100 healthcare brands, we understand the importance of building brand recognition while delivering measurable marketing outcomes.",
      "Looking for a medical clinic marketing agency to support your clinic's next stage of growth? Speak to Fiture Health."
    ],
    "ctaLine": "Looking for a medical clinic marketing agency to support your clinic's next stage of growth? Speak to Fiture Health.",
    "neutralImage": "/images/clinics/new-clinic.jpg",
    "neutralAlt": "Solo-doctor aesthetic practice interior in Singapore"
  },
  {
    "slug": "aesthetic-clinic-cost-efficient-meta-ads",
    "title": "Scaling Patient Enquiries Through Cost-Efficient Advertising.",
    "named": false,
    "industry": "Aesthetic",
    "profile": [
      {
        "label": "Clinic Profile",
        "value": "Aesthetic Clinic (Established for 1 Year)"
      },
      {
        "label": "Services",
        "value": "Meta Advertising, Creative Strategy & Performance Optimisation"
      }
    ],
    "sections": [
      {
        "heading": "Overview",
        "paragraphs": [
          "Through data-driven advertising strategies, treatment-focused creatives and continuous campaign optimisation, we helped an aesthetic clinic generate a consistent pipeline of prospective patients while maintaining cost-efficient enquiry generation across multiple treatment categories."
        ]
      },
      {
        "heading": "The Challenges:",
        "paragraphs": [
          "“Transitioning to a new marketing partner to strengthen brand positioning, improve local patient acquisition and drive sustainable long-term revenue growth.”",
          "Operating as a solo-doctor aesthetic practice, the clinic faced challenges in building a sustainable patient acquisition strategy. Despite having previously engaged another marketing agency, the campaigns struggled to generate quality leads, highlighting a gap in understanding the nuances of Singapore's aesthetic industry and patient behaviour.",
          "Further compounded by its location in an area with limited foot traffic and walk-in potential, the clinic needed a more targeted marketing approach to reach genuine local audiences, attract qualified patient enquiries and build trust beyond geographical visibility. The challenge was to establish a marketing strategy that could deliver meaningful patient interest rather than simply generating enquiry volume."
        ]
      }
    ],
    "results": [
      {
        "value": "2,800+",
        "label": "Patient Enquiries Generated"
      },
      {
        "value": "$8.31",
        "label": "Lowest Observed Cost Per Enquiry"
      },
      {
        "value": "$3.06",
        "label": "Estimated Average Cost Per Click (CPC)"
      },
      {
        "value": "$15.01",
        "label": "Average Cost Per Enquiry"
      },
      {
        "value": "115",
        "label": "Advertising Campaigns Managed"
      },
      {
        "value": "735",
        "label": "Enquiries Generated From a Single Campaign"
      }
    ],
    "disclaimer": "Results based on available Meta Ads campaign data. Enquiry totals and average cost per enquiry are based on the 15 visible campaigns. Enquiries refer to messaging conversions, not confirmed patient bookings. Individual results may vary.",
    "closing": [
      "Your Medical Clinic Marketing Agency in Singapore",
      "Fiture Health is a specialised medical clinic and healthcare marketing agency in Singapore, working with doctors, aesthetic clinics, dental clinics, specialist practices and healthcare brands.",
      "From doctor branding and social media management to content production, digital advertising and patient lead generation, we develop integrated healthcare marketing strategies aligned with your clinic's business objectives.",
      "With 5 years of healthcare industry experience and having worked with over 100 healthcare brands, we understand the importance of building brand recognition while delivering measurable marketing outcomes.",
      "Looking for a medical clinic marketing agency to support your clinic's next stage of growth? Speak to Fiture Health."
    ],
    "ctaLine": "Looking for a medical clinic marketing agency to support your clinic's next stage of growth? Speak to Fiture Health.",
    "neutralImage": "/images/clinics/aesthetic-clinic.jpg",
    "neutralAlt": "Aesthetic medical clinic reception and treatment suite"
  },
  {
    "slug": "orthopaedic-clinic-community-awareness",
    "title": "Building Awareness. Creating a Community for Orthopaedic Health in Singapore.",
    "named": false,
    "industry": "Orthopaedic",
    "profile": [
      {
        "label": "Clinic Profile",
        "value": "Orthopaedic Specialist Clinic"
      },
      {
        "label": "Services",
        "value": "Brand Strategy, Doctor's Personal Branding, Social Media Management, Content Strategy & Video Production"
      }
    ],
    "sections": [
      {
        "heading": "The Challenge",
        "paragraphs": [
          "The client approached Fiture Health with the objective of increasing awareness of its orthopaedic clinic in Singapore, establishing a stronger digital presence and building an online community around orthopaedic health.",
          "Prior to engaging Fiture Health, the clinic had not worked with a dedicated marketing agency. There was an opportunity to develop a more structured social media strategy, establish a consistent brand identity and communicate the doctor's clinical expertise to a wider audience.",
          "While orthopaedic conditions such as joint pain, sports injuries, arthritis and mobility concerns affect individuals across different age groups, patients may not always understand their symptoms, available treatment options or when to consult an orthopaedic specialist.",
          "Beyond increasing social media visibility, the objective was to establish an accessible educational platform where individuals could learn more about their musculoskeletal health, better understand common orthopaedic conditions and make more informed healthcare decisions."
        ]
      },
      {
        "heading": "Our Strategy",
        "paragraphs": [
          "At Fiture Health, we developed a comprehensive social media strategy centred on orthopaedic health education, doctor's personal branding, clinic awareness, community building and creative storytelling.",
          "Rather than focusing solely on promotional content, our approach prioritises medical education, professional branding, clinic awareness and building long-term relationships with the online community."
        ],
        "bullets": [
          {
            "lead": "Doctor's Personal Branding",
            "text": "Establish a distinctive professional identity for the orthopaedic specialist through doctor-led educational videos, professional insights and approachable medical communication."
          },
          {
            "lead": "Clinic Branding & Differentiation",
            "text": "Develop a consistent visual identity and communication strategy that reflects the clinic's orthopaedic expertise, services and approach to patient care."
          },
          {
            "lead": "Orthopaedic Health Awareness & Education",
            "text": "Develop informative content addressing common orthopaedic conditions, joint pain, sports injuries, arthritis, mobility concerns and musculoskeletal health."
          },
          {
            "lead": "Making Medical Information Accessible",
            "text": "Translate complex orthopaedic concepts, medical terminology and treatment information into relatable and visually engaging content that the general public can understand."
          },
          {
            "lead": "Community Building & Audience Engagement",
            "text": "Develop meaningful content that resonates with active individuals, working professionals, elderly patients and those experiencing mobility-related concerns, creating opportunities for greater engagement with orthopaedic health topics."
          },
          {
            "lead": "Creative Content & Video Production",
            "text": "Produce doctor-led educational Reels, medical illustrations, anatomical visualisations, informative social media creatives and storytelling content that balance professional credibility with an approachable brand personality."
          },
          {
            "lead": "Continuous Social Media Optimisation",
            "text": "Evaluate content performance, audience behaviour, engagement patterns and relevant healthcare topics to refine the clinic's ongoing social media strategy."
          }
        ]
      },
      {
        "heading": "The Outcome",
        "paragraphs": [
          "Through strategic content development, consistent social media management and doctor-led healthcare education, Fiture Health helped the orthopaedic clinic establish a stronger digital presence and reach a wider audience in Singapore.",
          "The clinic recorded over 128,000 content views, reaching approximately 48,800 accounts and generating significant growth in content interactions, profile visits and Instagram follows.",
          "Beyond brand awareness, the clinic generated approximately 3,200 Instagram link clicks, reflecting increased audience interest in exploring information beyond its social media content.",
          "By making orthopaedic health information more accessible and relatable, our strategy helped strengthen the doctor's professional presence and develop an increasingly engaged online community around joint health, mobility and musculoskeletal care.",
          "This case study demonstrates how a structured healthcare social media strategy can help a specialist clinic establish its digital presence, communicate medical expertise and create meaningful connections with its intended audience.",
          "Beyond Building Awareness. Building a Community for Better Mobility."
        ]
      }
    ],
    "results": [
      {
        "value": "128.3K",
        "label": "Content Views (↑ 2,300%)"
      },
      {
        "value": "48.8K",
        "label": "Audience Reach (↑ 1,300%)"
      },
      {
        "value": "820",
        "label": "Content Interactions (↑ 2,800%)"
      },
      {
        "value": "3.2K",
        "label": "Instagram Link Clicks (↑ 100%)"
      },
      {
        "value": "4.3K",
        "label": "Instagram Profile Visits (↑ 590.5%)"
      },
      {
        "value": "352",
        "label": "Instagram Follows (↑ 11,600%)"
      }
    ],
    "disclaimer": "Social media performance is based on the provided Meta Business Suite reporting data. Percentage increases reflect comparisons reported by the platform. Individual results may vary.",
    "closing": [
      "Your Medical Clinic Marketing Agency in Singapore",
      "Fiture Health is a specialised medical clinic and healthcare marketing agency in Singapore, working with doctors, aesthetic clinics, dental clinics, orthopaedic specialists, specialist practices and healthcare brands.",
      "From doctor's personal branding and social media management to medical content production, digital advertising, AI search optimisation and patient lead generation, we develop integrated healthcare marketing strategies aligned with your clinic's business objectives.",
      "With 5 years of healthcare industry experience and having worked with over 100 healthcare brands, we understand the importance of building brand recognition, communicating medical expertise and delivering measurable marketing outcomes.",
      "Looking for a medical clinic marketing agency to support your clinic's next stage of growth?",
      "Speak to Fiture Health."
    ],
    "ctaLine": "Speak to Fiture Health.",
    "neutralImage": "/images/clinics/specialist-clinic.jpg",
    "neutralAlt": "Singapore orthopaedic specialist clinic interior"
  },
  {
    "slug": "dental-clinic-brand-repositioning-lead-generation",
    "title": "From Brand Repositioning to Patient Acquisition: Supporting a Growing Dental Practice",
    "eyebrow": "Case Study: Dental Clinic Marketing & Lead Generation",
    "named": false,
    "industry": "Dental",
    "profile": [
      {
        "label": "Industry",
        "value": "Dental & Healthcare"
      },
      {
        "label": "Clinic Profile",
        "value": "Dental Clinic (Established 1 Year)"
      },
      {
        "label": "Market",
        "value": "Singapore"
      },
      {
        "label": "Services",
        "value": "Brand Strategy, Social Media Marketing, Creative Production, Meta Advertising, Lead Generation & Performance Optimisation"
      },
      {
        "label": "Treatment Focus",
        "value": "Dental Implants, Braces & Dentures"
      }
    ],
    "sections": [
      {
        "heading": "Background",
        "paragraphs": [
          "For a newly established dental clinic in Singapore, building a recognisable brand while generating a consistent stream of patient enquiries can be challenging, particularly in an increasingly competitive healthcare landscape.",
          "The clinic had previously engaged another marketing agency before transitioning to Fiture Health. As the clinic entered its next phase of growth, it was looking for a marketing partner that could take a more comprehensive approach to its digital presence, branding and patient acquisition strategy.",
          "The objective was not simply to increase social media activity or run more advertisements, but to develop a marketing strategy that aligned with the clinic's business objectives, core dental services and long-term growth ambitions."
        ]
      },
      {
        "heading": "The Challenge",
        "paragraphs": [
          "Transitioning to a New Marketing Partner",
          "Moving from an existing marketing agency to a new agency required a reassessment of the clinic's marketing direction, brand communication and advertising strategy.",
          "The clinic needed a marketing partner that understood the dental industry and could balance professional healthcare communication with measurable marketing performance.",
          "The key challenges included:",
          "Rather than treating branding, social media and lead generation as separate activities, the marketing strategy needed to bring these elements together."
        ],
        "bullets": [
          {
            "text": "Establishing a stronger and more consistent brand identity."
          },
          {
            "text": "Differentiating the clinic within Singapore's competitive dental landscape."
          },
          {
            "text": "Developing a structured patient lead generation strategy."
          },
          {
            "text": "Generating enquiries across multiple dental treatment categories."
          },
          {
            "text": "Maintaining cost efficiency across paid advertising campaigns."
          },
          {
            "text": "Building a digital presence that supports patient education and confidence."
          },
          {
            "text": "Establishing a marketing foundation that supports long-term clinic growth."
          }
        ]
      },
      {
        "heading": "Our Marketing Objectives",
        "paragraphs": [
          "Strengthen Brand Positioning",
          "Establish a consistent and recognisable brand identity that reflects the clinic's professionalism, values and dental expertise.",
          "Generate Patient Enquiries",
          "Develop targeted advertising strategies that encourage prospective patients to enquire about relevant dental treatments.",
          "Improve Marketing Efficiency",
          "Focus on measurable advertising performance, cost per enquiry and effective allocation of marketing resources.",
          "Build Patient Awareness & Confidence",
          "Develop educational content that helps prospective patients better understand dental conditions, treatment options and the importance of professional consultation.",
          "Support Sustainable Clinic Growth",
          "Establish a marketing framework that supports both immediate enquiry generation and long-term brand development."
        ]
      },
      {
        "heading": "Our Strategy",
        "paragraphs": [
          "Brand Strategy & Repositioning",
          "A dental clinic's brand extends beyond its logo, colours and visual identity. It encompasses how the clinic communicates, educates and presents itself to prospective patients.",
          "Our approach focused on developing a cohesive brand direction that reflected the clinic's professional identity while remaining approachable and relevant to its target audience.",
          "This included aligning visual communication, tone of voice, treatment messaging and digital content across marketing touchpoints to create a more consistent brand experience.",
          "Social Media Marketing & Content Strategy",
          "Social media plays an important role in how prospective patients discover, research and evaluate dental clinics before making an enquiry.",
          "The content strategy focused on balancing patient education, treatment awareness, clinic branding and professional credibility.",
          "Content direction included dental treatment explainers, frequently asked questions, common dental concerns, doctor-led educational content and clinic introduction content.",
          "The objective was to make dental information more accessible while positioning the clinic as a professional resource for individuals exploring their treatment options.",
          "Creative Production & Advertising Content",
          "Rather than relying on generic advertising visuals, our creative strategy centred on developing content relevant to each dental treatment category and its prospective patient audience.",
          "Different treatments require different communication approaches. A patient considering dental implants may have different concerns from someone exploring braces or dentures.",
          "By aligning creative messaging with these considerations, advertising content can better address patient needs and encourage meaningful enquiries.",
          "Treatment-Specific Meta Advertising",
          "Instead of promoting all dental services through a single general campaign, dedicated campaigns were developed around the clinic's three core treatment categories.",
          "Dental Implants",
          "Focused on individuals exploring tooth replacement options, with educational messaging surrounding missing teeth, dental implant procedures and treatment considerations.",
          "117 Enquiries",
          "$15.81 Cost Per Enquiry",
          "Braces & Orthodontics",
          "Focused on individuals considering orthodontic treatment, addressing common concerns surrounding teeth alignment, treatment options and the consultation process.",
          "362 Enquiries",
          "$28.48 Cost Per Enquiry",
          "Dentures",
          "Focused on individuals exploring removable tooth replacement options, with messaging surrounding missing teeth, everyday functionality and dental consultations.",
          "405 Enquiries",
          "$9.14 Cost Per Enquiry",
          "Data-Driven Performance Optimisation",
          "Our performance marketing approach focuses on understanding how audiences respond to different advertising messages, creative formats and treatment categories.",
          "Campaign performance is evaluated through measurable indicators such as messaging conversions, cost per enquiry and advertising efficiency.",
          "These insights help inform ongoing decisions surrounding creative direction, campaign targeting and advertising resource allocation.",
          "The objective is not simply to generate more clicks, but to encourage prospective patients to take the next step and initiate a conversation with the clinic."
        ]
      }
    ],
    "closing": [
      "Your Medical Clinic Marketing Agency in Singapore",
      "Fiture Health is a specialised medical clinic and healthcare marketing agency in Singapore, working with doctors, aesthetic clinics, dental clinics, specialist practices and healthcare brands.",
      "From doctor branding and social media management to content production, digital advertising and patient lead generation, we develop integrated healthcare marketing strategies aligned with your clinic's business objectives.",
      "With 5 years of healthcare industry experience and having worked with over 100 healthcare brands, we understand the importance of building brand recognition while delivering measurable marketing outcomes.",
      "Looking for a medical clinic marketing agency to support your clinic's next stage of growth? Speak to Fiture Health."
    ],
    "ctaLine": "Looking for a medical clinic marketing agency to support your clinic's next stage of growth? Speak to Fiture Health.",
    "neutralImage": "/images/clinics/new-clinic.jpg",
    "neutralAlt": "Modern dental practice in Singapore"
  },
  {
    "slug": "womens-health-clinic-social-media",
    "title": "Building a Voice for Women's Health in Singapore.",
    "named": false,
    "industry": "Specialist",
    "profile": [
      {
        "label": "Clinic Profile",
        "value": "Women's Health Clinic"
      },
      {
        "label": "Services",
        "value": "Brand Strategy, Doctor's Personal Branding, Social Media Management, Content Strategy & Video Production"
      }
    ],
    "sections": [
      {
        "heading": "The Challenge",
        "paragraphs": [
          "The client approached Fiture Health with the objective of elevating awareness of women's health in Singapore, strengthening the clinic's digital presence and establishing the doctor's professional brand within the women's health space.",
          "When the clinic began developing its social media presence, many women's health concerns were still considered sensitive subjects and were not openly discussed. This presented a unique challenge in creating educational content that was medically informative, approachable and relatable to women across different life stages.",
          "Beyond growing the clinic's social media following, the objective was to establish a meaningful digital platform where women could feel more comfortable learning about their health, exploring common concerns and engaging in conversations that are often overlooked."
        ]
      },
      {
        "heading": "Our Strategy",
        "paragraphs": [
          "At Fiture Health, we developed a comprehensive social media strategy centred on women's health education, doctor's personal branding, community building and relatable storytelling.",
          "Rather than focusing solely on promotional content, our approach prioritises education, awareness, professional branding and long-term audience relationships."
        ],
        "bullets": [
          {
            "lead": "Doctor's Personal Branding",
            "text": "Establish a distinctive professional identity for the doctor within the women's health space through educational videos, professional insights, personal storytelling and approachable communication."
          },
          {
            "lead": "Clinic Branding & Differentiation",
            "text": "Develop a consistent brand identity that reflects the clinic's approach to women's healthcare, while differentiating its digital presence from other healthcare providers."
          },
          {
            "lead": "Women's Health Awareness & Education",
            "text": "Develop informative and relevant content addressing women's health concerns, intimate health, hormonal changes, preventive healthcare and common misconceptions across different life stages."
          },
          {
            "lead": "Breaking the Stigma Through Content",
            "text": "Approach sensitive women's health topics through thoughtful, accessible and medically appropriate communication, encouraging more open conversations around subjects that may traditionally be considered uncomfortable."
          },
          {
            "lead": "Community Building & Audience Engagement",
            "text": "Create meaningful content that resonates with women in Singapore, encourages conversations and contributes to a more informed and engaged women's health community."
          },
          {
            "lead": "Creative Content & Video Production",
            "text": "Develop educational reels, doctor-led videos, storytelling content and informative social media creatives that balance professional credibility with an approachable brand personality."
          },
          {
            "lead": "Continuous Social Media Optimisation",
            "text": "Regularly evaluate audience engagement, content performance, emerging trends and relevant women's health topics to ensure the clinic's social media strategy remains current and meaningful."
          }
        ]
      },
      {
        "heading": "The Outcome",
        "paragraphs": [
          "Through consistent content production, strategic doctor's personal branding and audience-focused healthcare education, Fiture Health helped the clinic grow its Instagram community from fewer than 1,000 followers to 3,533 followers.",
          "Beyond follower growth, the clinic achieved significant increases in content interactions, profile visits and link clicks, demonstrating stronger audience engagement with its digital content.",
          "By making women's health conversations more accessible and relatable, our social media strategy helped strengthen the doctor's professional presence while contributing to greater awareness of women's health in Singapore.",
          "This case study demonstrates how a dedicated healthcare social media strategy can extend beyond brand visibility to educate audiences, encourage meaningful conversations and build an engaged community around a specialised area of healthcare.",
          "Beyond Growing a Brand. Building a Community for Women's Health."
        ]
      }
    ],
    "results": [
      {
        "value": "253%+",
        "label": "Overall Follower Growth (From fewer than 1,000 to 3,533 followers)"
      },
      {
        "value": "573.4K",
        "label": "Content Views (↑ 94.4%)"
      },
      {
        "value": "370.7%",
        "label": "Increase in Content Interactions (4,500 total interactions)"
      },
      {
        "value": "28.2K",
        "label": "Instagram Link Clicks (↑ 153.5%)"
      },
      {
        "value": "33.4K",
        "label": "Instagram Profile Visits (↑ 98.9%)"
      },
      {
        "value": "272.9K",
        "label": "Audience Reach (↑ 63.3%)"
      }
    ],
    "disclaimer": "Social media performance is based on one-year Meta Business Suite reporting data. Overall follower growth is measured from the commencement of Fiture Health's social media management. Individual results may vary.",
    "closing": [
      "Your Medical Clinic Marketing Agency in Singapore",
      "Fiture Health is a specialised medical clinic and healthcare marketing agency in Singapore, working with doctors, aesthetic clinics, dental clinics, specialist practices and healthcare brands.",
      "From doctor branding and social media management to content production, digital advertising and patient lead generation, we develop integrated healthcare marketing strategies aligned with your clinic's business objectives.",
      "With 5 years of healthcare industry experience and having worked with over 100 healthcare brands, we understand the importance of building brand recognition while delivering measurable marketing outcomes.",
      "Looking for a medical clinic marketing agency to support your clinic's next stage of growth? Speak to Fiture Health."
    ],
    "ctaLine": "Looking for a medical clinic marketing agency to support your clinic's next stage of growth? Speak to Fiture Health.",
    "neutralImage": "/images/clinics/specialist-clinic.jpg",
    "neutralAlt": "Women's health specialist clinic in Singapore"
  },
  {
    "slug": "multi-location-gp-group-google-ads",
    "title": "From Limited Digital Presence to Measurable Healthcare Marketing Growth.",
    "named": false,
    "industry": "GP",
    "profile": [
      {
        "label": "Clinic Profile",
        "value": "Multi-Location General Practitioner (GP) Clinic Group"
      },
      {
        "label": "Partnership",
        "value": "1 Year"
      },
      {
        "label": "Services",
        "value": "Brand Strategy, Social Media Management, Content Production, Google Ads, Search Engine Marketing & Performance Optimisation"
      }
    ],
    "sections": [
      {
        "heading": "The Challenge",
        "paragraphs": [
          "The client approached Fiture Health with the objective of establishing a stronger digital presence and developing a structured marketing strategy across its network of GP clinics in Singapore.",
          "Prior to working with Fiture Health, the clinic group had minimal social media presence and no prior experience with Google advertising.",
          "The challenge was to establish a digital marketing foundation, build a recognisable healthcare brand and develop a measurable patient acquisition strategy across multiple clinic locations and healthcare services.",
          "Beyond promoting general medical consultations, the marketing strategy also needed to address different patient needs, including preventive healthcare, health screenings, vaccinations and medical examinations."
        ]
      },
      {
        "heading": "Our Strategy",
        "paragraphs": [
          "At Fiture Health, we developed an integrated medical clinic marketing strategy combining social media marketing, healthcare education, brand development and performance-driven Google advertising.",
          "By integrating social media marketing with search engine advertising, we developed a strategy designed to support both long-term brand awareness and immediate healthcare service discovery."
        ],
        "bullets": [
          {
            "lead": "Healthcare Brand Positioning",
            "text": "Establish a consistent and recognisable brand identity across the clinic group's digital platforms, while communicating its range of primary healthcare services and community-focused approach."
          },
          {
            "lead": "Social Media Development & Management",
            "text": "Build the clinic group's social media presence through consistent content planning, professional creative production and strategic communication tailored to different patient demographics."
          },
          {
            "lead": "Healthcare Education & Awareness",
            "text": "Develop accessible educational content covering preventive healthcare, common medical concerns, vaccinations, health screenings and general wellness, helping patients better understand available healthcare services."
          },
          {
            "lead": "Doctor Branding & Content Production",
            "text": "Strengthen the professional presence of the clinic's doctors through educational content, doctor-led videos and healthcare discussions that make medical information more approachable."
          },
          {
            "text": "Service-Specific Search Marketing - Establish dedicated Google Ads campaigns for key healthcare services, including general medical consultations, vaccinations, health screenings and vocational medical examinations."
          },
          {
            "lead": "Seasonal & Relevant Healthcare Campaigns",
            "text": "Align content and advertising strategies with seasonal healthcare needs, public health awareness initiatives and the clinic group's evolving service priorities."
          },
          {
            "lead": "Continuous Performance Evaluation",
            "text": "Monitor social media engagement, search advertising conversions, cost per conversion and campaign efficiency to inform ongoing marketing decisions."
          }
        ]
      },
      {
        "heading": "The Outcome",
        "paragraphs": [
          "Within one year of working with Fiture Health, the clinic group progressed from having minimal digital marketing experience to establishing a structured social media presence and a measurable Google advertising strategy.",
          "Through consistent healthcare content production and educational communication, the clinic group achieved substantial improvements in audience engagement, content visibility and social media activity.",
          "At the same time, targeted Google advertising generated over 2,500 tracked conversions, with an average cost per conversion of $4.54 and an overall conversion rate of 21.11%.",
          "For a multi-location GP clinic group, our integrated marketing approach supports both the overarching healthcare brand and the individual marketing requirements of its respective clinic locations.",
          "Rather than treating social media and Google advertising as independent marketing activities, we developed a connected digital strategy that supports healthcare awareness, brand discovery, service consideration and patient enquiry opportunities.",
          "From Building a Digital Presence to Creating a Measurable Marketing Ecosystem."
        ]
      }
    ],
    "results": [
      {
        "value": "2,513",
        "label": "Google Ads Conversions Generated",
        "group": "Google Ads Performance"
      },
      {
        "value": "$4.54",
        "label": "Average Cost Per Conversion",
        "group": "Google Ads Performance"
      },
      {
        "value": "$1.96",
        "label": "Lowest Recorded Cost Per Conversion",
        "group": "Google Ads Performance"
      },
      {
        "value": "$0.96",
        "label": "Average Cost Per Click (CPC)",
        "group": "Google Ads Performance"
      },
      {
        "value": "21.11%",
        "label": "Overall Advertising Conversion Rate",
        "group": "Google Ads Performance"
      },
      {
        "value": "11,902",
        "label": "Google Ads Clicks Generated",
        "group": "Google Ads Performance"
      },
      {
        "value": "515.6%",
        "label": "Increase in Content Views",
        "group": "Social Media Performance - 1 Year"
      },
      {
        "value": "650.2%",
        "label": "Increase in Content Interactions",
        "group": "Social Media Performance - 1 Year"
      },
      {
        "value": "440%",
        "label": "Increase in Instagram Link Clicks",
        "group": "Social Media Performance - 1 Year"
      },
      {
        "value": "160.4%",
        "label": "Increase in Instagram Profile Visits",
        "group": "Social Media Performance - 1 Year"
      },
      {
        "value": "151.7%",
        "label": "Increase in Audience Reach",
        "group": "Social Media Performance - 1 Year"
      },
      {
        "value": "1,200",
        "label": "New Instagram Follows Recorded",
        "group": "Social Media Performance - 1 Year"
      }
    ],
    "disclaimer": "Results are based on available Google Ads and Meta Business Suite performance data. Google Ads conversions refer to tracked conversion actions and do not necessarily represent confirmed patient appointments. Individual results may vary.",
    "faqs": [
      {
        "question": "How can a medical clinic marketing agency help GP clinics in Singapore?",
        "answer": "A specialised medical clinic marketing agency can help GP clinics establish their brand identity, increase awareness of healthcare services and connect with prospective patients through social media marketing, Google Ads, healthcare education and location-based digital marketing."
      },
      {
        "question": "How can Google Ads support patient acquisition for GP clinics?",
        "answer": "Google Ads allows GP clinics to connect with individuals actively searching for medical consultations, health screenings, vaccinations and other healthcare services. Through strategic keyword targeting, geographical targeting and continuous campaign optimisation, clinics can develop a measurable patient acquisition strategy."
      },
      {
        "question": "How do you market a medical group with multiple clinic locations?",
        "answer": "Marketing a multi-location medical group requires a consistent overarching brand strategy combined with location-specific advertising campaigns. At Fiture Health, we align healthcare content, search advertising and marketing strategies with the individual needs of each clinic location."
      },
      {
        "question": "Can Fiture Health help clinics with no previous digital marketing experience?",
        "answer": "Yes. Fiture Health works with newly established clinics, existing medical practices and healthcare groups looking to establish or strengthen their digital presence. Our services range from brand development and social media setup to content production, Google Ads and ongoing performance optimisation."
      },
      {
        "question": "Why choose Fiture Health as your medical clinic marketing agency in Singapore?",
        "answer": "With 10 years of healthcare industry experience and having worked with over 100 healthcare brands, Fiture Health combines healthcare industry knowledge, creative production and data-driven digital marketing to develop strategies aligned with each clinic's business and growth objectives."
      }
    ],
    "closing": [
      "Your Medical Clinic Marketing Agency in Singapore",
      "As a specialised medical clinic marketing agency in Singapore, Fiture Health helps GP clinics, medical groups, specialist clinics and healthcare practices establish their brands, strengthen their digital presence and develop measurable patient acquisition strategies.",
      "From social media management and doctor branding to Google Ads, healthcare content production and search engine marketing, we develop integrated marketing solutions aligned with the business objectives of your medical practice.",
      "Whether you are launching your first GP clinic or expanding an existing network of medical clinics, our healthcare marketing strategies are designed to support your next stage of growth.",
      "Speak to Fiture Health About Your Clinic's Growth."
    ],
    "ctaLine": "Speak to Fiture Health About Your Clinic's Growth.",
    "neutralImage": "/images/clinics/medical-group.jpg",
    "neutralAlt": "Multi-location GP medical clinic group in Singapore"
  },
  {
    "slug": "family-gp-clinic-bidadari-launch",
    "title": "Building a Community Around a Family-Focused GP Clinic.",
    "named": false,
    "industry": "Paediatric / GP",
    "profile": [
      {
        "label": "Clinic Profile",
        "value": "Newly Established General Practitioner (GP) Clinic with a Focus on Children's Health"
      },
      {
        "label": "Location Focus",
        "value": "Bidadari & Woodleigh, Singapore"
      },
      {
        "label": "Target Audience",
        "value": "Young Parents, Growing Families & Local Residents"
      },
      {
        "label": "Services",
        "value": "Brand Strategy, Clinic Branding, Doctor's Personal Branding, Social Media Management, Content Production, Meta Advertising & Google Ads"
      }
    ],
    "sections": [
      {
        "heading": "The Challenge",
        "paragraphs": [
          "The client approached Fiture Health with the vision of establishing a family-focused GP clinic in the Bidadari and Woodleigh neighbourhoods, with a particular emphasis on children's health and paediatric care services.",
          "As a newly established clinic within a growing residential community, the challenge was to build brand awareness among young parents and families while differentiating the clinic from conventional GP practices.",
          "Beyond introducing the clinic's medical services, the marketing strategy needed to communicate its child-friendly environment, the doctor's approach to caring for children and its understanding of the everyday healthcare concerns faced by parents.",
          "The objective was not simply to market a new GP clinic, but to establish a recognisable healthcare brand that resonates with young families and becomes part of the local community."
        ]
      },
      {
        "heading": "Our Strategy",
        "paragraphs": [
          "At Fiture Health, we developed a community-focused medical clinic marketing strategy that combines distinctive branding, parent-focused healthcare education, relatable content and geographically targeted digital advertising.",
          "By combining community-focused content with targeted digital advertising, we developed a marketing strategy that connects the clinic's healthcare services with the needs of the neighbourhood it serves."
        ],
        "bullets": [
          {
            "text": "Location-Based Marketing Strategy - Develop a marketing direction around the demographics, lifestyles and healthcare needs of families residing in Bidadari, Woodleigh and surrounding neighbourhoods."
          },
          {
            "lead": "Clinic Branding & Differentiation",
            "text": "Establish a warm, approachable and child-friendly brand identity that communicates the clinic's focus on children's health while maintaining its positioning as a comprehensive primary healthcare provider."
          },
          {
            "lead": "Doctor's Personal Branding",
            "text": "Build familiarity with the doctor through educational videos, approachable storytelling and relatable discussions addressing common healthcare concerns among parents."
          },
          {
            "text": "Parent-Focused Healthcare Education - Develop informative content surrounding childhood illnesses, fever management, vaccinations, nutrition, preventive healthcare and common misconceptions that parents may encounter when caring for their children."
          },
          {
            "lead": "Community Building Through Social Media",
            "text": "Establish a digital platform where young parents can access relevant healthcare information, engage with educational content and become more familiar with the clinic and its doctor."
          },
          {
            "lead": "Branded Content & Video Production",
            "text": "Develop a cohesive visual identity through professionally produced videos, educational carousels, lifestyle content and family-focused storytelling that reflects the clinic's brand personality."
          },
          {
            "lead": "Seasonal & Relevant Healthcare Content",
            "text": "Adapt content strategies to seasonal illnesses, school holidays, vaccination awareness and emerging healthcare concerns relevant to young families in Singapore."
          },
          {
            "text": "Location-Based Meta Advertising - Increase awareness of the clinic and its family-focused healthcare services among residents within the surrounding neighbourhoods through geographically targeted advertising."
          },
          {
            "lead": "Google Ads & Local Search Marketing",
            "text": "Support clinic discoverability among parents and residents actively searching for nearby GP clinics, children's healthcare services, vaccinations and family medical consultations."
          }
        ]
      },
      {
        "heading": "Beyond Advertising - Building a Healthcare Community",
        "paragraphs": [
          "For a neighbourhood GP clinic, marketing extends beyond generating immediate patient enquiries. It involves building familiarity, establishing a recognisable presence and maintaining meaningful communication with the local community.",
          "Our approach focuses on creating content that becomes relevant to parents throughout different stages of their children's development, from early childhood health concerns to vaccinations, school-going years and everyday family wellness.",
          "Through consistent educational content and approachable doctor-led communication, we aim to position the clinic's social media platforms as a useful healthcare resource for young families, rather than simply another channel for promoting medical services."
        ]
      },
      {
        "heading": "The Outcome",
        "paragraphs": [
          "Through strategic clinic branding, doctor's personal branding, healthcare education and location-based digital advertising, Fiture Health helped the clinic establish a distinctive digital presence centred on children's health and family healthcare.",
          "Rather than adopting a generic GP clinic marketing strategy, we developed a marketing direction that reflects the characteristics of its surrounding residential community and the healthcare needs of young parents.",
          "By integrating social media marketing, Meta Advertising and Google Ads, our approach supports different stages of the patient journey, from discovering the clinic and becoming familiar with the doctor to searching for relevant healthcare services when the need arises.",
          "The long-term objective is to build a recognisable, approachable and community-focused GP clinic brand that grows alongside the families it serves.",
          "Beyond Building Awareness. Building a Healthcare Brand That Grows With Its Community."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How can a medical clinic marketing agency help launch a new GP clinic in Singapore?",
        "answer": "A specialised medical clinic marketing agency can develop a marketing strategy based on the clinic's location, surrounding demographics, healthcare services and target audience. This includes brand positioning, social media management, healthcare content production and location-based digital advertising."
      },
      {
        "question": "How can a GP clinic build awareness among young parents?",
        "answer": "GP clinics can connect with young parents through relevant children's health education, approachable doctor-led videos, family-focused branding and localised digital advertising. Consistent communication helps families become more familiar with the clinic and its available services."
      },
      {
        "question": "How do you market a GP clinic with a focus on paediatric care?",
        "answer": "Marketing a GP clinic with a focus on children's health requires an understanding of parents' healthcare concerns, information needs and decision-making processes. The strategy should combine medically appropriate educational content, approachable branding and targeted advertising."
      },
      {
        "question": "Why is community building important for neighbourhood GP clinics?",
        "answer": "Community building helps clinics establish familiarity and maintain meaningful communication with local residents. Rather than relying solely on advertising, clinics can develop a recognisable presence through consistent healthcare education and relevant community-focused content."
      },
      {
        "question": "How do social media and Google Ads work together for GP clinic marketing?",
        "answer": "Social media supports healthcare awareness, doctor branding and community engagement, while Google Ads helps prospective patients discover nearby medical services when actively searching for them. Together, these channels support different stages of the patient journey."
      }
    ],
    "closing": [
      "Your Medical Clinic Marketing Agency in Singapore",
      "As a specialised medical clinic marketing agency in Singapore, Fiture Health helps GP clinics, family medicine practices, specialist clinics and healthcare groups develop marketing strategies tailored to their location, patient demographics and clinical focus.",
      "From clinic launch strategies and doctor branding to community-focused social media management, Meta Advertising and Google Ads, we develop integrated healthcare marketing solutions aligned with each clinic's business objectives.",
      "Whether you are planning to establish a new GP clinic in a residential neighbourhood or looking to differentiate your existing medical practice, we help develop a marketing direction that connects your clinic with the community it serves.",
      "Planning to Launch Your Own Medical Clinic? Speak to Fiture Health."
    ],
    "ctaLine": "Planning to Launch Your Own Medical Clinic? Speak to Fiture Health.",
    "neutralImage": "/images/clinics/new-clinic.jpg",
    "neutralAlt": "Family-focused neighbourhood GP clinic in Singapore"
  },
  {
    "slug": "new-dermatology-clinic-google-ads",
    "title": "Establishing Digital Visibility for a Newly Launched Dermatology Clinic.",
    "named": false,
    "industry": "Dermatology",
    "profile": [
      {
        "label": "Clinic Profile",
        "value": "Newly Established Specialist Dermatology Clinic"
      },
      {
        "label": "Services",
        "value": "Google Ads, Search Engine Marketing, Campaign Strategy, Keyword Research & Performance Optimisation"
      },
      {
        "label": "Clinical Focus",
        "value": "Mole Assessment, Psoriasis, Eczema, Acne & General Dermatology"
      }
    ],
    "sections": [
      {
        "heading": "The Challenge",
        "paragraphs": [
          "As a newly established dermatology clinic in Singapore, the client approached Fiture Health to establish its digital presence, increase awareness of its specialised dermatology services and connect with individuals actively searching for professional skin health consultations.",
          "Launching a new specialist clinic within an established and competitive healthcare market presented several challenges. The clinic needed to build brand recognition, communicate its clinical focus and establish visibility alongside existing dermatology practices.",
          "Beyond general dermatology awareness, the marketing strategy needed to address specific skin conditions, including eczema, psoriasis, acne and mole-related concerns, each with different patient needs and search behaviours.",
          "The objective was to develop a targeted search marketing strategy that supported the clinic's launch, increased the discoverability of its services and generated relevant digital traffic while maintaining advertising cost efficiency."
        ]
      },
      {
        "heading": "Our Strategy",
        "paragraphs": [
          "At Fiture Health, we developed a condition-specific Google Ads strategy aligned with the dermatologist's clinical focus, patient search behaviour and the clinic's business objectives.",
          "Rather than relying on a single general dermatology campaign, our approach focused on understanding the distinct needs of prospective patients and developing dedicated advertising strategies around the clinic's key clinical services."
        ],
        "bullets": [
          {
            "lead": "New Clinic Launch Strategy",
            "text": "Establish a digital advertising foundation for the newly launched dermatology clinic, focusing on increasing brand visibility and awareness of its specialised medical services."
          },
          {
            "text": "Condition-Specific Campaign Planning - Develop dedicated campaigns addressing eczema, psoriasis, acne and mole-related concerns, allowing the clinic to communicate its services according to different patient needs and search intentions."
          },
          {
            "lead": "Strategic Keyword Research",
            "text": "Identify relevant search terms associated with skin conditions, dermatology consultations, symptom-related concerns and individuals exploring professional medical assessment."
          },
          {
            "lead": "Healthcare Education & Awareness",
            "text": "Develop advertising communication that supports awareness of common dermatological conditions and encourages individuals to seek appropriate professional medical advice."
          },
          {
            "lead": "Google Search & Performance Max Advertising",
            "text": "Implement a combination of Google Search campaigns and Performance Max advertising to support both service discoverability and broader dermatology awareness."
          },
          {
            "lead": "Advertising Cost Optimisation",
            "text": "Evaluate campaign performance across different dermatological conditions to identify cost-efficient opportunities and guide future campaign planning."
          },
          {
            "lead": "Continuous Campaign Evaluation",
            "text": "Analyse advertising interactions, click-through rates, keyword performance and average interaction costs to refine the clinic's digital advertising strategy."
          }
        ]
      },
      {
        "heading": "The Outcome",
        "paragraphs": [
          "Through condition-specific advertising, strategic keyword planning and a combination of Google Search and Performance Max campaigns, Fiture Health helped the newly established dermatology clinic develop a measurable digital advertising presence.",
          "The campaigns generated over 89,200 advertising interactions, including more than 20,900 Google Search ad clicks, while maintaining an average cost of $0.18 per advertising interaction.",
          "By developing dedicated campaigns for different dermatological concerns, the clinic was able to increase the discoverability of its specialised services among individuals exploring skin health information and professional dermatology consultations.",
          "For a newly established specialist clinic, our approach provides a digital marketing foundation that supports brand awareness, healthcare service discovery and future growth opportunities.",
          "From Launching a Specialist Clinic to Establishing Its Digital Presence."
        ]
      }
    ],
    "results": [
      {
        "value": "89,200+",
        "label": "Google Ads Interactions Generated"
      },
      {
        "value": "$0.18",
        "label": "Average Cost Per Advertising Interaction"
      },
      {
        "value": "$0.07",
        "label": "Lowest Observed Cost Per Interaction"
      },
      {
        "value": "20,900+",
        "label": "Google Search Ad Clicks Generated"
      },
      {
        "value": "4.66%",
        "label": "Overall Advertising Interaction Rate"
      },
      {
        "value": "68,230",
        "label": "Interactions Generated Through a Single Eczema Campaign"
      }
    ],
    "disclaimer": "Results are based on available Google Ads campaign performance data. Advertising interactions include clicks and engagements and do not represent confirmed patient enquiries or appointments. Individual results may vary.",
    "faqs": [
      {
        "question": "How can a medical clinic marketing agency help launch a new dermatology clinic in Singapore?",
        "answer": "A specialised medical clinic marketing agency can help newly established dermatology clinics develop their brand positioning, establish digital visibility and increase awareness of their clinical services through Google Ads, search engine marketing, social media and healthcare education."
      },
      {
        "question": "How can Google Ads support dermatology clinic marketing?",
        "answer": "Google Ads can help dermatology clinics become more discoverable when individuals search for information about skin conditions such as eczema, psoriasis, acne and mole assessment, or when they are exploring professional dermatology consultations."
      },
      {
        "question": "Why is condition-specific advertising important for dermatologists?",
        "answer": "Different dermatological conditions involve different patient concerns and search behaviours. Developing dedicated campaigns allows advertising communication and keyword strategies to be more relevant to the specific healthcare services offered by the clinic."
      },
      {
        "question": "Can Fiture Health help doctors who are setting up a new medical clinic?",
        "answer": "Yes. Fiture Health works with doctors preparing to establish new medical practices in Singapore. Our services include clinic launch marketing, brand strategy, website development, social media management, Google Ads and ongoing digital marketing optimisation."
      },
      {
        "question": "Why choose a specialised healthcare marketing agency for dermatology marketing?",
        "answer": "A specialised healthcare marketing agency understands the importance of balancing medical communication, healthcare advertising considerations, patient education and measurable marketing performance. Fiture Health develops marketing strategies tailored to each clinic's clinical focus and business objectives."
      }
    ],
    "closing": [
      "Your Medical Clinic Marketing Agency in Singapore",
      "As a specialised medical clinic marketing agency in Singapore, Fiture Health works with dermatologists, specialist doctors, newly established medical clinics and healthcare groups to develop targeted marketing strategies aligned with their clinical services and business objectives.",
      "From new clinic launches and brand positioning to Google Ads, social media management, SEO and healthcare content production, we develop integrated medical marketing strategies that support both immediate visibility and long-term clinic growth.",
      "Planning to Establish a New Specialist Clinic? Speak to Fiture Health About Your Marketing Strategy."
    ],
    "ctaLine": "Planning to Establish a New Specialist Clinic? Speak to Fiture Health About Your Marketing Strategy.",
    "neutralImage": "/images/clinics/specialist-clinic.jpg",
    "neutralAlt": "Newly launched specialist dermatology clinic in Singapore"
  },
  {
    "slug": "multidisciplinary-mental-health-group",
    "title": "Beyond Psychiatry. A Multidisciplinary Approach to Mental Health.",
    "named": false,
    "industry": "Mental health",
    "profile": [
      {
        "label": "Clinic Profile",
        "value": "Multidisciplinary Mental Health Group"
      },
      {
        "label": "Services",
        "value": "Group Brand Strategy, Clinician Personal Branding, Social Media Management, Content Strategy & Video Production, Google Ads Management"
      }
    ],
    "sections": [
      {
        "heading": "The Challenge",
        "paragraphs": [
          "Already established within Singapore's mental health landscape, the group had built a strong reputation through its well-known psychiatrists and an established network of professional referrals. However, there was an opportunity to strengthen its identity beyond individual practitioners and position itself as a comprehensive multidisciplinary mental health group.",
          "With a team comprising psychiatrists, psychologists, family therapists, a senior dietitian and nutritionist, and counsellors, the group offered a breadth of expertise that extended beyond psychiatric care. One of the key objectives was to communicate this collective strength, highlighting how different clinicians could support individuals and families through various mental health concerns and stages of life.",
          "A particular focus was also placed on strengthening awareness of its specialised outpatient services, especially in eating disorder care, while building greater visibility for the clinicians and their respective areas of expertise.",
          "The challenge was to establish a cohesive group identity, elevate the professional presence of individual clinicians and communicate the group's multidisciplinary capabilities, ensuring that audiences recognised not only its established psychiatrists, but also the wider team of specialists available to support different mental health needs."
        ]
      },
      {
        "heading": "Our Strategy",
        "paragraphs": [
          "At Fiture Health, we developed an integrated marketing strategy centred on group branding, clinician personal branding, mental health education, specialised service awareness and targeted patient acquisition.",
          "Rather than positioning the group solely around its established psychiatrists, our approach focused on communicating the collective expertise of its multidisciplinary team — presenting a more complete picture of the mental health support available under one group."
        ],
        "bullets": [
          {
            "lead": "Group Branding & Positioning",
            "text": "Strengthen the group's identity as a multidisciplinary mental health provider, communicating the collective expertise of its clinicians and the breadth of care available across different mental health needs."
          },
          {
            "lead": "Clinician Personal Branding",
            "text": "Develop distinct professional identities for individual psychiatrists, psychologists, family therapists, dietitians and counsellors, highlighting their respective expertise, clinical interests and areas of specialisation."
          },
          {
            "lead": "Multidisciplinary Care & Service Awareness",
            "text": "Educate audiences on the different roles of each clinician and how various disciplines can work together to support individuals, couples and families across different stages of life."
          },
          {
            "lead": "Specialised Outpatient Services",
            "text": "Eating Disorder Care – Strengthen awareness and positioning of the group's specialised eating disorder services through educational content, clinician insights and relevant mental health topics, helping audiences better understand the availability of professional support."
          },
          {
            "lead": "Mental Health Education & Awareness",
            "text": "Develop accessible, evidence-informed content covering a broad range of mental health conditions, emotional wellbeing, family relationships, behavioural concerns and nutritional health."
          },
          {
            "lead": "Social Media Management & Content Strategy",
            "text": "Establish a consistent content direction across the group's social media presence, balancing clinician-led educational videos, service highlights, awareness campaigns and relatable mental health topics."
          },
          {
            "lead": "Google Ads & Patient Acquisition",
            "text": "Support the group's digital visibility through targeted Google advertising, reaching individuals actively searching for mental health support and relevant specialised outpatient services."
          },
          {
            "lead": "Continuous Marketing Optimisation",
            "text": "Monitor content performance, audience engagement and advertising outcomes to refine the group's marketing direction and maintain relevance across its different areas of care."
          }
        ]
      },
      {
        "heading": "The Results",
        "paragraphs": [
          "27,281",
          "Google Ads Clicks Generated",
          "$0.75",
          "Average Cost Per Click (CPC)",
          "$0.53",
          "Lowest Observed Cost Per Click",
          "3.09%",
          "Overall Click-Through Rate (CTR)",
          "4.81%",
          "Highest Campaign Click-Through Rate",
          "3",
          "Specialised Mental Health Campaigns"
        ]
      },
      {
        "heading": "The Outcome",
        "paragraphs": [
          "Through an integrated approach to group branding, clinician personal branding, social media management and digital advertising, Fiture Health worked towards strengthening the group's presence as a multidisciplinary mental health provider.",
          "The strategy placed greater emphasis on the individual expertise of its clinicians while reinforcing the group's collective capabilities across psychiatry, psychology, family therapy, counselling and nutritional support.",
          "By giving greater visibility to its wider clinical team and specialised outpatient services, particularly eating disorder care, the marketing direction helped communicate the breadth of expertise available within the group beyond its already established psychiatric practice.",
          "The case study demonstrates how healthcare marketing for an established specialist group can evolve beyond individual doctor recognition, building a cohesive group identity, strengthening awareness of specialised services and communicating the value of multidisciplinary care.",
          "Beyond Individual Expertise. Building a Multidisciplinary Mental Health Group."
        ]
      }
    ],
    "neutralImage": "/images/clinics/medical-group.jpg",
    "neutralAlt": "Multidisciplinary mental health clinic group in Singapore"
  },
  {
    "slug": "independent-psychiatry-clinic-google-ads",
    "title": "Connecting Mental Health Services with the People Searching for Them.",
    "named": false,
    "industry": "Mental health",
    "profile": [
      {
        "label": "Clinic Profile",
        "value": "Independent Specialist Psychiatry Clinic (Solo Practice)"
      },
      {
        "label": "Services",
        "value": "Google Ads, Search Engine Marketing, Keyword Strategy & Performance Optimisation"
      },
      {
        "label": "Clinical Focus",
        "value": "Perinatal Psychiatry, Women's Mental Health, Infertility & Pregnancy Loss, Depression & Anxiety, ADHD and Insomnia"
      }
    ],
    "sections": [
      {
        "heading": "The Challenge",
        "paragraphs": [
          "As an independent psychiatry practice in Singapore, the clinic required a targeted digital marketing strategy to increase awareness of its specialised mental health services and connect with individuals actively seeking professional support.",
          "Unlike general medical services, psychiatry involves highly personal and sensitive healthcare concerns. Individuals seeking mental health support may be hesitant to reach out, uncertain about available treatment options or unfamiliar with specialised psychiatric services.",
          "The challenge was to increase the clinic's visibility on Google Search while ensuring that its advertising communication remained professional, sensitive and relevant to the needs of prospective patients.",
          "As a solo specialist practice, maintaining advertising efficiency and attracting relevant search traffic were also important considerations."
        ]
      },
      {
        "heading": "Our Strategy",
        "paragraphs": [
          "At Fiture Health, we developed a targeted Google Ads strategy focused on specialised mental health services, relevant search intent and measurable advertising performance.",
          "Our approach focused on making the clinic's specialised psychiatric services more discoverable to individuals actively searching for mental health support."
        ],
        "bullets": [
          {
            "lead": "Specialist Clinic Positioning",
            "text": "Develop a search marketing direction that reflects the doctor's clinical focus, with particular emphasis on women's mental health and perinatal psychiatry."
          },
          {
            "text": "Service-Specific Google Advertising - Structure dedicated ad groups around women's mental health, postpartum mental health and ADHD, allowing advertising messages to address different healthcare needs."
          },
          {
            "lead": "Search Intent & Keyword Strategy",
            "text": "Focus on relevant search terms used by individuals actively seeking psychiatric consultations, mental health information and professional support."
          },
          {
            "lead": "Sensitive Healthcare Communication",
            "text": "Develop professional and thoughtful advertising communication that respects the sensitive nature of mental health conditions without relying on fear-based or overly promotional messaging."
          },
          {
            "lead": "Advertising Cost Efficiency",
            "text": "Focus on attracting relevant search traffic while maintaining measurable cost efficiency, particularly for an independent specialist practice."
          },
          {
            "lead": "Continuous Performance Optimisation",
            "text": "Evaluate keyword performance, click-through rates, search behaviour and advertising costs to identify opportunities for ongoing campaign improvement."
          }
        ]
      },
      {
        "heading": "The Outcome",
        "paragraphs": [
          "Through targeted Google advertising and a structured keyword strategy, Fiture Health helped the independent psychiatry clinic strengthen its visibility among individuals actively searching for specialised mental health services in Singapore.",
          "The reviewed ad groups generated over 6,600 clicks, maintaining an average cost per click of $1.10 and an overall click-through rate of 7.94%.",
          "For a solo specialist practice, this approach demonstrates how focused search engine marketing can support clinic discoverability and connect specialised healthcare services with relevant audiences.",
          "Rather than relying on broad healthcare advertising, our strategy focuses on understanding the doctor's clinical expertise, the specific needs of prospective patients and the search behaviour associated with specialised healthcare services.",
          "Making Specialised Healthcare More Discoverable Through Strategic Search Marketing."
        ]
      }
    ],
    "results": [
      {
        "value": "6,675",
        "label": "Google Search Ad Clicks Generated",
        "group": "Google Ads Performance"
      },
      {
        "value": "$1.10",
        "label": "Average Cost Per Click (CPC)",
        "group": "Google Ads Performance"
      },
      {
        "value": "7.94%",
        "label": "Overall Click-Through Rate (CTR)",
        "group": "Google Ads Performance"
      },
      {
        "value": "9.23%",
        "label": "Highest Observed Ad Group Click-Through Rate",
        "group": "Google Ads Performance"
      },
      {
        "value": "4,664",
        "label": "Women's Mental Health Ad Clicks",
        "group": "Google Ads Performance"
      },
      {
        "value": "1,172",
        "label": "Postpartum Mental Health Ad Clicks",
        "group": "Google Ads Performance"
      }
    ],
    "disclaimer": "Results are based on available Google Ads performance data across three reviewed ad groups. Advertising clicks do not represent confirmed patient enquiries, appointments or treatment bookings. Individual results may vary.",
    "faqs": [
      {
        "question": "How can a medical clinic marketing agency help an independent psychiatrist in Singapore?",
        "answer": "A specialised medical clinic marketing agency can help psychiatrists increase their digital visibility, communicate their clinical expertise and connect with individuals searching for relevant mental health services through targeted search marketing."
      },
      {
        "question": "Can Google Ads help patients discover specialised mental health services?",
        "answer": "Google Ads can help psychiatric clinics become more discoverable when individuals actively search for mental health consultations, perinatal psychiatry, postpartum mental health and other relevant services."
      },
      {
        "question": "How do you market a psychiatry clinic differently from a general medical clinic?",
        "answer": "Psychiatry marketing requires a more sensitive and educational communication approach. Marketing strategies should reflect the doctor's clinical focus, respect patient privacy and address mental health concerns through professional and appropriate messaging."
      },
      {
        "question": "Does Fiture Health work with solo specialist practices?",
        "answer": "Yes. Fiture Health develops tailored healthcare marketing strategies for independent doctors, solo specialist clinics, newly established medical practices and larger healthcare groups."
      }
    ],
    "closing": [
      "Your Medical Clinic Marketing Agency in Singapore",
      "As a specialised medical clinic marketing agency in Singapore, Fiture Health works with independent specialist doctors, psychiatrists, medical clinics and healthcare groups to develop targeted digital marketing strategies aligned with their clinical focus and business objectives.",
      "From Google Ads and search engine marketing to doctor branding, healthcare content production and social media management, we help medical practices strengthen their digital presence through tailored, data-driven marketing strategies.",
      "Speak to Fiture Health About Growing Your Specialist Practice."
    ],
    "ctaLine": "Speak to Fiture Health About Growing Your Specialist Practice.",
    "neutralImage": "/images/clinics/specialist-clinic.jpg",
    "neutralAlt": "Independent psychiatry clinic consultation space in Singapore"
  },
  {
    "slug": "kj-therapy-robotic-rehabilitation",
    "title": "Bringing Rehabilitation Technology Closer to the Community.",
    "named": true,
    "brand": "KJ Therapy",
    "industry": "Allied health",
    "profile": [
      {
        "label": "Client Profile",
        "value": "KJ Therapy - Specialised Robotic Physiotherapy & Neurological Rehabilitation Centre"
      },
      {
        "label": "Market Focus",
        "value": "Singapore"
      },
      {
        "label": "Target Audience",
        "value": "Stroke Survivors, Individuals with Neurological Conditions, Parents, Families & Caregivers"
      },
      {
        "label": "Services",
        "value": "Brand Strategy, Social Media Management, Healthcare Content Strategy, Creative Direction, Photography & Video Production"
      }
    ],
    "sections": [
      {
        "heading": "The Challenge",
        "paragraphs": [
          "KJ Therapy approached Fiture Health to establish a stronger digital brand presence and increase awareness of specialised physiotherapy supported by robotic rehabilitation technology in Singapore.",
          "Unlike conventional physiotherapy, robotic-assisted rehabilitation is a specialised area of healthcare that many patients, families and caregivers may be unfamiliar with.",
          "The challenge was to communicate the centre's rehabilitation approach, explain how robotic technology can support physiotherapy and differentiate its services while making complex rehabilitation concepts more accessible to the general public.",
          "Beyond technology awareness, the brand needed to communicate the human side of rehabilitation - the physiotherapists, the patients, the families and the individual journeys behind each recovery process.",
          "The objective was to establish a recognisable healthcare brand that balances technological innovation, professional expertise, patient education and community awareness."
        ]
      },
      {
        "heading": "Our Strategy",
        "paragraphs": [
          "At Fiture Health, we developed an integrated healthcare branding and social media strategy centred on rehabilitation education, human-focused storytelling and technology awareness."
        ],
        "bullets": [
          {
            "lead": "Brand Positioning & Differentiation",
            "text": "Establish a distinctive brand identity that communicates KJ Therapy's focus on specialised physiotherapy supported by robotics, differentiating its services from conventional physiotherapy practices."
          },
          {
            "lead": "Robotic Rehabilitation Awareness",
            "text": "Develop educational content introducing robotic-assisted rehabilitation, explaining the technology and how it may be incorporated into individualised physiotherapy programmes."
          },
          {
            "lead": "Stroke & Neurological Rehabilitation Education",
            "text": "Create accessible content addressing stroke rehabilitation, movement difficulties, neurological conditions, mobility challenges and common misconceptions surrounding recovery."
          },
          {
            "lead": "Paediatric Rehabilitation Awareness",
            "text": "Develop content that helps parents and caregivers better understand specialised physiotherapy and rehabilitation considerations for children with neurological and movement-related conditions."
          },
          {
            "lead": "Physiotherapist & Clinical Team Branding",
            "text": "Introduce the professionals behind the rehabilitation programmes through educational videos, team introductions, professional discussions and behind-the-scenes content."
          },
          {
            "text": "Human-Centred Storytelling - Highlight the personal experiences of patients, families and caregivers through meaningful storytelling, with appropriate consent and sensitivity to individual healthcare journeys."
          },
          {
            "lead": "Technology Demonstration & Education",
            "text": "Showcase rehabilitation equipment, robotic systems and physiotherapy techniques through informative videos and visual explanations, without overstating potential treatment outcomes."
          },
          {
            "lead": "Community Building & Caregiver Awareness",
            "text": "Establish a digital platform where families and caregivers can access relevant rehabilitation information, understand available services and become more familiar with the centre's approach."
          },
          {
            "lead": "Consistent Social Media Branding",
            "text": "Develop a recognisable visual identity through cohesive colours, typography, educational graphics, professional photography and video production."
          },
          {
            "text": "Myth-Busting & Healthcare Conversations - Address common misconceptions surrounding stroke recovery, neurological rehabilitation and robotic-assisted physiotherapy through accessible educational content."
          }
        ]
      },
      {
        "heading": "Our Content Pillars",
        "paragraphs": [
          "01. Understanding Robotic Rehabilitation",
          "Technology demonstrations, robotic-assisted physiotherapy education and explanations of how rehabilitation equipment supports physiotherapist-led programmes.",
          "02. Stroke & Neurological Rehabilitation",
          "Educational content addressing movement, mobility, neurological conditions, rehabilitation considerations and the individual nature of recovery.",
          "03. Meet the Rehabilitation Team",
          "Physiotherapist introductions, professional perspectives, educational discussions and behind-the-scenes content that showcases the people behind the technology.",
          "04. Patient & Family Stories",
          "Meaningful storytelling that highlights individual experiences, caregiver perspectives and the human aspects of rehabilitation, subject to consent and applicable healthcare advertising requirements.",
          "05. Paediatric Rehabilitation & Family Education",
          "Content addressing the information needs of parents and caregivers exploring specialised physiotherapy for children.",
          "06. Rehabilitation Myths & Awareness",
          "Educational videos and social media creatives addressing common misconceptions, frequently asked questions and rehabilitation-related healthcare concerns."
        ]
      },
      {
        "heading": "Key Marketing Achievements",
        "paragraphs": [
          "Specialised Healthcare Brand Positioning",
          "Establishing a distinctive digital identity centred on robotic-assisted physiotherapy and neurological rehabilitation.",
          "Rehabilitation Technology Awareness",
          "Making complex rehabilitation technologies more understandable to patients, families and caregivers.",
          "Clinical Team Branding",
          "Building familiarity with the physiotherapists and rehabilitation professionals behind the centre.",
          "Human-Focused Healthcare Storytelling",
          "Balancing technological innovation with the personal and emotional aspects of rehabilitation.",
          "Community & Caregiver Education",
          "Developing relevant healthcare content for individuals and families navigating rehabilitation.",
          "Consistent Creative Direction",
          "Establishing a cohesive social media presence through educational graphics, professional photography and video production."
        ]
      },
      {
        "heading": "The Outcome",
        "paragraphs": [
          "Through strategic healthcare branding, educational content development and human-centred storytelling, Fiture Health helped KJ Therapy establish a distinctive digital brand direction within Singapore's specialised rehabilitation sector.",
          "Rather than focusing solely on robotic equipment and rehabilitation technology, our approach communicates the relationship between technology, physiotherapists and individual patient needs.",
          "By combining professional education, technology demonstrations, clinical team branding and meaningful storytelling, we developed a social media presence that makes specialised rehabilitation more approachable to patients, families and caregivers.",
          "The long-term objective is to strengthen awareness of robotic-assisted physiotherapy, encourage more informed conversations surrounding neurological rehabilitation and build a recognisable healthcare brand within the rehabilitation community.",
          "Beyond Showcasing Technology. Telling the Human Stories Behind Rehabilitation."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How can a medical clinic marketing agency help a physiotherapy or rehabilitation centre?",
        "answer": "A specialised healthcare marketing agency can help physiotherapy and rehabilitation centres establish their brand positioning, increase awareness of specialised services and develop educational content that connects with patients, families and caregivers."
      },
      {
        "question": "How do you market robotic physiotherapy and rehabilitation technology?",
        "answer": "Marketing robotic rehabilitation requires a balance of technology education, professional healthcare communication and human-focused storytelling. Visual demonstrations and physiotherapist-led educational content can help audiences better understand how robotic technology may support rehabilitation programmes."
      },
      {
        "question": "How can rehabilitation centres build awareness among stroke survivors and caregivers?",
        "answer": "Through relevant educational content, professional discussions and accessible explanations of rehabilitation services, centres can support greater awareness among stroke survivors, families and caregivers."
      },
      {
        "question": "How can physiotherapists build their professional brand through social media?",
        "answer": "Physiotherapists can develop a recognisable professional presence through educational videos, team introductions, rehabilitation demonstrations and consistent communication surrounding their areas of practice."
      },
      {
        "question": "Does Fiture Health work with allied healthcare providers in Singapore?",
        "answer": "Yes. Fiture Health provides specialised healthcare marketing services for physiotherapy centres, rehabilitation facilities, allied healthcare practices, medical clinics and healthcare organisations."
      }
    ],
    "closing": [
      "Your Medical Clinic & Healthcare Marketing Agency in Singapore",
      "As a specialised medical clinic marketing agency in Singapore, Fiture Health works with physiotherapy centres, rehabilitation facilities, allied healthcare providers, specialist clinics and healthcare organisations.",
      "From brand positioning and social media management to healthcare education, clinical team branding and professional video production, we develop integrated marketing strategies tailored to each healthcare provider's clinical focus and target audience.",
      "We understand that marketing specialised healthcare services requires more than conventional advertising. It requires an understanding of patient concerns, caregiver needs, medical communication and the ability to translate complex healthcare information into accessible content.",
      "Whether you are establishing a new physiotherapy centre, introducing specialised rehabilitation technology or looking to strengthen your existing healthcare brand, Fiture Health develops marketing strategies aligned with your business objectives.",
      "Build Your Healthcare Brand with Fiture Health."
    ],
    "ctaLine": "Build Your Healthcare Brand with Fiture Health.",
    "media": {
      "videos": [
        {
          "src": "/videos/work/kj-therapy/01.mp4",
          "poster": "/videos/work/kj-therapy/01.jpg"
        },
        {
          "src": "/videos/work/kj-therapy/02.mp4",
          "poster": "/videos/work/kj-therapy/02.jpg"
        },
        {
          "src": "/videos/work/kj-therapy/03.mp4",
          "poster": "/videos/work/kj-therapy/03.jpg"
        }
      ]
    }
  },
  {
    "slug": "ikare-homecare-website-revamp",
    "title": "Making Homecare More Accessible. Connecting Families to the Right Care.",
    "named": true,
    "brand": "Ikare",
    "industry": "Homecare / Website",
    "profile": [
      {
        "label": "Clinic Profile",
        "value": "Homecare & Elderly Care Services Provider"
      },
      {
        "label": "Services",
        "value": "Brand Strategy, Website Rebranding & Revamp, Social Media Management, Content Strategy, Photography & Creative Production, Digital Lead Generation & Performance Tracking"
      }
    ],
    "sections": [
      {
        "heading": "The Challenge",
        "paragraphs": [
          "When Fiture Health first onboarded Ikare, its existing digital presence did not fully communicate the breadth of homecare services available or effectively guide families towards the right care solutions.",
          "The website was outdated, with unclear messaging, limited visual assets and insufficient categorisation of its core services. This made it difficult for visitors to understand the differences between its three main programmes: Cognitive Intervention (SPARK Programme), Home Nursing and Home Care.",
          "Another key challenge was reaching the adult children of ageing parents — particularly millennials who are increasingly involved in researching, evaluating and arranging care for their parents. The brand needed to communicate not only the services available, but also the reassurance, warmth and professionalism that families look for when making important care decisions for their loved ones.",
          "The challenge was to create a more cohesive and accessible brand experience across the website and social media platforms, simplifying service communication, strengthening brand trust and making it easier for families to enquire about the appropriate care solutions."
        ]
      },
      {
        "heading": "Our Strategy",
        "paragraphs": [
          "At Fiture Health, we developed an integrated digital branding and lead generation strategy focused on website transformation, service clarity, visual storytelling, social media alignment and conversion optimisation.",
          "Rather than treating the website and social media as separate marketing channels, our approach focused on creating a connected digital experience — ensuring consistent communication from the first point of discovery through to direct enquiry."
        ],
        "bullets": [
          {
            "lead": "Website Rebranding & Restructuring",
            "text": "Revamp the existing website with clearer messaging, improved navigation and a more structured presentation of Ikare's services, ensuring visitors can easily understand the care solutions available."
          },
          {
            "lead": "Service Categorisation & Communication",
            "text": "Establish distinct service sections for the three core programmes: Cognitive Intervention (SPARK Programme), Home Nursing and Home Care. Develop clearer descriptions to communicate the purpose, benefits and suitability of each service."
          },
          {
            "lead": "Brand Identity & Visual Storytelling",
            "text": "Introduce a warmer and more approachable visual direction that reflects the human side of homecare. Organise a dedicated photoshoot with our team to create authentic brand imagery, showcasing the people, care environment and overall experience families can expect."
          },
          {
            "lead": "Social Media Branding & Alignment",
            "text": "Refresh the communication direction across Instagram and Facebook to ensure consistency with the revamped website, reinforcing the brand's positioning and educating families about its different care services."
          },
          {
            "lead": "Target Audience Positioning",
            "text": "Develop content that resonates with adult children, particularly millennials who are navigating the responsibilities of caring for ageing parents or loved ones experiencing cognitive decline. Address their concerns through accessible, informative and reassuring communication."
          },
          {
            "lead": "Website Conversion Optimisation",
            "text": "Improve enquiry accessibility by incorporating prominent WhatsApp contact buttons and direct email enquiry integrations, reducing friction between discovering a service and getting in touch with the care team."
          },
          {
            "lead": "Lead Tracking & Performance Reporting",
            "text": "Implement HubSpot as a backend lead management and tracking system, providing greater visibility into incoming enquiries and supporting more structured reporting of marketing performance."
          }
        ]
      },
      {
        "heading": "The Results",
        "paragraphs": [
          "Through service-specific Google advertising, Fiture Health developed a targeted search marketing strategy focusing on three core healthcare services: Home Nursing, Home Care and Cognitive Intervention.",
          "The campaigns generated 329 tracked conversion actions, including lead form submissions and WhatsApp clicks, with individual service campaigns achieving a cost per conversion as low as $8.71.",
          "By understanding the different healthcare needs and search behaviours of patients, caregivers and family members, we developed dedicated advertising strategies aligned with each service category."
        ]
      },
      {
        "heading": "The Outcome",
        "paragraphs": [
          "Through a comprehensive digital rebranding and website transformation, Fiture Health helped Ikare establish a clearer and more cohesive online presence.",
          "The revamped website provided better visibility of its three core service offerings, with improved categorisation, clearer messaging and dedicated visual assets that allowed families to better understand the care solutions available.",
          "The introduction of professional photography also helped bring warmth and personality to the brand, making the services feel more approachable and giving families a better sense of what to expect.",
          "Beyond brand communication, improvements to website enquiry touchpoints — including direct WhatsApp and email integrations — created a more accessible pathway for prospective customers to connect with the team. With HubSpot implemented for backend lead tracking and reporting, Ikare also gained better visibility into its incoming enquiries and marketing performance.",
          "This case study demonstrates how effective healthcare and homecare marketing goes beyond visual rebranding. By bringing together clear service communication, thoughtful visual storytelling, user-friendly website design and structured lead tracking, Fiture Health helped transform Ikare's digital presence into a more informative and conversion-oriented platform.",
          "Beyond a Website Refresh. Building a More Accessible Homecare Brand."
        ]
      }
    ],
    "results": [
      {
        "value": "329",
        "label": "Tracked Conversion Actions"
      },
      {
        "value": "$8.71",
        "label": "Lowest Cost Per Conversion"
      }
    ],
    "disclaimer": "Results are based exclusively on the three active Fiture Health ad groups. Fractional conversions reflect Google Ads attribution. WhatsApp clicks do not necessarily represent completed conversations or confirmed patient bookings. Historical campaigns and advertising expenditure have been excluded.",
    "media": {
      "videos": [
        {
          "src": "/videos/work/ikare/01.mp4",
          "poster": "/videos/work/ikare/01.jpg"
        },
        {
          "src": "/videos/work/ikare/02.mp4",
          "poster": "/videos/work/ikare/02.jpg"
        },
        {
          "src": "/videos/work/ikare/03.mp4",
          "poster": "/videos/work/ikare/03.jpg"
        }
      ],
      "images": [
        "/images/work/ikare/01.webp",
        "/images/work/ikare/02.webp"
      ]
    }
  },
  {
    "slug": "crystal-tomato-science-backed-skincare",
    "title": "Science-Backed Skincare. Building a Brand Beyond Beauty.",
    "named": true,
    "brand": "Crystal Tomato®",
    "industry": "Healthcare brand",
    "profile": [
      {
        "label": "Client Profile",
        "value": "Crystal Tomato® - Singapore Homegrown Skincare & Nutraceutical Brand"
      },
      {
        "label": "Services",
        "value": "Brand Strategy, Social Media Management, Creative Direction, Doctor-Led Collaborations, Product Photography & Video Production"
      },
      {
        "label": "Target Audience",
        "value": "Skincare-Conscious Consumers, Medical Professionals & Healthcare Communities"
      }
    ],
    "sections": [
      {
        "heading": "The Challenge",
        "paragraphs": [
          "As a Singapore homegrown skincare and nutraceutical brand, Crystal Tomato® sought to strengthen its digital brand presence while communicating the science behind its product portfolio.",
          "Operating within a highly competitive skincare and supplement industry, the challenge was to differentiate the brand from conventional beauty brands by communicating its scientific foundations, product research and approach to skin health.",
          "Beyond showcasing individual products, the brand required a cohesive social media direction that balanced scientific education, professional perspectives, premium product storytelling and relatable consumer content.",
          "The objective was to make science-led skincare communication more accessible to consumers while maintaining the brand's professional identity within the medical and skincare community."
        ]
      },
      {
        "heading": "Our Strategy",
        "paragraphs": [
          "At Fiture Health, we developed an integrated social media and creative strategy that brings together science, healthcare education, premium aesthetics and consumer-focused storytelling."
        ],
        "bullets": [
          {
            "text": "Science-Led Brand Positioning - Strengthen the brand's identity by communicating its scientific foundations, ingredient research and product development philosophy, differentiating it from conventional beauty and skincare brands."
          },
          {
            "text": "Doctor-Led Content Collaborations - Collaborate with medical professionals to develop educational content surrounding pigmentation, sun protection, skin health, skincare ingredients and common consumer misconceptions."
          },
          {
            "text": "Scientific & Research-Based Content - Translate complex scientific information, product research and clinical findings into accessible, visually engaging content, with appropriate context and substantiated product claims."
          },
          {
            "lead": "Premium Product Storytelling",
            "text": "Develop a sophisticated visual direction through editorial product photography, cinematic videos, macro textures and lifestyle imagery that reflects the brand's premium positioning."
          },
          {
            "lead": "Consumer Education & Skincare Awareness",
            "text": "Create relevant educational content addressing everyday skincare concerns, pigmentation, sun exposure, skin protection and skincare routines."
          },
          {
            "lead": "Lifestyle & Relatable Content",
            "text": "Integrate products into everyday lifestyle narratives, helping consumers understand how skincare and skin health considerations fit into their daily routines."
          },
          {
            "lead": "Creative Innovation & Visual Storytelling",
            "text": "Combine conventional photography, cinematic production, motion graphics, scientific illustrations and AI-assisted creative production to communicate product stories in visually distinctive ways."
          },
          {
            "lead": "B2B & B2C Brand Communication",
            "text": "Develop a content direction that resonates with skincare-conscious consumers while maintaining professional relevance within the medical and healthcare community."
          },
          {
            "text": "Seasonal & Product-Focused Campaigns - Adapt creative strategies to seasonal skincare concerns, product highlights, brand initiatives and evolving consumer interests."
          },
          {
            "lead": "Consistent Social Media Branding",
            "text": "Establish a cohesive visual identity across educational content, doctor-led videos, product campaigns and lifestyle creatives, ensuring consistency across the brand's digital touchpoints."
          }
        ]
      },
      {
        "heading": "Our Content Pillars",
        "paragraphs": [
          "01. Science Behind the Brand",
          "Research-led storytelling, ingredient education, product development insights and scientific illustrations.",
          "02. Conversations with Doctors",
          "Doctor-led educational videos, professional perspectives, skincare discussions and common skin health misconceptions.",
          "03. Product & Ingredient Storytelling",
          "Premium product visuals, ingredient highlights, formulation education and product-focused cinematic content.",
          "04. Skincare Education",
          "Accessible educational content covering pigmentation, sun protection, skin barrier health and everyday skincare concerns.",
          "05. Lifestyle & Everyday Skin Health",
          "Relatable storytelling that connects skin health awareness with consumers' daily routines, habits and lifestyles.",
          "06. Creative & Visual Innovation",
          "Conceptual product campaigns, macro photography, cinematic videos, motion graphics and AI-assisted visual storytelling."
        ]
      },
      {
        "heading": "The Outcome",
        "paragraphs": [
          "Through an integrated approach to social media branding, doctor-led collaborations, scientific communication and premium creative production, Fiture Health helped Crystal Tomato® develop a distinctive digital brand direction that bridges the worlds of science, healthcare and beauty.",
          "Rather than relying solely on conventional product advertising, our approach focuses on communicating the story behind the brand, making scientific information more approachable and creating content that remains relevant to both consumers and healthcare professionals.",
          "By balancing educational content with premium product storytelling, we support the brand's positioning within an increasingly competitive skincare and nutraceutical market.",
          "Beyond Selling a Product. Communicating the Science Behind It."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How can a healthcare marketing agency help skincare and nutraceutical brands?",
        "answer": "A specialised healthcare marketing agency can help brands communicate their scientific foundations, differentiate their product offerings and develop educational, visually engaging marketing content for both consumers and healthcare professionals."
      },
      {
        "question": "How can healthcare brands collaborate with doctors for social media content?",
        "answer": "Doctor-led collaborations can support healthcare education through professional discussions, ingredient education and informative videos, subject to applicable healthcare advertising and professional conduct requirements."
      },
      {
        "question": "How do you market science-led skincare products differently from conventional beauty products?",
        "answer": "Science-led skincare marketing requires a balance of substantiated product information, scientific education, accessible consumer communication and distinctive creative storytelling."
      },
      {
        "question": "Does Fiture Health provide both B2B and B2C healthcare marketing?",
        "answer": "Yes. Fiture Health develops marketing strategies for healthcare, pharmaceutical, nutraceutical and skincare brands looking to communicate with medical professionals, healthcare businesses and consumers."
      },
      {
        "question": "Can Fiture Health manage the entire creative direction of a healthcare brand?",
        "answer": "Yes. Our services include brand strategy, social media management, creative direction, photography, video production, doctor-led content collaborations and integrated healthcare marketing campaigns."
      }
    ],
    "closing": [
      "Your Healthcare & Pharmaceutical Brand Marketing Agency in Singapore",
      "As a specialised healthcare and medical clinic marketing agency in Singapore, Fiture Health works with pharmaceutical companies, nutraceutical brands, medical skincare brands, healthcare product companies and medical professionals.",
      "From doctor-led collaborations and scientific content development to brand strategy, social media management and premium creative production, we develop integrated marketing strategies that connect healthcare brands with both professional and consumer audiences.",
      "Our B2B and B2C marketing approach focuses on translating complex healthcare and scientific information into accessible, engaging and strategically positioned brand communication.",
      "Build Your Healthcare Brand with Fiture Health."
    ],
    "ctaLine": "Build Your Healthcare Brand with Fiture Health.",
    "media": {
      "videos": [
        {
          "src": "/videos/work/crystal-tomato/01.mp4",
          "poster": "/videos/work/crystal-tomato/01.jpg"
        },
        {
          "src": "/videos/work/crystal-tomato/02.mp4",
          "poster": "/videos/work/crystal-tomato/02.jpg"
        },
        {
          "src": "/videos/work/crystal-tomato/03.mp4",
          "poster": "/videos/work/crystal-tomato/03.jpg"
        }
      ],
      "images": [
        "/images/work/crystal-tomato/01.webp",
        "/images/work/crystal-tomato/02.webp",
        "/images/work/crystal-tomato/03.webp",
        "/images/work/crystal-tomato/04.webp"
      ]
    }
  },
  {
    "slug": "linerase-regional-medical-aesthetics",
    "title": "From Collagen Science to Regional Brand Recognition.",
    "named": true,
    "brand": "Linerase",
    "industry": "Pharma / Med-aesthetics brand",
    "profile": [
      {
        "label": "Client Profile",
        "value": "Linerase - International Medical Aesthetics & Regenerative Medicine Brand"
      },
      {
        "label": "Market Focus",
        "value": "Singapore & Malaysia"
      },
      {
        "label": "Target Audience",
        "value": "Aesthetic Doctors, Dermatologists, Medical Clinics & Healthcare Professionals"
      },
      {
        "label": "Services",
        "value": "Regional Brand Strategy, Social Media Management, B2B Healthcare Marketing, Doctor-Led Collaborations, Scientific Content Development, Creative Direction & Video Production"
      }
    ],
    "sections": [
      {
        "heading": "The Challenge",
        "paragraphs": [
          "As an international medical aesthetics brand specialising in Type I collagen technology, Linerase required a regional marketing direction to establish its digital brand presence across Singapore and Malaysia.",
          "Operating within a competitive medical aesthetics industry, where new technologies, injectables and regenerative medicine products are continuously introduced, the challenge was to develop a distinctive brand identity that communicated its scientific foundations and technological differentiation.",
          "Beyond establishing an online presence, the brand required a structured communication strategy to engage aesthetic doctors, dermatologists and healthcare professionals across both markets.",
          "The objective was to translate complex collagen science into accessible professional communication, build relationships within the medical aesthetics community and establish a consistent regional brand identity while navigating different healthcare advertising requirements."
        ]
      },
      {
        "heading": "Our Strategy",
        "paragraphs": [
          "At Fiture Health, we developed an integrated regional healthcare marketing strategy combining scientific communication, professional engagement, doctor-led collaborations and distinctive creative storytelling."
        ],
        "bullets": [
          {
            "lead": "Regional Brand Positioning",
            "text": "Establish a cohesive digital brand identity across Singapore and Malaysia, maintaining consistency with the international brand while adapting communication to local market requirements."
          },
          {
            "lead": "B2B Medical Aesthetics Marketing",
            "text": "Develop a professional-focused marketing direction that connects the brand with aesthetic doctors, dermatologists, medical clinic owners and relevant healthcare professionals."
          },
          {
            "text": "Cross-Border Doctor Collaborations - Collaborate with aesthetic doctors and dermatologists across Singapore and Malaysia to develop professional educational content, scientific discussions and practitioner perspectives for appropriate communication channels."
          },
          {
            "lead": "Collagen Science & Scientific Communication",
            "text": "Translate complex scientific concepts surrounding Type I collagen, skin structure and regenerative medicine into accessible educational materials supported by appropriate scientific documentation."
          },
          {
            "lead": "Product & Technology Differentiation",
            "text": "Develop professional communication that explains the scientific foundations, formulation and technological positioning of the brand within the medical aesthetics industry."
          },
          {
            "lead": "Premium Creative Direction",
            "text": "Establish a distinctive visual identity through minimalist black-and-white branding, editorial photography, cinematic production, scientific illustrations and conceptual visual storytelling."
          },
          {
            "text": "AI-Assisted Creative Production - Integrate AI-assisted visuals, motion graphics and conceptual creative production to develop distinctive brand assets while maintaining consistency in product representation."
          },
          {
            "lead": "Regional Content Localisation",
            "text": "Adapt content direction, language and communication style to suit the professional audiences and cultural differences across Singapore and Malaysia."
          },
          {
            "lead": "Professional Events & Masterclass Communication",
            "text": "Support brand communication surrounding medical industry events, professional education, product launches and practitioner masterclasses through suitable channels."
          },
          {
            "lead": "Healthcare Advertising Considerations",
            "text": "Develop communication strategies that account for medical device advertising requirements, audience restrictions and the need for substantiated scientific claims."
          }
        ]
      },
      {
        "heading": "Our Content Pillars",
        "paragraphs": [
          "01. The Science of Collagen",
          "Scientific storytelling, collagen education, skin structure illustrations and research-based professional communication.",
          "02. Conversations with Medical Professionals",
          "Doctor-led discussions, practitioner perspectives, professional education and scientific exchanges involving aesthetic doctors and dermatologists across both markets.",
          "03. Product & Technology Storytelling",
          "Scientific formulation insights, technology differentiation and professional product education through appropriate healthcare communication channels.",
          "04. Regional Medical Community",
          "Professional collaborations, industry events, medical conferences, practitioner education and masterclass coverage.",
          "05. Premium Brand Storytelling",
          "Editorial photography, cinematic visuals, conceptual brand campaigns and distinctive creative production that reinforce a consistent regional brand identity.",
          "06. Creative & Scientific Innovation",
          "Scientific animations, 3D medical illustrations, motion graphics and AI-assisted visual storytelling designed to make complex information more accessible."
        ]
      },
      {
        "heading": "The Outcome",
        "paragraphs": [
          "Through a combination of regional brand strategy, doctor-led collaborations, scientific content development and premium creative production, Fiture Health helped Linerase establish a cohesive digital brand direction across Singapore and Malaysia.",
          "The marketing approach extends beyond conventional product advertising, focusing on professional engagement, scientific communication and building relationships within the medical aesthetics community.",
          "By collaborating with aesthetic doctors and dermatologists across both markets, we developed a content direction that connects the international brand with relevant regional healthcare conversations.",
          "Through consistent creative execution, the brand's scientific identity is reflected across its digital content, professional communication and regional marketing materials."
        ]
      },
      {
        "heading": "Key Marketing Achievements",
        "paragraphs": [
          "2 Regional Markets",
          "A Coordinated Brand Strategy Across Singapore & Malaysia",
          "Cross-Border Doctor Collaborations",
          "Engagement with Aesthetic Doctors & Dermatologists",
          "Regional Digital Brand Development",
          "Consistent Visual Identity & Creative Direction",
          "B2B Healthcare Marketing",
          "Professional-Focused Brand Communication",
          "Scientific Content Development",
          "Translating Collagen Science into Accessible Information",
          "Integrated Creative Production",
          "Doctor-Led Videos, Scientific Visuals & Premium Brand Content",
          "Beyond Product Marketing. Building Connections Within the Regional Medical Community."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How can a healthcare marketing agency help international medical device brands enter Singapore and Malaysia?",
        "answer": "A specialised healthcare marketing agency can support international medical device brands through regional brand positioning, market-specific content development, professional engagement, creative production and communication strategies tailored to local market requirements."
      },
      {
        "question": "How can medical aesthetics brands build relationships with doctors?",
        "answer": "Medical aesthetics brands can develop professional relationships through scientific education, practitioner collaborations, professional events, masterclasses and relevant B2B communication, subject to applicable regulatory requirements."
      },
      {
        "question": "How do you market scientific healthcare products?",
        "answer": "Scientific healthcare product marketing requires an understanding of the product's research, intended use, professional audience and regulatory considerations. Fiture Health combines scientific communication with creative storytelling to make complex information more accessible."
      },
      {
        "question": "Does Fiture Health provide regional healthcare marketing services?",
        "answer": "Yes. Fiture Health supports healthcare brands across Singapore and Malaysia through regional brand strategy, content localisation, doctor collaborations and integrated creative production."
      },
      {
        "question": "Can Fiture Health support B2B marketing for medical device distributors?",
        "answer": "Yes. We develop professional-focused marketing strategies for medical device distributors, pharmaceutical companies, medical aesthetics brands and healthcare technology providers looking to engage doctors, clinics and healthcare professionals."
      }
    ],
    "closing": [
      "Your Medical Device & Healthcare Marketing Agency in Singapore",
      "As a specialised healthcare and medical clinic marketing agency in Singapore, Fiture Health works with international medical device companies, pharmaceutical brands, aesthetic technology providers and healthcare distributors looking to establish or strengthen their presence across Singapore and Southeast Asia.",
      "From regional brand strategy and B2B healthcare marketing to doctor-led collaborations, scientific content development and premium creative production, we develop marketing strategies aligned with each brand's business objectives, professional audience and market requirements.",
      "Whether you are introducing a medical device into Singapore, expanding into Malaysia or strengthening an existing healthcare brand, Fiture Health provides integrated marketing solutions tailored to the healthcare industry.",
      "Bring Your Healthcare Brand to the Regional Market with Fiture Health."
    ],
    "ctaLine": "Bring Your Healthcare Brand to the Regional Market with Fiture Health.",
    "media": {
      "videos": [
        {
          "src": "/videos/work/linerase/01.mp4",
          "poster": "/videos/work/linerase/01.jpg"
        },
        {
          "src": "/videos/work/linerase/02.mp4",
          "poster": "/videos/work/linerase/02.jpg"
        },
        {
          "src": "/videos/work/linerase/03.mp4",
          "poster": "/videos/work/linerase/03.jpg"
        }
      ],
      "images": [
        "/images/work/linerase/01.webp"
      ]
    }
  },
  {
    "slug": "visiopro-gut-health-brand-transition",
    "title": "From Gut Health Science to Everyday Consumer Awareness.",
    "named": true,
    "brand": "VisioPro®",
    "industry": "Healthcare brand",
    "profile": [
      {
        "label": "Client Profile",
        "value": "VisioPro® by Hyphens Pharma - Probiotic & Healthcare Supplement Brand"
      },
      {
        "label": "Market Focus",
        "value": "Singapore"
      },
      {
        "label": "Target Audience",
        "value": "Health-Conscious Consumers, Families, Healthcare Professionals & Pharmacy Retail Communities"
      },
      {
        "label": "Services",
        "value": "Social Media Branding, Brand Transition Communication, B2B & B2C Content Strategy, Doctor-Led Collaborations, Creative Direction & Video Production"
      }
    ],
    "sections": [
      {
        "heading": "The Challenge",
        "paragraphs": [
          "Previously known as Vivomixx®, VisioPro® underwent a brand transition in 2025, introducing a refreshed identity while retaining its established probiotic formulation.",
          "The challenge was to communicate this brand transition effectively, strengthen recognition of the new brand name and maintain familiarity among existing consumers while reaching new audiences.",
          "Operating within an increasingly competitive probiotics and health supplements market, VisioPro® required a distinctive social media direction that communicated its scientific foundations without making the content overly technical or difficult for consumers to understand.",
          "Beyond product awareness, the objective was to educate consumers about the importance of gut health, encourage meaningful conversations around digestive wellness and establish a recognisable brand presence across Singapore's healthcare and pharmacy retail landscape."
        ]
      },
      {
        "heading": "Our Strategy",
        "paragraphs": [
          "At Fiture Health, we developed an integrated healthcare content strategy combining scientific communication, doctor-led education, consumer-focused storytelling and creative brand development."
        ],
        "bullets": [
          {
            "lead": "Brand Transition & Recognition",
            "text": "Support the transition from Vivomixx® to VisioPro® through consistent brand communication, helping existing consumers recognise the new identity while introducing the brand to new audiences."
          },
          {
            "lead": "Social Media Branding & Creative Direction",
            "text": "Establish a distinctive visual identity through vibrant colours, consistent typography, product-focused graphics and approachable creative storytelling."
          },
          {
            "text": "Science-Led Consumer Education - Translate complex information about probiotics, the gut microbiome, bacterial strains and digestive wellness into accessible and engaging educational content."
          },
          {
            "text": "Doctor-Led Collaborations - Work with healthcare professionals to develop educational videos and professional discussions surrounding gut health, digestive wellness and relevant healthcare topics."
          },
          {
            "lead": "B2B & B2C Healthcare Communication",
            "text": "Develop content that resonates with everyday consumers while maintaining scientific relevance for healthcare professionals, pharmacists and healthcare retail partners."
          },
          {
            "lead": "Product & Formulation Storytelling",
            "text": "Communicate the brand's formulation, product formats, storage considerations and scientific background through visually engaging and appropriately substantiated content."
          },
          {
            "lead": "Retail & Pharmacy Awareness",
            "text": "Support consumer awareness of the brand's availability across pharmacy retail channels, helping audiences understand where they can find the products in Singapore."
          },
          {
            "lead": "Lifestyle & Relatable Content",
            "text": "Connect gut health education with everyday situations, including travelling, eating habits, busy working lifestyles, family routines and seasonal activities."
          },
          {
            "lead": "Creative Innovation & Character Development",
            "text": "Incorporate playful visual storytelling, branded characters, conceptual product campaigns, 3D illustrations and AI-assisted creative production to make healthcare content more memorable."
          },
          {
            "lead": "Seasonal & Awareness Campaigns",
            "text": "Develop relevant content around digestive health awareness initiatives, school holidays, travel seasons and changing consumer interests."
          }
        ]
      },
      {
        "heading": "Our Content Pillars",
        "paragraphs": [
          "01. The Science of Gut Health",
          "Educational content surrounding the gut microbiome, probiotics, bacterial strains and the scientific foundations behind the brand.",
          "02. Conversations with Doctors",
          "Healthcare professional collaborations, doctor-led educational videos, digestive health discussions and common health misconceptions.",
          "03. From Vivomixx® to VisioPro®",
          "Brand transition communication, consumer education, product recognition and consistent messaging surrounding the refreshed brand identity.",
          "04. Everyday Gut Wellness",
          "Relatable lifestyle content addressing digestive wellness, family health, dietary habits, travel and everyday routines.",
          "05. Product & Pharmacy Awareness",
          "Product-focused visuals, pharmacy availability, storage education and consumer-facing brand communication.",
          "06. Creative Healthcare Storytelling",
          "Branded characters, scientific animations, cinematic product videos, interactive social media content and AI-assisted visual campaigns."
        ]
      },
      {
        "heading": "Key Marketing Achievements",
        "paragraphs": [
          "Brand Transition Communication",
          "Supporting the transition from Vivomixx® to VisioPro® across digital platforms.",
          "Doctor-Led Collaborations",
          "Healthcare education through professional perspectives and expert-led content.",
          "Science-Led Brand Differentiation",
          "Communicating probiotic science through accessible and engaging creative content.",
          "B2B & B2C Communication",
          "Connecting scientific healthcare information with professional and consumer audiences.",
          "Pharmacy & Retail Awareness",
          "Supporting product discoverability across Singapore's healthcare retail landscape.",
          "Distinctive Digital Brand Identity",
          "Consistent social media branding through educational, lifestyle and product-focused content."
        ]
      },
      {
        "heading": "The Outcome",
        "paragraphs": [
          "Through strategic social media management, scientific content development, doctor-led collaborations and innovative creative production, Fiture Health helped VisioPro® establish a distinctive digital brand direction that balances healthcare education with consumer engagement.",
          "Rather than relying solely on conventional supplement advertising, our approach focuses on communicating the science behind the brand through content that is informative, approachable and relevant to everyday life.",
          "By incorporating professional healthcare perspectives, relatable lifestyle narratives and distinctive visual storytelling, we developed a content ecosystem that supports the brand's transition, consumer education and ongoing digital brand recognition.",
          "The strategy extends beyond introducing a probiotic product. It focuses on building awareness of gut health, encouraging more informed healthcare conversations and establishing a consistent brand identity across consumer and professional touchpoints.",
          "Beyond Product Awareness. Making Gut Health Science Part of Everyday Conversations."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How can a healthcare marketing agency help a probiotic or health supplement brand?",
        "answer": "A specialised healthcare marketing agency can help supplement brands communicate their scientific foundations, strengthen brand differentiation and develop engaging educational content for consumers and healthcare professionals."
      },
      {
        "question": "How do you market a healthcare brand undergoing rebranding?",
        "answer": "Healthcare brand transitions require consistent communication that helps existing consumers understand the changes while establishing recognition of the refreshed brand identity. Social media, educational content and coordinated creative campaigns can support this transition."
      },
      {
        "question": "How can pharmaceutical and supplement brands collaborate with doctors?",
        "answer": "Doctor-led collaborations can support general healthcare education through professional discussions, scientific explanations and informative content, subject to applicable advertising and professional conduct requirements."
      },
      {
        "question": "How do you simplify scientific healthcare information for consumers?",
        "answer": "At Fiture Health, we combine scientific storytelling, visual illustrations, motion graphics, educational videos and relatable lifestyle content to make complex healthcare information more accessible without misrepresenting scientific findings."
      },
      {
        "question": "Does Fiture Health provide B2B and B2C healthcare marketing services?",
        "answer": "Yes. Fiture Health develops marketing strategies for pharmaceutical companies, nutraceutical brands, health supplements and medical device companies looking to engage healthcare professionals, retail partners and consumers."
      },
      {
        "question": "Can Fiture Health support healthcare brands distributed through pharmacies?",
        "answer": "Yes. Our approach combines brand awareness, consumer education, product storytelling and retail-focused communication to support healthcare brands distributed through pharmacies and other healthcare channels."
      }
    ],
    "closing": [
      "Your Healthcare & Pharmaceutical Marketing Agency in Singapore",
      "As a specialised healthcare and medical clinic marketing agency in Singapore, Fiture Health works with pharmaceutical companies, nutraceutical brands, health supplement companies, medical device distributors and healthcare professionals.",
      "We develop integrated B2B and B2C healthcare marketing strategies that combine scientific communication, brand development, doctor-led collaborations, social media management and innovative creative production.",
      "Whether your healthcare brand is undergoing a brand transition, introducing a new product or looking to strengthen its consumer and professional presence in Singapore, Fiture Health develops marketing strategies aligned with your brand's scientific foundations and commercial objectives.",
      "Build Your Healthcare Brand with Fiture Health."
    ],
    "ctaLine": "Build Your Healthcare Brand with Fiture Health.",
    "media": {
      "videos": [
        {
          "src": "/videos/work/visiopro/01.mp4",
          "poster": "/videos/work/visiopro/01.jpg"
        }
      ],
      "images": [
        "/images/work/visiopro/01.webp"
      ]
    }
  }
];

export const CASE_STUDIES_BY_SLUG: Record<string, CaseStudy> = Object.fromEntries(
  CASE_STUDIES.map((cs) => [cs.slug, cs])
);
