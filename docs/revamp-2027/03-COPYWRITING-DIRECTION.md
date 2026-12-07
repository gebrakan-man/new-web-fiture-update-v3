# 03 — Copywriting direction (R1)

**The rule:** copy is pasted, not written. You are a typesetter, not a copywriter.

## 1. How to read a copy file

Each `copy/*.md` file is a verbatim export of one Google Doc tab. Its header explains the tags. In short:

| What you see | What to do |
|---|---|
| **Everything above the first section marker** (`01 /`, `Section 01`, `SECTION 01`; in `22` and `30`, everything above the first `________________`) | **SEO preamble, even when untagged.** This covers keyword bullets, the internal-link table ("Section Location / Contextual Sentences…"), title and meta options, and `H1:` / `Brand headline:` lines. Use it only for metadata, H1 choice and internal links. **Never render it.** |
| Untagged line (after the first section marker) | Publishable copy. Paste it **character for character**: British spelling, capitals, punctuation, curly quotes, `↗`. |
| `[[CTA LABEL]] Primary CTA: Let's Strategise Your Growth ↗` | The button text is `Let's Strategise Your Growth ↗`. Drop the tag, the `Primary CTA:` / `Secondary CTA:` / `Video CTA:` / `CTA:` prefix and any `[ ]` brackets. The target comes from `06-ROUTE-MAP.md` §5. |
| `[[SEO/INTERNAL NOTE — not body copy]] …` | Use it for `metadata.title`, `metadata.description`, the H1 choice and internal-link anchors. **Never render it.** |
| `[[DESIGNER NOTE — not body copy; ignore layout advice]] …` | Never render it. Ignore the layout advice. **Exception:** the lines *after* a designer note such as "Supporting visual statistics:" are real content (stat values, labels, chips). Render those lines in the existing component pattern (stat tiles, chips); do not render the "Supporting visual…" label itself. |
| `[[ASSET SLOT — …]] [Client Logo Slider]` | Put a real asset here (see `07`) or hide the block. Never render the bracket text. |
| `[TO CONFIRM …]` anywhere | Never render it. Hide the element. |
| `________________` | A section divider in the doc. It is not content. |
| `Section 0X — …` / `SECTION 0X — …` / `0X / OUR …` lines | The doc's section labels. **Do not render them as text.** Where v2 shows a small numbered eyebrow (for example `01 / Services`), you may keep that pattern using the section's name in sentence case. |
| "Original Client Reel 1…6" and similar | Asset slots in disguise. Replace them with real videos (`07`). Never render the text. |

**Typography rules that are still "verbatim":**
- Text may be uppercased by CSS (`uppercase`, `tracking`) where v2 already styles eyebrows that way. Keep the source text in its original case in the data files.
- A heading that is two sentences, such as `We Understand Healthcare. We Know Marketing.`, may break onto two lines with `<br className="hidden md:block" />` or an accent `<span>`. Do not drop or add words.
- Bulleted lists stay bulleted. `A / B / C` chip strings may be split on ` / ` or ` | ` into separate chips.
- `fiture health.` in the footer is the wordmark. Use the logo image with `alt="Fiture Health"`.

## 2. Guardrails (they apply to everything, including alt text, meta, aria-labels and JSON-LD)

From `copy/02-copy-template-GUARDRAILS-ONLY.md`:
1. No "#1", "leading", "best", "top" or "guaranteed" **in text you write**: alt text, meta you compose, aria-labels, UI labels, captions. **Verbatim client copy wins over this word list.** The copy files legitimately contain these words in negations or questions, for example "no agency can guarantee a specific Google ranking", "Which social media platforms are best for medical clinics?", "Top 3 on Google Maps", and the testimonial "top quality work". Keep those exactly. The `09` §1 claims grep is a **manual review list**, not a zero-hit gate.
2. No outcome promises.
3. No patient testimonials, and no before/after imagery.
4. **No "PHMC".** The current framework is HCSA plus the Healthcare Services (Advertisement) Regulations 2021 plus the SMC Ethical Code. Mention it only where the copy files mention it.
5. Exactly one H1 per page. Use the tab's `Recommended H1` / `H1:` note when one exists. Otherwise the hero headline is the H1.
6. `[TO CONFIRM]` items are never published.
7. Testimonials: **only these three, verbatim**, from the Copy Template lines 264–270:
   - Dr Jowell Cheng, J Medical
   - Dr Michelle Chia, Medical Director, EZRA Clinic
   - Dr Lynette Lee, The Skincare Clinic

   Copy each quote text exactly as it appears directly above its attribution line. Remove every other testimonial in v2 (for example "Tan Rui Qi").
8. Schema `legalName`: `FITURE HEALTH PTE. LTD.`

## 3. Homepage `/`: final render order and section → component map

Primary source: `copy/10-homepage.md`. **Decision:** the v2 component order stays ("layout stays"). The two missing brief sections are inserted as new blocks built from existing patterns. Brief numbers are given in brackets. This is the **final `src/app/page.tsx` order**:

```
1  XweatherHero               [01] Hero
2  ImpactNumbersSection (NEW) [02] Our Impact in Numbers
3  CustomersMarqueeSection    [03] Our Clients
4  ClinicalImpactSection      Clinic Social Media portfolio reel (copy/20 §06), supports [05]
5  WorkspaceSection           [02.01] Launch → Grow → Scale  +  [05] Our Services  +  wide discovery map
6  SolutionsPipelineSection   [06] The Fiture Health Difference (5 slides)  +  [07] Who We Work With
7  InsightsSection            3 verified testimonials  +  [09] Our Portfolio
8  HowItWorksSection          [08] Our Approach
9  AboutSection               [04] Who We Are
10 InsightsTeaser (NEW)       [10] Healthcare Marketing Insights
11 FaqSection                 [11] FAQ
12 GetStartedSection          [12] Closing CTA
—  GridoraFooter (layout)     [13] Footer
```

The brief's own order is different: [04] comes before [05], and [09] before [10]. Keeping the v2 order is deliberate (`08` Q17). Do not re-sequence the components.

| # | Component | Brief section | What changes |
|---|---|---|---|
| 1 | `XweatherHero` | [01] Hero | Eyebrow `SINGAPORE'S SPECIALISED HEALTHCARE MARKETING AGENCY`. **H1** `Medical Marketing for Doctors, Clinics & Healthcare Brands.` Subhead `We Understand Healthcare. We Know Marketing.` Then the body paragraph and 3 CTAs: primary, secondary (`Explore Our Work`) and video (`Watch Our Showreel`). Keep the sticky curtain effect exactly as in v2. |
| 2 | **NEW** `ImpactNumbersSection` (reuse the `InsightsSection` stat-tile pattern + `AnimatedCounter`) | [02] Impact numbers | H2 `A Decade of Healthcare Marketing. Driven by Business Growth.` 4 tiles: `10 Years` / `Healthcare Industry Experience`, `100+` / `Healthcare Brands Worked With`, `50,000+` / `Patient Enquiries Generated`, `90%` / `Client Retention Rate`. Then the paragraph and the tagline `Beyond Content. Beyond Engagement. Focused on Growth.` |
| 3 | `CustomersMarqueeSection` | [03] Our Clients | H2 `Trusted by Doctors, Clinics & Healthcare Brands.` plus the body line. The marquee uses real logos from `07` §4. |
| 4 | `ClinicalImpactSection` (sticky reel, per-card switch) | Copy from `copy/20-…` §06 | Heading `Over 10,000 Creative Assets a Year. Never the Same Story Twice.` plus its paragraph. Reel cards are real client videos (`07` §3), labelled with the **content-type chips** `Doctor Branding / Medical Education / Creative Reels / Medical Animation & AI / Clinic Branding / Paid Advertising`. The video plays **inline on the right** without a pop-up. Keep the pop-up only behind the `Read brief` button (client comment). Remove "64%", "+38%" and "Avg. Watch". **Do not invent captions.** A card shows only its brand name (folder name from `07` §2.1) and one content-type chip. It never shows a result or metric. All Drive brands are allowed here (`§6.4`). |
| 5 | `WorkspaceSection` (tabs) | [02.01] Launch → Grow → Scale, then [05] Services | Reuse the **tab group** for Launch / Grow / Scale. Tab labels `01 — LAUNCH`, `02 — GROW`, `03 — SCALE`. Each panel holds its headline (`Build Your Presence.` …), its 3-item audience list and its paragraph. Section heading `Your Marketing Partner at Every Stage of Growth.`, with eyebrow `100+ Healthcare Brands` and kicker `LAUNCH → GROW → SCALE`. Closing lines `One Marketing Partner. Every Stage of Your Growth.` and `Fit for the Future of Healthcare Marketing.` **Delete** the invented "Clinic Growth Blueprint", "8–12 films", "24 pages", "38%" and every other number not in the copy file. Then [05] Services: H2 `Everything Your Healthcare Brand Needs to Grow.`, the intro, and **6 service cards** (title / italic tagline / body / CTA) in the existing card grid. The **wide `PatientDiscoveryMap`** stays directly under the services cards (client comment 3/12/26). |
| 6 | `SolutionsPipelineSection` (horizontal stage cards + its "Who we work with" part) | [06] The Fiture Health Difference, then [07] Who We Work With | [06]: H2 `We Don't Just Market Healthcare. We Understand the Business of Healthcare.` **5 stage cards**, one per slider (01–05). Each card has the `SLIDER 0X / …` name as eyebrow text in sentence case (`Healthcare Industry Expertise`, …), the headline, all paragraphs, and the supporting stats or steps as small tiles or chips. Increase the section's scroll height for 5 cards. Keep the horizontal per-card motion: it is the per-card switching effect, and it **stays**. [07]: replace the section's existing "Who we work with" content with H2 `Different Healthcare Businesses. Different Growth Strategies.`, the intro, and 3 cards (`Doctors & Specialists`, `Medical Clinics & Healthcare Groups`, `Healthcare & Pharmaceutical Brands`), each with tagline, question, body and CTA. |
| 7 | `InsightsSection` | Testimonials, then [09] Portfolio | Testimonials: the 3 verified quotes only. Then [09]: H2 `Real Healthcare Brands. Real Marketing Challenges. Strategic Solutions.`, 2 paragraphs, and the **7 portfolio categories** as filter chips or card labels. Cards link to real portfolio items. CTA `Explore Our Healthcare Marketing Portfolio ↗`. |
| 8 | `HowItWorksSection` (progress spine) | [08] Our Approach | H2 `Your Business Objectives Come Before Your Content Calendar.` Intro line, then the **5 questions** as a list, the **4 steps** on the spine (`01. Discover & Analyse` …), and the closing line `Because Your Marketing Should Evolve With Your Business.` **Delete** the invented "Human in the loop / Three core pillars, one clinical team." block, including any storyboard or approval simulation. Keep the spine. |
| 9 | `AboutSection` | [04] Who We Are | H2 `Healthcare Is Not Just Another Industry We Market.` plus `It's Our Specialisation.` Then all paragraphs, the tagline `Medical Understanding. Creative Intelligence. Business Strategy.` and CTA `Get to Know Fiture Health ↗`. **Delete** PHMC, 65+, Est. 2018, Novo Nordisk, Neauvia, Cheryl Tay and Audy. Keep `team.webp` / `team-studio.png` imagery. |
| 10 | **NEW** `InsightsTeaser` (reuse the `ResourcesHub` card pattern) | [10] Insights | H2 `Stay Informed. Stay Ahead.` plus the paragraph. 3 article cards (title plus dek line, verbatim) linking to the 3 `/resources/[slug]` articles (`06` §2 row 6a). CTA `Explore Our Healthcare Marketing Insights ↗`. |
| 11 | `FaqSection` | [11] FAQ | H2 `Frequently Asked Questions`. **8 Q&As verbatim.** v2's last answer added "HCSA". Replace it with the exact copy-file answer. Add FAQPage JSON-LD from the same strings. |
| 12 | `GetStartedSection` | [12] Closing CTA | H2 `Your Expertise Is Healthcare. Ours Is Healthcare Marketing.` plus 2 paragraphs, CTAs `Let's Strategise Your Growth ↗` / `Speak to Our Team`, then `Ready for the Future? Meet Fiture Health.` and `Fit for the Future of Healthcare Marketing.` Keep the v2 form. |
| — | `GridoraFooter` | [13] Footer | Wordmark (logo), tagline, description paragraph, 3 link columns (`Our Services`, `Who We Work With`, `Discover Fiture Health`) with exactly the listed items, `Connect With Us` socials, `Privacy Policy` (no `Terms of Use` link: there is no page, see `08` Q9), and `© Fiture Health. All Rights Reserved.` Add the contact facts in §7. Footer link targets: services → `06` §5 targets; "Who We Work With" items → `/clinics/doctors-specialists`, `/clinics/aesthetic-clinic`, `/clinics/dental-clinic`, `/clinics/medical-groups`, `/services/healthcare-pharmaceutical-brand-marketing` (×2: Pharmaceutical Brands and Medical Technology Brands). |

**SEO for `/`:**
- `metadata.title`: `Healthcare & Medical Clinic Marketing Agency Singapore | Fiture Health` (this is the "SEO Title:" line).
- `metadata.description`: `Singapore Healthcare & Medical Clinic Marketing Agency specialising in Social Media, Meta Ads, Google Ads, SEO, GEO and doctor-led content to grow your Clinic.`

**In-text internal links (homepage):**
- "100+ medical and healthcare brands" in [04] → `/portfolio`.
- "doctor marketing and personal branding" in [07] → `/clinics/doctors-specialists`. Only link the phrase if it appears verbatim; otherwise link the card CTA.
- Optionally, "search optimisation" in the Patient Acquisition card → `/services/medical-seo-geo-aeo`.

## 4. Service pages: tab section → `ServiceDetailPageData`

Every service tab has 8 sections with the same roles. Map them by **role**, not by title:

| Tab section role | Template field | Notes |
|---|---|---|
| SEO notes (top of tab) | `metaTitle`, `metaDescription` | Use the tab's "SEO Title"/"Title" and "Meta description" lines verbatim. If there are several options, take the first. |
| `Recommended H1` note | H1 | Otherwise the hero headline. |
| 01 Hero | `eyebrow`, `heroHeadline`, `heroSubheadline`, `heroBody`, `primaryCta`, `secondaryCta` | Hero chips or bullets → `highlightsBar`. |
| 02 Opportunity / Experience / Difference / Performance & Proven Results / Shift in Behaviour / Why Fiture Health | `opportunity` (heading, intro[], cards[], closingLine). Verified numbers go to `featuredStats` | Meta Ads §02 stats are verified figures; keep them with their disclaimer line. |
| 03 Strategy / Launch-Grow-Scale / Landscape / B2B & B2C / Maps ranking | `processSteps`, or `landscapeNotice` for the ChatGPT tab §03 | |
| 04 Services / Capabilities | `capabilities` | |
| 05 Who We Work With | `whoWeWorkWith` | |
| 06 Performance / Portfolio / Case Studies | `performance` plus a portfolio strip (real videos or screenshots) and CTA → `/case-studies` | |
| 07 FAQ | `faqHeading`, `faqs` | Verbatim. Also feed FAQPage JSON-LD. |
| 08 Final CTA | `finalCta` | |

**If a tab has more blocks than the template fields can hold**, add an optional generic field:

```ts
extraSections?: { afterField: keyof ServiceDetailPageData; eyebrow?: string; heading: string; paragraphs?: string[]; items?: ServiceDetailSectionItem[]; steps?: {number:string;title:string;description:string}[]; ctaLabel?: string; ctaHref?: string }[]
```

Render it with **existing** card or step components from `ServiceDetailPageTemplate.tsx`. Example: Website tab §07 "Opening a Clinic Soon?" has 6 steps plus a CTA. **Never drop copy because the template lacks a slot.**

**Remove from v2 service data:**
- `showcaseClient` / `showcaseCaption` strings that aren't in the tab;
- any metric not in the tab or the case studies;
- the "450+" and "50+" claims (services/page.tsx).

**Tab-specific notes:**
- `20` Clinic Social Media, §06 portfolio:
  - The "Explore by Content Type" and "Explore by Medical Specialty" lines are filter chips.
  - The six "Explore Our Work Across Medical Specialties" title/specialty pairs (`VIDASKIN Medical Aesthetic Clinic Skin Laser at Orchard Road` / `Aesthetic Medicine`, `Our Doctors | SmileBay Signature` / `Dentistry`, `Dr Madeleine Tan | Thomson Medical`, `Is It an ACL or MCL Tear?…`, `Ministry of Health | Ministry of Health`, `Physiotherapy Clinic Singapore | Sports & Physio Specialist`) are **asset slots**. They look like pasted link titles of external videos, not client work. **Do not render these titles.** Fill that grid with real Drive videos labelled by brand name plus a specialty chip, using only specialties from the "Explore by Medical Specialty" list. The heading `Explore Our Work Across Medical Specialties` stays.
  - The "Recommended case study metrics" block is a designer note. Do not render it.
- `21` Instagram/Facebook: a child page of `20`. Route `/services/instagram-facebook-marketing-for-clinics` (`08` Q3).
- `22` Medical Marketing Services: this is the `/services` overview hero and its **2 audience tabs** (reuse `LiquidTabGroup`), followed by the 6 homepage [05] service cards as the directory. Section anchor `id="clinic-patient-acquisition"` on the Patient Acquisition card.
- `25` ChatGPT/AI: §03 "Current AI advertising landscape" → `landscapeNotice`. Keep its date or "updated" line verbatim. Do not add availability claims.
- `26` SEO/GEO/AEO: `showSquareDiscoveryMap: true`. The square platform-hub image or component stays here.
- `29` Website: §06 portfolio → real website screenshots (`public/images/portfolio/*-full.jpg`) plus the iKare case link.

## 5. Pages with no copy tab

Applies to Industry pages, About remainder, Privacy, Contact form labels, and article bodies:
1. Keep the v2 copy, **after** running the purge list (`09` §1).
2. Where a homepage line covers the same idea, prefer the homepage line verbatim. Examples: the About hero uses [04] Who We Are, and the Industry overview intro uses [07].
3. Remove any number or name that isn't in the copy files: years, counts, partners, team names and percentages.
4. Article bodies (`/resources/[slug]`): keep the v2 bodies, purge them, set the H1 and dek to the homepage [10] titles verbatim, and add `draft: true` in data. Render the bodies normally (`08` Q8).
5. Empty doc tabs (`copy/31-EMPTY-TABS.md`: Healthcare Resources, Blog, Medical Resources, Contact Us) mean "no new copy". Follow rules 1–4.

## 6. Case studies (`/case-studies/[slug]`), R5

Source: `copy/40-case-studies.md`, 16 cases, verbatim.

### 6.1 Boundaries and slugs

Line numbers refer to `copy/40-case-studies.md`.

| # | Lines | H1 (title line) | Slug | Industry filter | Named? |
|---|---|---|---|---|---|
| 1 | 16–54 | *no title in doc*: H1 = the verbatim quoted challenge line 18 without its quote marks (`Building a distinctive aesthetic clinic brand to capture Singapore's financial district professionals and drive sustainable patient acquisition.`); log `08` Q10 | `new-aesthetic-clinic-financial-district` | Aesthetic | anon |
| 2 | 56–93 | *no title*: H1 = `Aesthetic Clinic (Established for 1 Year)`, verbatim from its `Clinic Profile` line (Q10) | `solo-doctor-aesthetic-clinic-brand-building` | Aesthetic | anon |
| 3 | 95–124 | `Scaling Patient Enquiries Through Cost-Efficient Advertising.` | `aesthetic-clinic-cost-efficient-meta-ads` | Aesthetic | anon |
| 4 | 126–176 | `Building Awareness. Creating a Community for Orthopaedic Health in Singapore.` | `orthopaedic-clinic-community-awareness` | Orthopaedic | anon |
| 5 | 178–250 | `From Brand Repositioning to Patient Acquisition: Supporting a Growing Dental Practice` (eyebrow `Case Study: Dental Clinic Marketing & Lead Generation`) | `dental-clinic-brand-repositioning-lead-generation` | Dental | anon |
| 6 | 252–301 | `Building a Voice for Women's Health in Singapore.` | `womens-health-clinic-social-media` | Specialist | anon |
| 7 | 303–373 | `From Limited Digital Presence to Measurable Healthcare Marketing Growth.` | `multi-location-gp-group-google-ads` | GP | anon |
| 8 | 375–422 | `Building a Community Around a Family-Focused GP Clinic.` | `family-gp-clinic-bidadari-launch` | Paediatric / GP | anon |
| 9 | 424–477 | `Establishing Digital Visibility for a Newly Launched Dermatology Clinic.` | `new-dermatology-clinic-google-ads` | Dermatology | anon |
| 10 | 479–516 | `Beyond Psychiatry. A Multidisciplinary Approach to Mental Health.` (line 516 `Beyond Individual Expertise. …` renders as the closing pull-line) | `multidisciplinary-mental-health-group` | Mental health | anon |
| 11 | 517–568 | `Connecting Mental Health Services with the People Searching for Them.` | `independent-psychiatry-clinic-google-ads` | Mental health | anon |
| 12 | 570–641 | `Bringing Rehabilitation Technology Closer to the Community.` | `kj-therapy-robotic-rehabilitation` | Allied health | **KJ Therapy** |
| 13 | 643–676 | `Making Homecare More Accessible. Connecting Families to the Right Care.` | `ikare-homecare-website-revamp` | Homecare / Website | **Ikare** (spelled `Ikare` in body copy; keep that spelling in text) |
| 14 | 678–732 | `Science-Backed Skincare. Building a Brand Beyond Beauty.` | `crystal-tomato-science-backed-skincare` | Healthcare brand | **Crystal Tomato®** |
| 15 | 734–803 | `From Collagen Science to Regional Brand Recognition.` | `linerase-regional-medical-aesthetics` | Pharma / Med-aesthetics brand | **Linerase** |
| 16 | 805–876 | `From Gut Health Science to Everyday Consumer Awareness.` | `visiopro-gut-health-brand-transition` | Healthcare brand | **VisioPro®** |

Verify each boundary before you slice. A case starts at its title line, or at its first `Clinic Profile` / `Services` line when it has no title. It ends before the next case's title. If a boundary looks wrong, fix it, and note the fix in `PROGRESS.md`.

### 6.2 Page structure

Reuse the existing `case-studies/[slug]/page.tsx` layout.
1. Hero: H1, plus profile lines (`Clinic Profile`, `Services`, `Market Focus`, `Target Audience`, `Clinical Focus`, `Partnership`) as a meta list.
2. `The Challenge` (or `Background` then `The Challenge`).
3. `Our Strategy` / `Our Approach`, with bullets. The text before ` - ` or ` – ` becomes the bold lead-in.
4. Results: numeric lines become **stat tiles**, using the exact number and label wording.
5. The **disclaimer line** (begins "Results based…", "Results are based…" or "Social media performance is based…"), *italic, small, directly under the results*. Never move it away from its numbers.
   - **Cases with numbers and a disclaimer** (1, 2, 3, 4, 6, 7, 9, 11, 13): stat tiles plus the disclaimer, mandatory.
   - **Cases with numbers but no disclaimer in the source** (5 dental: 117 / 362 / 405 enquiries and $15.81 / $28.48 / $9.14; 10 mental health: 27,281 clicks, $0.75, $0.53, 3.09%, 4.81%, 3): **never write a disclaimer yourself.** Render the numbers **exactly where and how the source places them**, as plain text lines inside their section with no stat tiles, no counters and no highlight styling. Log it in `08` Q18.
   - **Cases with no numbers** (8, 12, 14, 15, 16): no results block. Do not create one.
6. Closing paragraphs, FAQs (if the case has any) and the boilerplate block (`Fiture Health is a specialised…`).
7. CTA. The line `Looking for a medical clinic marketing agency…? Speak to Fiture Health.` becomes the CTA band, and `Speak to Fiture Health` links to `/contact`.

### 6.3 Boilerplate conflict

Cases 1–6 say "With **5 years** of healthcare industry experience". Case 7 and the homepage say **10 years** / "a decade". **Render the copy verbatim** (5 stays 5). Log it as `08` Q2 so the client can unify it. Do **not** silently edit it.

### 6.4 Media pairing (anonymity rule)

- **Named cases 12–16:** you may show that brand's logo, screenshots and videos from its Drive folder (`07` §2): `KJ Therapy/`, `iKare/`, `Crystal Tomato/`, `Linerase/`, `VisioPro/`.
- **Anonymous cases 1–11:** **no** logo, video, screenshot, brand colour or alt text that could identify the clinic. Possible matches exist (Ezra → women's health, Betterlife → mental health group, Cove Ortho → orthopaedic, Elevate Dental → dental), but they are **unconfirmed**. Do not use them inside these cases (`08` Q11). Use neutral visuals: a v2 stock-style clinic image already in `public/images/clinics/`, or a tinted glass panel with the specialty name.
- **Portfolio and reels (one rule everywhere):** every Drive brand's videos may appear on the homepage reel, `/portfolio/social-media-marketing` and service-page portfolio strips. That includes ARTE, Astria, Cove Medispa, Elixir, Eu Yan Sang, Eu Yan Sang TCM, FDC, J Medical, Mirae, The Hera Clinic, The Skincare Clinic, Ultimed, Ezra Clinic, Betterlife, Cove Ortho, Elevate Dental and the 5 named brands. Each is labelled **only** with the brand name and a content-type chip. **Never** attach a result, a metric or a link to an anonymous case. Anonymity applies to case-study pages and case-study cards only.

### 6.5 Listing page `/case-studies`

- Reuse `CaseStudiesExplorer`. Filters are the industry values above.
- Card content: the H1, the first stat tile, and its disclaimer as a tooltip or small text.
- There is no copy tab for the listing intro. Use homepage [09] paragraph 1 verbatim (`Behind every campaign is a business objective, a marketing challenge and a story worth communicating.`).

## 7. Contact facts (use everywhere: footer, contact page, JSON-LD)

- Address: **62 Ubi Rd 1, #02-01 Oxley Bizhub 2, Singapore 408734** (client comment 3/12/26 overrides the Copy Template's `[TO CONFIRM]`)
- Phone: +65 9817 8036
- Email: marketing@thefiture.co
- Legal name: FITURE HEALTH PTE. LTD.
- Socials: keep the v2 `SITE_META` URLs (Instagram, Facebook, LinkedIn, YouTube)
- **Do not render** "Content in 4 languages" or any language list. The 4th language is `[TO CONFIRM]` (`08` Q5). Remove "Bahasa Indonesia" from `site-data.ts` and `clinics-data.ts`.

## 8. Functional UI labels you may keep from v2 (not in the copy files)

Form field labels and placeholders, validation messages, "Read brief", "Close", "Play video", "Pause", "Next", "Previous", "Menu", "Back to top", the filter label "All", breadcrumbs, "Related case studies", "Share", and the 404 text. Keep them short and neutral, with no claims.

## 9. Final check before you commit copy

- [ ] Running `grep -c` on a few long sentences from each copy file shows they appear in `src/`.
- [ ] No sentence in `src/` (outside §8 labels) is missing from the copy files. Spot-check 10 per route (`09` §3).
- [ ] British spellings are intact (`optimise`, `organisation`, `paediatric`, `specialise`, `centre`).
- [ ] The `↗` characters are kept on every CTA that has one.
