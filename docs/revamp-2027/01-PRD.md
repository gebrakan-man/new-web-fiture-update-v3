# 01 — PRD: Fiture Health Website Revamp 2027 (v3)

| | |
|---|---|
| Product | fiturehealth website (marketing site, Next.js) |
| Baseline | v2 — `../new-web-fiture-update-v2`, live at https://new-web-fiture-update-v2.vercel.app/ |
| Working copy | v3 — this folder |
| Executor | Antigravity agent (Gemini), with Claude Code skills available |
| Source brief | Google Doc "Fiture Health 2027 Website Master Docs" (`1RHTGirHWfUYlBhOtMJEQPu10pvoZXKE16Ef4j_wiaDk`), exported verbatim into `docs/revamp-2027/copy/` |
| Date | 2026-12-07 |

## 1. Problem

The v2 site was approved as a layout and motion system. Its content and finish still have problems:

1. **Copy.** Much of the copy is placeholder or invented. Examples: "PHMC" mentions (an obsolete regulator), "65+ brands", "Est. 2018", the fake 64% / +38% reel metrics, the "Clinic Growth Blueprint" numbers, and partner names nobody confirmed. The client has since written the final copy in the master doc.
2. **Scroll.** The site uses Lenis smooth scrolling, which adds an eased, floaty feel to every scroll. The client wants that easing removed so scrolling feels normal. All other effects stay unchanged, including the hero curtain, the per-card switching and the GSAP animations.
3. **Colour.** Large areas are near-black (`#062830`, `#07191F`, `#0B222A`). The client's 3/12/26 feedback is "Colour theme to not use black, stick to FH's brand color".
4. **Cards.** The cards are flat. The client's visual references ask for soft, layered glassmorphism.
5. **Content.** The site looks unfinished. There is no real client video, there are no real case studies, and the 2027 information architecture (Portfolio, Industry, Resources/Case Studies) is not built yet.

## 2. Goal

Ship a v3 that:
- reads **exactly** like the master doc;
- looks like **the same site** in the client's brand colours with glass cards;
- scrolls **natively**;
- is **full of real client work**.

When the client opens it, they should see their brief, live, with nothing invented.

## 3. Scope (R1–R5)

| ID | Requirement | Acceptance |
|---|---|---|
| R1 | Copy 1:1 from the master doc, following the taxonomy | Every visible string on each route traces to a line in `copy/*.md`, or to the v2 functional UI labels list (`03` §8). Zero banned strings (`09` §1). Homepage render order is fixed in `03` §3 (v2 component order plus 2 inserted blocks). Service pages follow their tab's section order through the template. |
| R2 | Remove the scroll easing only | `lenis` is not in `package.json` and appears nowhere in `src/`. No `.lenis` CSS. Wheel and trackpad scrolling is native (no easing or inertia added by JS). Anchors work with `scroll-margin-top`. **Every other effect behaves exactly as in v2**, including the hero curtain and all "KEEP" items in `04` §5.2. |
| R3 | Brand colours (refs 1–3) | All colours come from tokens in `globals.css @theme`. No black or near-black hex in `src/` (grep in `09` §2 returns nothing). Text contrast meets WCAG AA. |
| R4 | Glassmorphism cards (refs 3–4) | `.glass-card` and its variants are defined once in `globals.css` and applied to the card families listed in `04` §3.4. Glass is never placed on flat white. An `@supports` fallback exists. |
| R5 | Real content | Client videos play inline (self-hosted MP4s with posters). 16 case-study pages are live with verbatim copy, and their disclaimers sit under the numbers wherever the source has them (`03` §6.2). `/portfolio` and its 2 sub-pages are live. The client-logo marquee uses real logos from Drive. No `[[ASSET SLOT]]` text and no `[TO CONFIRM]` text renders. |

## 4. Non-goals

- New layouts, a new section visual language, a new font, new illustrations, 3D or shader scenes.
- Following the layout recommendations inside the master doc ("Website Structure for Designer", grids, "autoplay montage", org charts, custom cursors, split heroes and the like).
- A CMS, a blog engine, i18n, analytics, or a backend for the contact form (keep v2 behaviour).
- Writing new copy. Where copy is missing, keep the purged v2 copy or hide the block (`03` §5).
- Deploying to production or pushing to the v2 git remote. Deployment is the human's call.

## 5. Users (who the site serves)

The audiences are named in the homepage copy §07 and §12:
1. **Doctors and specialists.** They want to set up a practice or build a professional brand.
2. **Clinic owners and healthcare groups.** They want patients, treatment-category growth and better marketing ROI.
3. **Healthcare and pharmaceutical brand teams.** They need B2B (HCP) and B2C marketing within advertising rules.

Journeys and the success path for each are in `02-USER-WORKFLOW.md` §1.

## 6. Success metrics (definition of done)

- [ ] `npm run build` passes. `npm run lint` passes, or reports no new errors compared with v2.
- [ ] Every route in `06-ROUTE-MAP.md` §2 returns 200. Every redirect in §4 returns 308 to the right target.
- [ ] Banned-strings grep: 0 hits. Black-hex grep: 0 hits.
- [ ] Copy audit: for every route, a spot-check of 10 random visible strings shows all 10 present verbatim in the copy files. Zero `[[`, `[TO CONFIRM` or "ASSET SLOT" strings in the built HTML.
- [ ] Each page has exactly 1 `<h1>`.
- [ ] Lighthouse (desktop) on `/`, Accessibility ≥ 95, Performance ≥ 80. Videos must not autoload more than their posters.
- [ ] `prefers-reduced-motion: reduce` disables the reel transitions, GSAP entrances and counters (they show their final state).
- [ ] At 375 / 768 / 1280 / 1536 widths there is no horizontal overflow and no overlapping glass panels.
- [ ] `docs/revamp-2027/PROGRESS.md` lists every phase with pasted check output, and `08-OPEN-QUESTIONS.md` lists every judgement call made.

## 7. Constraints

- **Regulatory.** Singapore HCSA and the Healthcare Services (Advertisement) Regulations 2021 apply:
  - no superlatives;
  - no outcome promises;
  - no patient testimonials;
  - no before/after images.
- **Truthfulness.** Numbers come only from the copy files. Case-study metrics are shown with their disclaimers.
- **Anonymity.** Anonymised case studies must not be linked to a brand through a logo, video or alt text.
- **Performance.** Video is self-hosted, so budget it. Follow the transcode spec in `07` §3. Never `preload="auto"` on more than one video per page.
- **Tooling.** Next 15, React 19, Tailwind v4 and GSAP 3. Node ≥ 22 (Vercel dropped Node 20). Do not upgrade major versions.

## 8. Risks and mitigations

| Risk | Mitigation |
|---|---|
| The agent "improves" copy (LLM drift) | Copy is pasted from files, and the QA spot-check diff in `09` catches drift. |
| Glass is invisible on white, or reads as cheap | Apply glass only over tinted, gradient or photo surfaces (`04` §3.3). Do a taste-skill review. |
| Removing Lenis breaks anchor offsets and route-change resets | Keep the provider file. Replace its internals with native `scrollTo` and `scroll-margin-top` (`04` §5.1). |
| Drive downloads fail (quota, HTML interstitial) | The script retries and logs to `_incoming/_failed.txt`. Re-run later. Hide the slot if the asset is still missing, and log it in `08`. |
| Repo bloats from video weight | Transcode to ≤ ~4 MB each and cap per page (`07` §3). Do not commit `_incoming/`. |
| An anonymised case is accidentally linked to a brand video | Pairing table in `03` §6.4. Only the 5 named brands get media. |
