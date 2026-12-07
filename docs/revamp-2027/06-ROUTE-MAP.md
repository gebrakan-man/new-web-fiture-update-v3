# 06 — Route map: taxonomy → copy tab → existing v2 code

The single reconciliation table. The **taxonomy** (`copy/00-taxonomy-and-urls.md`) is the sitemap skeleton. The **copy tabs** supply the words. The **v2 code** supplies the components and layout.

Status legend:
- **KEEP+COPY**: the route exists; replace its copy 1:1.
- **NEW**: create it with an existing v2 component pattern.
- **KEEP+PURGE**: the brief has no copy; keep the v2 copy and run the purge list.
- **REDIRECT**: an old URL.

## 1. Top navigation (taxonomy order, taxonomy labels)

```
[Logo → /]   About Us   Services ▾   Industry ▾   Our Portfolio ▾   Resources ▾   Contact Us   [CTA: Let's Strategise Your Growth ↗]  [WhatsApp icon]
```

- There is no "Home" item. The logo links home. The taxonomy lists Homepage as a page, not as a menu item, and the Copy Template agrees.
- The navbar CTA label comes from the homepage tab: **"Let's Strategise Your Growth ↗"**. It links to `/contact`.
- Keep the v2 navbar component (`XweatherNavbar.tsx`) and its mega-menu pattern. Change only the labels, groups and links to match the tables below. The one-line descriptions under mega-menu items must come from each target page's hero line. Do not write new descriptions.
- On mobile, keep the CTA and WhatsApp visible outside the hamburger menu, as v2 already does.

## 2. Route table

| # | Taxonomy item | Route | Copy source | v2 code | Status |
|---|---|---|---|---|---|
| 1 | Homepage | `/` | `copy/10-homepage.md` | `src/app/page.tsx` + `src/components/home/*` | KEEP+COPY (see `03` §3) |
| 2 | About Us | `/about` | Homepage §04 "Who We Are" + §06 Difference + §02 numbers (verbatim reuse); rest KEEP+PURGE | `src/app/about/page.tsx` | KEEP+COPY / PURGE |
| 3 | Services (overview) | `/services` | `copy/22-services-overview-medical-marketing-services.md` (hero + 2 audience tabs) + Homepage §05 service list | `src/app/services/page.tsx`, `ServicesShowcase.tsx` | KEEP+COPY |
| 3a | Social Media Management | `/services/clinic-social-media-marketing` | `copy/20-service-clinic-social-media-marketing.md` | `services-detail-data.ts` key `clinic-social-media-marketing` | KEEP+COPY |
| 3b | (child of 3a) Instagram/Facebook | `/services/instagram-facebook-marketing-for-clinics` | `copy/21-service-instagram-facebook.md` | add new key in `services-detail-data.ts` | NEW (template reuse) — see Q3 |
| 3c | Social Media Ads | `/services/meta-ads-for-clinics` | `copy/24-service-meta-ads-for-clinics.md` | key `meta-ads-for-clinics` | KEEP+COPY |
| 3d | Google Ads | `/services/google-ads-for-clinics` | `copy/23-service-google-ads-for-clinics.md` | key `google-ads-for-clinics` | KEEP+COPY |
| 3e | Search Engine Optimization | `/services/medical-seo-geo-aeo` | `copy/26-service-medical-seo-geo-aeo.md` | key `medical-seo-geo-aeo` (square discovery map stays here) | KEEP+COPY |
| 3f | (SEO family) | `/services/chatgpt-ai-advertising-for-clinics` | `copy/25-service-chatgpt-ai-advertising-for-clinics.md` | key exists | KEEP+COPY |
| 3g | (SEO family) | `/services/google-business-profile-for-clinics` | `copy/27-service-google-business-profile-for-clinics.md` | key exists | KEEP+COPY |
| 3h | Web Design & Development | `/services/medical-clinic-healthcare-website-design` | `copy/29-service-medical-clinic-healthcare-website-design.md` | key exists | KEEP+COPY |
| 3i | (brand marketing) | `/services/healthcare-pharmaceutical-brand-marketing` | `copy/28-service-healthcare-pharmaceutical-brand-marketing.md` | key exists | KEEP+COPY |
| 3j | Content Marketing | no dedicated page (no copy tab) | — | — | Homepage "Medical & Healthcare Creative Production" card links to `/portfolio/social-media-marketing`. See Q4 |
| 4 | Industry (overview) | `/clinics` | KEEP+PURGE (no tab) | `src/app/clinics/page.tsx`, `ClinicsOverview.tsx` | KEEP+PURGE |
| 4a–e | Aesthetic, Orthopedic, Dental, Eye, Paediatric | `/clinics/aesthetic-clinic`, `/clinics/orthopedic-clinic`, `/clinics/dental-clinic`, `/clinics/eye-clinic`, `/clinics/paediatric-clinic` | KEEP+PURGE. Related case studies: link the matching anonymised case (see `03` §6) | `clinics-data.ts` | KEEP+PURGE |
| 4f–h | Doctors & Specialists, Medical Groups, New Clinics (practice archetypes) | `/clinics/doctors-specialists`, `/clinics/medical-groups`, `/clinics/new-clinics` | Hero/lead from Homepage §07 "Who We Work With" verbatim; rest KEEP+PURGE | `clinics-data.ts` | KEEP+COPY / PURGE |
| 5 | Our Portfolio (overview) | `/portfolio` | Homepage §09 heading + body + 7 portfolio categories (filters) | reuse `CaseStudiesExplorer.tsx` grid + filter pattern | NEW |
| 5a | Web Design & Development | `/portfolio/web-design-development` | Website tab §06 "Designed Differently. Built Around Each Brand." | reuse grid + `public/images/portfolio/*-full.jpg` (website screenshots) + iKare mockup | NEW |
| 5b | Social Media Marketing | `/portfolio/social-media-marketing` | Clinic Social Media tab §06 "Over 10,000 Creative Assets a Year…" + "Explore by Content Type / by Medical Specialty" filter labels | reuse ClinicalImpact reel player + the 9 brand hover cards (`PORTFOLIO_CASES`) + Drive videos | NEW |
| 6 | Resources (overview) | `/resources` | Homepage §10 "Stay Informed. Stay Ahead." + body | `ResourcesHub.tsx` | KEEP+COPY |
| 6a | Articles / Our Blog | `/resources/[slug]` | Article titles and dek lines verbatim from Homepage §10. Article bodies: KEEP+PURGE, marked draft (see Q8) | `RESOURCES_ARTICLES` | KEEP+PURGE |
| 6b | Case Studies | `/case-studies` + `/case-studies/[slug]` | `copy/40-case-studies.md` (16 cases) | `CaseStudiesExplorer.tsx`, `case-studies/[slug]/page.tsx` (data replaced) | KEEP route, NEW data |
| 7 | Contact Us | `/contact` | Homepage §12 Closing CTA copy + the v2 form (functional labels kept) + contact facts (`03` §7) | `src/app/contact/page.tsx`, `GetStartedSection.tsx` pattern | KEEP+COPY |
| — | Privacy | `/privacy` | KEEP+PURGE | exists | KEEP+PURGE |
| — | Terms of Use | none | No copy exists → **do not create, hide the footer link** (Q9) | — | — |

**Total pages:** 1 home, 1 about, 1 + 9 services, 1 + 8 industry, 1 + 2 portfolio, 1 resources + articles, 1 + 16 case studies, 1 contact. This is a superset of the taxonomy's "7 + 15 = 22". The taxonomy says subpages "can expand if needed", and the copy tabs supply the extra service pages.

## 3. Mega-menu groups

The groups follow the master-doc tab hierarchy.

**Services ▾**
- **Clinic Social Media**:
  - Clinic Social Media Marketing → 3a
  - Instagram & Facebook → 3b
- **Medical Marketing Services**:
  - Google Ads for Clinics → 3d
  - Meta Ads for Clinics → 3c
  - ChatGPT & AI Advertising → 3f
  - Medical SEO, GEO & AEO → 3e
  - Google Business Profile → 3g
- **Brands & Websites**:
  - Healthcare & Pharmaceutical Brand Marketing → 3i
  - Medical Website Design & Development → 3h
- Footer link of the menu: "All services" → `/services`

**Industry ▾**:
- Aesthetic Clinic
- Orthopedic Clinic
- Dental Clinic
- Eye Clinic
- Paediatric Clinic
- second column "Who We Work With":
  - Doctors & Specialists
  - Medical Groups
  - New Clinics

**Our Portfolio ▾**:
- Web Design & Development
- Social Media Marketing
- "All work" → `/portfolio`

**Resources ▾**:
- Articles (`/resources`)
- Case Studies (`/case-studies`)
- 3 featured article links

## 4. Redirects (add to `next.config.ts` → `redirects()`, `permanent: true`)

The old v2 case-study URLs were client-brand pages. They now live as cards on the social media portfolio.

| From | To |
|---|---|
| `/case-studies/ezra-clinic` | `/portfolio/social-media-marketing#ezra-clinic` |
| `/case-studies/illumia-medical` | `/portfolio/social-media-marketing#illumia-medical` |
| `/case-studies/dermally` | `/portfolio/social-media-marketing#dermally` |
| `/case-studies/papilla` | `/portfolio/social-media-marketing#papilla` |
| `/case-studies/redefine-perfection` | `/portfolio/social-media-marketing#redefine-perfection` |
| `/case-studies/the-skincare-clinic` | `/portfolio/social-media-marketing#the-skincare-clinic` |
| `/case-studies/betterlife-clinic` | `/portfolio/social-media-marketing#betterlife-clinic` |
| `/case-studies/stem-cell-first` | `/portfolio/social-media-marketing#stem-cell-first` |
| `/case-studies/msdermatology` | `/portfolio/social-media-marketing#msdermatology` |

The `#<slug>` targets are the **ids of the 9 brand hover cards** on `/portfolio/social-media-marketing`. Brand video groups use `id="work-<brand-slug>"` (`07` §6), so there are no duplicate ids. Make sure no new case-study slug collides with these. In Phase 6, confirm with `curl -sI` that the `Location` header keeps the `#hash`. If Next drops it, redirect to `/portfolio/social-media-marketing?brand=<slug>` instead and scroll to the card on load.

## 5. Homepage CTA targets

| CTA (verbatim) | Target |
|---|---|
| Let's Strategise Your Growth ↗ | `/contact` |
| Explore Our Work | `/portfolio` |
| Watch Our Showreel | opens the existing `VideoModalProvider` with the showreel (see `07` §3) |
| Get to Know Fiture Health ↗ | `/about` |
| Explore Clinic Social Media Marketing ↗ | `/services/clinic-social-media-marketing` |
| Explore Patient Acquisition ↗ | `/services#clinic-patient-acquisition` (anchor on the services overview: a group listing Google Ads, Meta Ads and GBP) — Q4 |
| Explore Healthcare Brand Marketing ↗ | `/services/healthcare-pharmaceutical-brand-marketing` |
| Explore Creative Production ↗ | `/portfolio/social-media-marketing` — Q4 |
| Explore Medical Website Development ↗ | `/services/medical-clinic-healthcare-website-design` |
| Explore Healthcare Search Marketing ↗ | `/services/medical-seo-geo-aeo` |
| Explore Doctor Marketing ↗ | `/clinics/doctors-specialists` |
| Explore Clinic Marketing ↗ | `/clinics` |
| Explore Our Healthcare Marketing Portfolio ↗ | `/portfolio` |
| Explore Our Healthcare Marketing Insights ↗ | `/resources` |
| Speak to Our Team | WhatsApp URL (`SITE_META.whatsappUrl`) |

On service pages:
- `[Explore Our Case Studies]` → `/case-studies`
- `[Explore Our … Portfolio]` → `/portfolio`
- `[Speak to Our Team]` → WhatsApp
- every "Request / Discuss / Get … Strategy Session / Assessment" CTA → `/contact`

The internal-link anchors listed in each tab's `[[SEO/INTERNAL NOTE]]` lines must be implemented as in-text links, 2–3 per page.
