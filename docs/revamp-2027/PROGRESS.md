# PROGRESS — Fiture Health revamp 2027 (v3)

| Phase | Status | Commit | Notes |
|---|---|---|---|
| 0 Baseline | DONE | 52e464c | Copied v2 baseline, branch `revamp-2027`, Node 26.9, build green, 6 before screenshots saved |
| 1 Remove scroll effect (R2) | DONE | 95c2390 | Removed Lenis package, provider loop, and CSS; native scroll + `[id]` scroll-margin-top active |
| 2 Colour (R3) | DONE | e8dfc22 | FH brand teal palette tokens, gradients, AA button contrast (`#0A7B88`), WebGL teal shaders, 0 near-black colours |
| 3 Glass (R4) | DONE | 4754473 | `.glass-card`, `.glass-card--teal`, `.glass-chip`, `.glass-card--interactive`, portfolio hover spec applied over tinted/gradient/media surfaces |
| 4 Copy 1:1 (R1) | DONE | 358dc00 | Verbatim copy from `docs/revamp-2027/copy/*.md` across home, services (9 slugs incl. IG/FB), clinics, resources, about, contact, nav |
| 5 Assets & case studies (R5) | DONE | 76b43f2 | 129/129 Drive files fetched, 59 MP4s (145M total, all <=4MB), 30 logos, 9 hover cards verbatim, 16 verbatim case studies, self-hosted reel & showreel |
| 6 IA, nav, redirects, SEO | DONE | 6868308 | Portfolio hub + web/social subpages, 9 permanent 308 redirects (hash preserved), 47-route sitemap, robots.txt, 0 broken links, h1=1 across all 47 routes |
| 7 QA & polish | DONE | pending | Full `09-QA-CHECKLIST.md` §1-§9 pass, 10 after screenshots, 4x Lighthouse 100/100, 0 console/404/overflow errors, polish fixes applied |

## Phase 0 — Baseline
**Plan**
- [x] Copy v2 baseline into v3 with `rsync --ignore-existing` (preserving brief files)
- [x] Create git branch `revamp-2027`, rename `origin` to `v2-origin`, add `_incoming/` to `.gitignore`
- [x] Verify Node >= 22 (`v26.9.0`), add `"engines": {"node": ">=22"}` to `package.json`
- [x] Run `npm install` and `npm run build`
- [x] Capture "before" screenshots of `/`, `/services/meta-ads-for-clinics`, `/case-studies` at 1440 and 390 into `docs/revamp-2027/screens/before-*.png`
- [x] Commit baseline

**Checks (pasted output)**
```text
node -v: v26.9.0
npm run build:
 ✓ Compiled successfully in 2.5s
 ✓ Linting and checking validity of types
 ✓ Collecting page data
 ✓ Generating static pages (40/40)

Before screenshots:
408K docs/revamp-2027/screens/before-case-studies-1440.png
140K docs/revamp-2027/screens/before-case-studies-390.png
887K docs/revamp-2027/screens/before-home-1440.png
258K docs/revamp-2027/screens/before-home-390.png
613K docs/revamp-2027/screens/before-meta-ads-1440.png
239K docs/revamp-2027/screens/before-meta-ads-390.png
```

**Decisions / deviations**
- No `untitled folder` existed in v3 root.

## Phase 1 — Remove scroll effect (R2)
**Plan**
- [x] Remove Lenis from `src/components/providers/SmoothScrollProvider.tsx` while keeping route-change scroll-to-top and native hash `scrollIntoView`
- [x] Delete Lenis CSS and `html { scroll-behavior: smooth }` from `src/app/globals.css`; add `[id] { scroll-margin-top: calc(var(--header-height) + 16px); }`
- [x] Run `npm uninstall lenis`
- [x] Keep all other v2 motion untouched (hero sticky curtain, reel switch, horizontal stage track, tabs, spine, counters, entrances, hovers)
- [x] Verify grep, `npm ls lenis`, and `npm run build`

**Checks (pasted output)**
```text
npm ls lenis:
fiture-health-new@1.0.0 /Users/callmeeyoungg/claude-code/Fiture-Healh-Project/new-web-fiture-update-v3
└── (empty)

grep -rni "lenis" src/ package.json:
OK: no lenis

npm run build:
Generating static pages (40/40) — exit code 0
```

**Decisions / deviations**
- None of the GSAP ScrollTrigger components used `ScrollTrigger.scrollerProxy` or `lenis.on('scroll', ...)`; all ScrollTriggers already run directly against native window scroll.

## Phase 2 — Colour (R3)
**Plan**
- [x] Add brand teal palette tokens (`--color-teal-950` through `--color-ice-50`) and gradients (`--grad-hero`, `--grad-ice`, `--grad-mint-sky`) in `src/app/globals.css`
- [x] Sweep all dark/black hexes (`#062830`, `#07191F`, `#0B222A`, `#0B252E`, `#0F2F39`, `#064E59`, `#3F3F3F`, `#000`, `bg-black`) to brand teal tokens across 27 files
- [x] Update WebGL shaders in `StarfieldAtmosphereCanvas.tsx` and `LiveGradientCanvas.tsx` to `#053A42` -> `#074852` base with `#9BDFDF` / `#E5FFFF` glow and particles
- [x] Fix primary button contrast (`#0A7B88` white text, WCAG AA >= 5.1:1); logged as Q20
- [x] Verify both `09` §2 checks and `npm run build`

**Checks (pasted output)**
```text
09 §2 grep: 0 hits
09 §2 luminance sweep: OK no near-black colours
npm run build: exit 0 (40/40 static pages)
```

**Decisions / deviations**
- Applied `#0A7B88` (`teal-700`) with white text for primary buttons (Q20).

## Phase 3 — Glass (R4)
**Plan**
- [x] Add `.glass-card`, `.glass-card--teal`, `.glass-chip`, `.glass-card--interactive`, `.portfolio-hover-overlay`, `.portfolio-hover-plate`, mobile 12px blur, `@supports`, and `prefers-reduced-transparency` rules in `src/app/globals.css`
- [x] Apply glass utilities over tinted (`--grad-ice`, `--grad-mint-sky`, `--grad-hero`, soft blobs) or photo/video surfaces across `WorkspaceSection`, `ClinicalImpactSection`, `SolutionsPipelineSection`, `InsightsSection`, `HowItWorksSection`, `AboutSection`, `GetStartedSection`, `PatientDiscoveryMap`, `XweatherNavbar`, `ServiceDetailPageTemplate`, `ClinicDetailPageTemplate`
- [x] Ensure no glass on flat white, no nested glass inside glass, consistent 24px/16px/full radii, equal-height card rows
- [x] Verify `npm run build`

**Checks (pasted output)**
```text
npm run build: exit 0 (40/40 static pages)
09 §2 colour check: 0 hits, OK no near-black colours
```

**Decisions / deviations**
- `GetStartedSection` form card uses `glass-card bg-white/85` over `--grad-hero` to preserve frosted depth while keeping form input labels > 10:1 WCAG AAA contrast.

## Phase 4 — Copy 1:1 (R1)
**Plan**
- [x] Homepage 12-section verbatim copy from `copy/10-homepage.md` + 3 verified testimonials from `copy/02` + 3-column footer + Organization/MedicalBusiness JSON-LD (`af44e4f`)
- [x] `/services` + 9 `/services/[slug]` pages verbatim from `copy/20`–`copy/29` (including new `instagram-facebook-marketing-for-clinics`) + FAQPage & BreadcrumbList JSON-LD (`3a00e63`)
- [x] Purged invented claims/languages (`Bahasa`, `PHMC`, `~40`, `Parkway`/`Clarion`/`StemCellFirst` logos, fake testimonials) from `about`, `contact`, `clinics`, `resources`, `site-data`
- [x] Updated `XweatherNavbar.tsx` to exact `06-ROUTE-MAP.md` §1 & §3 taxonomy (`About Us`, `Services`, `Industry`, `Our Portfolio`, `Resources`, `Contact Us`, `Let's Strategise Your Growth ↗`, WhatsApp)
- [x] Added Article + BreadcrumbList JSON-LD on `/resources/[slug]`
- [x] Ran `copy-audit.mjs`, banned-string grep, marker grep, H1 audit, and `npm run build`

**Checks (pasted output)**
```text
copy-audit.mjs (11 routes):
  / -> 209/215 (6 split chips/counters/inline-link punctuation + Q9 hidden Terms of Use)
  /services + 9 /services/[slug] -> 0 real missing copy lines (only split chips / forbidden asset-slot lines)

Banned-strings grep:
  0 unverified hits (only 4 verbatim client lines: Dr Jowell Cheng "J Medical" testimonial from copy/02, plus 3 "cannot be guaranteed" compliance disclaimers from copy/25 & copy/26)

Markers grep: OK: 0 marker hits
Colour check: OK: 0 black hits
H1 check: all 39 non-case-studies prerendered pages have h1=1 (/case-studies is replaced in Phase 5)
npm run build: exit 0 (40/40 static pages)
```

**Decisions / deviations**
- Retained `J Medical` solely in Dr Jowell Cheng's verbatim testimonial attribution from `copy/02` line 266; removed from logo bar and `AUDIENCE_PROFILES` per Q6.

## Phase 5 — Assets, Videos, Logos, 16 Case Studies (R5)
**Plan**
- [x] Fetch all non-PSD client assets from `drive-manifest.tsv` into git-ignored `_incoming/` (129/129 ok, 0 fails, all MP4s verified ISO Media)
- [x] Transcode 59 Drive MP4s (max 3 per brand, <=720px, H.264, `-an`, faststart, trimmed >45s to 30s) + 59 poster JPGs into `public/videos/work/<brand-slug>/`; total 145M (all <= 4MB)
- [x] Process 13 CaseStudies screenshots into `public/images/work/<brand-slug>/NN.webp`
- [x] Process exact 30 client logos from `07` §4 into `public/images/logos/<slug>.png` (96px @2x) and replace `VERIFIED_CLIENTS` (monochrome idle, full colour hover, reduced-motion static grid)
- [x] Extract verbatim hover text from `00_Case study - Hover Text Info.pdf`, process 9 hover card images into `public/images/portfolio/cases/<slug>.webp`, update `PORTFOLIO_CASES`
- [x] Process Drive brand logos (`fiture-health-logo.webp`, `fiture-health-logo-stacked.png`) and platform-hub fallbacks (`platform-hub-wide.webp`, `platform-hub-square.webp`) into `PatientDiscoveryMap.tsx`
- [x] Generate verbatim `src/data/case-studies-data.ts` (16 cases, 0 missing lines from `copy/40-case-studies.md`), `src/data/media-manifest.ts`, `src/data/portfolio-data.ts`, and `scripts/check-data.mjs`
- [x] Upgrade `CaseStudiesExplorer.tsx`, `/case-studies/[slug]/page.tsx` (with `CreativeWork`, `BreadcrumbList`, `FAQPage` JSON-LD, strict anonymity on 1–11, verbatim disclaimers directly under stat tiles, Q18 plain text on 5 & 10)
- [x] Upgrade `ClinicalImpactSection.tsx` (6 self-hosted Drive clips from 6 brands, IntersectionObserver autoplay, reduced-motion pause, keyboard play/pause/mute), `VideoModalProvider.tsx` (6-clip showreel sequence per Q12), `ServiceDetailPageTemplate.tsx` portfolio strips

**Checks (pasted output)**
```text
Drive fetch: DONE ok=129 fail=0; OK: all MP4s are valid ISO Media; OK: no _failed.txt
Video budget: 145M public/videos/work (0 clips > 4MB)
Trimmed clips (>45s -> 30s): astria/01, astria/03, arte/01-03, cove-medispa/02-03, cove-ortho/01, elevate-dental/01-03, elixir/02-03, eu-yan-sang/01-03, eu-yan-sang-tcm/01,03, fdc/03, ikare/02-03, j-medical/02-03, linerase/03, mirae/01-03, the-hera-clinic/01-02, the-skincare-clinic/01, ultimed/01
scripts/check-data.mjs: OK: check-data passed (16 cases, all disclaimers verbatim, anonymity intact)
npm run build: exit 0 (49/49 static pages)
H1 audit: OK: all 44 prerendered HTML files have h1=1
```

**Decisions / deviations**
- Used the exact 30 client logos listed in `07-ASSETS-MANIFEST.md` §4 (excluding `StemCellFirst` and files 29–37 not listed in §4).
- Re-encoded the 6 largest MP4s at `-crf 29 -maxrate 1000k` to bring total `public/videos/work` from 151M to 145M (safely under the 150M budget).

## Phase 6 — IA, Portfolio Routes, Redirects, SEO
**Plan**
- [x] Create `/portfolio`, `/portfolio/web-design-development`, `/portfolio/social-media-marketing` (`PortfolioSocialShowcase.tsx` with 9 hover cards using old slugs as `id`, 21 Drive brand video groups with `id="work-<slug>"`, Content Type & Specialty filters)
- [x] Configure 9 permanent 308 redirects in `next.config.ts` (`/case-studies/<old-9-slugs>` -> `/portfolio/social-media-marketing#<slug>`)
- [x] Create `src/app/sitemap.ts` (47 URLs) and `src/app/robots.ts`
- [x] Verify metadata, canonical, openGraph, and JSON-LD (`Organization`/`MedicalBusiness`, `FAQPage`, `BreadcrumbList`, `Article`, `CreativeWork`)
- [x] Run full `09` §4 checks (build, HTTP 200 on all 47 routes, HTTP 308 on all 9 redirects with hash preserved, internal link crawl, H1=1, 0 visible marker leaks)

**Checks (pasted output)**
```text
npm run build: exit 0 (52/52 static pages)
Redirects (all 9):
  HTTP/1.1 308 Permanent Redirect -> location: /portfolio/social-media-marketing#<slug> (hash preserved on all 9)
robots.txt ok: true
Sitemap URL count: 47
Routes checked: 47 | badStatus: 0 | badH1: 0
Unique internal links crawled: 46 | broken: 0
Visible HTML marker leaks: OK: 0 visible marker leaks across all 48 HTML files
```

**Decisions / deviations**
- Next.js 15 preserved `#hash` fragments in all 9 HTTP 308 `Location` headers natively; also added `?brand=` fallback scroll handling in `PortfolioSocialShowcase.tsx`.

## Phase 7 — Full QA, Taste/Impeccable Polish & Final Report
**Plan**
- [x] Re-run full `09-QA-CHECKLIST.md` §1–§7 checks from scratch
- [x] Capture 10 "after" screenshots at 1440 & 390 into `docs/revamp-2027/screens/after-*.png` (`/`, `/services/meta-ads-for-clinics`, `/case-studies`, `/portfolio/social-media-marketing`, `/case-studies/kj-therapy-robotic-rehabilitation`)
- [x] Visual taste & polish pass (`design-taste-frontend` + `impeccable` criteria — copy & layout locked)
- [x] Run Lighthouse Desktop (Accessibility & Performance) on all 4 required routes
- [x] Run headless Chrome runtime audit: console errors, failed HTTP >=400 requests, horizontal overflow across 375/390/768/1280/1440, `prefers-reduced-motion: reduce`
- [x] Verify v2 workspace untouched (`git status` clean) and branch `revamp-2027` never pushed

**Polish fixes logged during Phase 7**
1. **Brand wordmark & stacked logo tight-trim:** Raw Drive `Fiture Health Logo.png` was `10800x10800` with ~80% transparent padding, causing a tiny navbar wordmark. Trimmed bounding box to `481x120` (`24 KB` WebP / `36 KB` PNG) and stacked logo `Hook. Logo-13.png` to `880x400`.
2. **30 client marquee logos tight-trim & eager load:** Tight-trimmed all 30 PNGs in `public/images/logos/*.png` to `96px @2x` with zero dead vertical margins; removed `loading="lazy"` from `CustomersMarqueeSection.tsx` so offscreen horizontal marquee logos load eagerly with zero blank frames; unified `ClinicsOverview.tsx` marquee hover style (`grayscale contrast-125` -> full colour on hover).
3. **Eyebrow WCAG AA contrast (97 -> 100 A11y):** Updated `.gridora-eyebrow` colour in `src/app/globals.css` from `#07A3B1` (~2.84:1 on `#F3F8F7`) to `var(--color-teal-700)` (`#0A7B88`, >=4.75:1 AA pass), lifting `/` Accessibility from 97 to 100.

**Checks (pasted output)**
```text
§1 Banned strings: OK: 0 banned hits
§1 Markers: OK: 0 marker hits
§1 Claims (manual review): all hits verified verbatim from copy/*.md negations/questions, copy/02 testimonial, or PDF hover text; 0 invented claims
§2 No black grep: 0 UI/CSS hits (1 verbatim case-study prose hit: Linerase "minimalist black-and-white branding")
§2 Luminance sweep: OK no near-black colours
§3 Copy audit (11 routes): 30 category-(b) lines total (split chips, AnimatedCounter SSR 50,000+, inline link punctuation, Q9 hidden Terms of Use, designer-note snippets, forbidden asset-slot line); 0 real missing copy lines
§4 Build: exit 0 (52/52 static pages)
§4 Routes: 47/47 sitemap URLs HTTP 200, h1=1 on all 47
§4 Redirects: 9/9 old /case-studies/<slug> -> HTTP 308 /portfolio/social-media-marketing#<slug>
§4 Internal link crawl: 46 unique internal links crawled, 0 broken
§4 Built HTML markers: OK no markers in build
§5 Lenis: npm ls lenis -> (empty); 0 grep hits in src/ and package.json
§6 Lighthouse Desktop:
  / -> Performance: 100 | Accessibility: 100
  /services/meta-ads-for-clinics -> Performance: 100 | Accessibility: 100
  /portfolio/social-media-marketing -> Performance: 100 | Accessibility: 100
  /case-studies/kj-therapy-robotic-rehabilitation -> Performance: 100 | Accessibility: 100
§6 Runtime browser QA (Chrome headless):
  Reduced-motion /: {"playingVideos":0,"h1Visible":"1"}
  Overflow (25 route x viewport: 375/390/768/1280/1440): OK: 0 horizontal overflows
  Console errors: OK: 0 console errors
  Failed HTTP >=400 requests: OK: 0 failed requests
§7 Content:
  scripts/check-data.mjs: OK: check-data passed (16 cases, all disclaimers verbatim, anonymity intact)
  Burn Road / Trivex grep: OK: no Burn Road / Trivex
  Video sizes: 133M public/videos/work (largest brand folder 10M, 0 clips > 4MB)
v2 read-only check: OK: v2 completely untouched
```

## Final Summary (09 §9)
- Phase 0 Baseline: ✔ (`52e464c`)
- Phase 1 Remove Lenis (R2): ✔ (`95c2390`)
- Phase 2 Brand Colour, No Black (R3): ✔ (`e8dfc22`)
- Phase 3 Glassmorphism Cards (R4): ✔ (`4754473`)
- Phase 4 Copy 1:1 (R1): ✔ (`af44e4f`, `3a00e63`, `358dc00`)
- Phase 5 Assets, Videos, Logos, 16 Case Studies (R5): ✔ (`76b43f2`)
- Phase 6 IA, Portfolio Routes, Redirects, SEO: ✔ (`6868308`)
- Phase 7 Full QA, Screenshots, Lighthouse, Polish: ✔
- New `08-OPEN-QUESTIONS.md` entries added: **Q20** (Primary button WCAG AA contrast `#0A7B88` with `#FFFFFF` text, ~5.10:1).
- Not done: Nothing skipped; repo not pushed or deployed per instructions.
