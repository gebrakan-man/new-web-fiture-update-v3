# 08 — Open questions and decision log

**Rule for the agent:** never stop work to wait on these. Apply the **default** below, keep going, and append any new judgement call at the bottom (same format). The human reviews this file with the client after the build.

| Status legend | |
|---|---|
| DEFAULT APPLIED | The agent implemented the default; the client may overturn it. |
| CLIENT INPUT NEEDED | The default hides or omits something until the client supplies it. |

---

### Q1. What "remove scroll effect" means (DECIDED BY USER)
- **Decision:** remove **only** the Lenis smooth-scroll easing, so scrolling feels normal. Every other effect stays exactly as in v2: the hero sticky curtain, per-card switches, all ScrollTrigger scrubs and pins, entrances, counters and hovers.

### Q2. 5 years or 10 years? (CLIENT INPUT NEEDED)
- **Context:** Homepage copy says "10 Years" / "a decade". Case-study boilerplate for cases 1–6 says "With 5 years of healthcare industry experience…". Case 7 says 10 years.
- **Default:** render each file verbatim (the conflict stays visible). Ask the client which number is right, then update the case-study source doc.

### Q3. Instagram/Facebook page URL (DEFAULT APPLIED)
- **Context:** The tab's own suggested URL conflicts with the flat `/services/<slug>` pattern.
- **Default:** `/services/instagram-facebook-marketing-for-clinics`, listed under Clinic Social Media in the mega-menu.

### Q4. "Content Marketing" and "Clinic Patient Acquisition" have no pages (CLIENT INPUT NEEDED)
- **Context:** The taxonomy lists Content Marketing, and the homepage has a "Clinic Patient Acquisition" card. Neither has a copy tab.
- **Default:**
  - "Explore Creative Production ↗" → `/portfolio/social-media-marketing`.
  - "Explore Patient Acquisition ↗" → `/services#clinic-patient-acquisition`, an anchor on the services overview grouping Google Ads, Meta Ads and Google Business Profile.
- **Client:** supply copy if dedicated pages are wanted.

### Q5. Fourth language (CLIENT INPUT NEEDED)
- **Context:** The Copy Template says "English, Mandarin, Malay, and [TO CONFIRM]". v2 shows "Bahasa Indonesia".
- **Default:** show no language list and no "4 languages" claim anywhere. Remove "Bahasa Indonesia".

### Q6. Client logos not in the supplied logo set (CLIENT INPUT NEEDED)
- **Context:** v2 shows Parkway, Clarion, Stem Cell First and J Medical logos. The Drive `Logo/` folder (30 logos) does not include them.
- **Default:** remove them from the marquee. Confirm permission and supply files if they should appear.

### Q7. Accent red `#DA053E` (DEFAULT APPLIED)
- **Context:** The Copy Template mentions red for CTAs. The client's colour references (images 1–3) contain no red, and the 3/12/26 comment says "stick to FH's brand color".
- **Default:** not used. CTAs use teal and mint.

### Q8. Article bodies (CLIENT INPUT NEEDED)
- **Context:** The homepage [10] gives 3 article titles and dek lines. The Blog / Resources tabs are empty. v2 has bodies for the 3 matching articles.
- **Default:** keep the v2 bodies after the purge, set titles and deks verbatim from [10], and mark them `draft: true` in data. Client to review the bodies.

### Q9. Terms of Use (CLIENT INPUT NEEDED)
- **Context:** The footer copy lists "Privacy Policy | Terms of Use". There is no Terms copy and no v2 page.
- **Default:** show the Privacy link only. Add Terms once copy exists.

### Q10. Case studies 1 and 2 have no title (CLIENT INPUT NEEDED)
- **Default:**
  - Case 1 H1 is its verbatim quoted challenge statement.
  - Case 2 H1 is its verbatim `Clinic Profile` value.
- **Client:** supply short titles.

### Q11. Can anonymised case studies be linked to the brand videos? (CLIENT INPUT NEEDED)
- **Context:** Likely matches are Ezra → women's health (case 6), Betterlife → mental health group (case 10), Cove Ortho → orthopaedic (case 4) and Elevate Dental → dental (case 5). The case-study doc deliberately anonymises them.
- **Default:** no pairing. Those brands' videos appear only in the portfolio, with no results attached.

### Q12. Showreel (CLIENT INPUT NEEDED)
- **Context:** The hero has a "Watch Our Showreel" CTA. There is no showreel file in Drive.
- **Default:** the modal plays a sequence of 4–6 real client clips. Replace it with a showreel file when supplied.

### Q13. "Tan Rui Qi" testimonial and other v2 testimonials (DEFAULT APPLIED)
- **Default:** removed. Only the 3 verified doctor testimonials are kept, per the Copy Template.

### Q14. `[TO CONFIRM]` items from the Copy Template (CLIENT INPUT NEEDED)
- Pricing (SEO cost FAQ), reviewer name, case-study ranking numbers.
- **Default:** none of them are published. The Copy Template is guardrails-only, so these FAQs are not used.
- **Logo permissions:** the 30 logos the client put in the Drive website-material folder **are** used (treated as supplied for the site). Ask for written confirmation, but don't block. Logos not supplied are not used (Q6).

### Q15. Case 10 trailing line (DEFAULT APPLIED)
- **Context:** `Beyond Individual Expertise. Building a Multidisciplinary Mental Health Group.` sits between case 10 and case 11.
- **Default:** render it as case 10's closing pull-line. It could be an alternative title, so the client should confirm.

### Q16. Homepage-only service list vs. taxonomy service list (DEFAULT APPLIED)
- **Context:**
  - The taxonomy has 6 services: Social Media Ads, Social Media Management, SEO, Google Ads, Web Design & Development, Content Marketing.
  - The homepage has 6 different service names.
  - The master doc has 9 service tabs.
- **Default:**
  - Nav and pages follow the tabs (`06` §2–3).
  - The homepage cards and footer follow the homepage copy verbatim.
  - The taxonomy labels map per `06` §2.

### Q17. Homepage section order differs from the brief's numbering (DEFAULT APPLIED)
- **Context:** The brief numbers its sections 01–13, with Who We Are [04] before Services [05], and so on. The approved v2 layout orders its components differently. The instruction is "layout stays".
- **Default:** keep the v2 component order and insert the two missing blocks ([02] after the hero, [10] before the FAQ). The final order is in `03` §3.
- **To change:** reorder `src/app/page.tsx` imports only. No component changes are needed.

### Q18. Case studies with numbers but no disclaimer (CLIENT INPUT NEEDED)
- **Context:** Case 5 (dental: enquiries and cost per enquiry per campaign) and case 10 (mental health group: clicks, CPC, CTR) contain numbers but no "Results are based on…" line. The other cases with numbers do have one.
- **Default:** no invented disclaimer. The numbers render as plain sourced text with no stat tiles. Client to supply disclaimers.

### Q19. Case-study count (DEFAULT APPLIED)
- **Context:** The case-study doc contains **16** cases. An earlier export header said 13. The count was re-checked by "The Challenge" boundaries and title lines (`03` §6.1).
- **Default:** 16 pages.

---

## Decisions added by the agent during the build

### Q20. Primary button WCAG AA contrast choice (DEFAULT APPLIED)
- **Context:** White text on `#07A3B1` yields ~3.05:1 contrast, failing WCAG AA for normal-size button labels (`04-DESIGN-SYSTEM.md` §2.4).
- **Default:** Primary filled buttons and white-text badges use `--color-teal-700` (`#0A7B88`, hover `#08506D`) with `#FFFFFF` text (~5.10:1 contrast, AA pass for all sizes). `--color-primary` (`#07A3B1`) remains active for accents, focus rings, icons, and hover borders.
- **Where:** `src/app/globals.css`, `src/components/layout/XweatherNavbar.tsx`, `src/components/home/InsightsSection.tsx`, `src/components/pages/ServicesShowcase.tsx`

<!-- Append here:
### QNN. <short title> (DEFAULT APPLIED | CLIENT INPUT NEEDED)
- **Context:** …
- **Default:** …
- **Where:** file:line
-->
