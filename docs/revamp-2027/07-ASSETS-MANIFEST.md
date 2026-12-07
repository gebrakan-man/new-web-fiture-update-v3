# 07 — Assets manifest (R5)

## 1. Sources

| Source | Link / ID | Contains |
|---|---|---|
| Video and asset Drive folder (client) | `https://drive.google.com/drive/folders/1jmqwCotdim-guArJ0UEKs33ylKvVvT1j` | `CaseStudies/<Brand>/` (62 mp4 plus screenshots), `Logo/`, `Images/` (platform hub), `BrandGuide/` |
| Master copy doc | `1RHTGirHWfUYlBhOtMJEQPu10pvoZXKE16Ef4j_wiaDk` | Already exported to `copy/` |
| Case studies doc | `1SL8BAXvU4clVhCy6jS3PdN0Q6RSYciw8YcFGJQWBhT4` | Already exported to `copy/40-case-studies.md` |
| File-level manifest | `docs/revamp-2027/assets/drive-manifest.tsv` | 144 rows, `kind<TAB>drive_file_id<TAB>path` |
| v2 media already in repo | `public/images/**` | Portfolio website screenshots (`portfolio/*-full.jpg`), team photos, clinic photos, reel posters, v2 client logos |

## 2. Download (Phase 5, step 1)

Run this from the v3 root, **after Phase 0** (the copy of v2 brings `.gitignore`):

```bash
bash scripts/fetch-drive-assets.sh          # mp4, png, jpg, pdf (skips PSDs)
# bash scripts/fetch-drive-assets.sh --all  # also PSDs (~large, not needed for the site)
```

- Output: `_incoming/<path from manifest>`. The script adds `_incoming/` to `.gitignore`.
- Failures are listed in `_incoming/_failed.txt`. Re-run the script to resume (it skips existing non-empty files).
- **Verify the type.** Drive sometimes returns an HTML page instead of the file. Check with `file _incoming/**/*.mp4 | grep -v "ISO Media"`. Any hit is a failed download. Delete it and re-run.
- Folder names contain spaces, and `CaseStudies/Astria ` has a **trailing space**. Always quote paths.

### 2.1 What's in `CaseStudies/` (mp4 count)

ARTE 4 · Astria 3 · Betterlife 3 (+ 4 images) · Cove Medispa 3 · Cove Ortho 3 · Crystal Tomato 3 (+ 4 images) · Elevate Dental 3 · Elixir 3 · Eu Yan Sang 4 · Eu Yan Sang TCM 3 · Ezra Clinic 2 · FDC 3 · J Medical 3 (+1) · KJ Therapy 3 · Linerase 3 (+1) · Mirae 3 · The Hera Clinic 2 · The Skincare Clinic 3 · Ultimed 3 · VisioPro 1 (+1) · iKare 4 (+2)

Filenames are Instagram hashes (`AQM…mp4`). Rename them on processing (§3).

## 3. Processing → `public/`

| Input | Output | Rule |
|---|---|---|
| `_incoming/CaseStudies/<Brand>/*.mp4` | `public/videos/work/<brand-slug>/01.mp4`, `02.mp4`, … plus `01.jpg` posters | Transcode per `05` §5 (≤ 720px wide, H.264, `-an`, faststart, ≤ ~4 MB). Order by original filename. Max 3 per brand. |
| `_incoming/CaseStudies/<Brand>/*.{png,jpg}` | `public/images/work/<brand-slug>/NN.webp` | `cwebp -q 80` or `ffmpeg -i in -q:v 80 out.webp`. Max 1600px wide. |
| `_incoming/Logo/Fiture Health Logo.png` | `public/images/brand/fiture-health-logo.png` (plus WebP) | Compare with the v2 logo in `public/images/brand/`. Use the Drive one if it differs (it is the source of truth). Alt `Fiture Health`. |
| `_incoming/Logo/Hook. Logo-13.png` | `public/images/brand/fiture-health-logo-stacked.png` | Checked: this is the **stacked** Fiture Health logo (cross mark above "fiture health", blue-to-mint on transparent). Use it where a square or stacked lockup fits (OG image base, mobile menu, footer on narrow screens). The favicon may use its cross mark (crop). Never recolour the logo. |
| `_incoming/Images/Fiture_Platform_Hub_1600x1000.png` | `public/images/brand/platform-hub-wide.webp` | Homepage, under Our Services (wide). See §5. |
| `_incoming/Images/Fiture_Platform_Hub_1080x1350_.png` | `public/images/brand/platform-hub-square.webp` | SEO/GEO/AEO page. See §5. |
| `_incoming/BrandGuide/Material…/Logo/NN_FitureHealth_<Name>.png` (30) | `public/images/logos/<name-slug>.png` (trimmed, transparent, height 96px @2x) | Client marquee (§4). |
| `_incoming/BrandGuide/Material…/Case Study (…)/01–09_FitureHealth_CaseStudy.*` + `00_Case study - Hover Text Info.pdf` + `00_Developer note.png` | `public/images/portfolio/cases/<slug>.webp` | The 9 brand hover cards (`PORTFOLIO_CASES`). Hover text comes **verbatim** from the PDF. Read it with `pdftotext` and map number → brand by order. The dev note defines the overlay: `#53B1CB` at 20% on the image, a text plate `#08506D` at 90–95%. A reference copy is at `assets/ref-brandguide-casestudy-hover-devnote.png`. |
| `_incoming/BrandGuide/Preview in JPG/*.jpg` | none | These show the **old** site design. Do not use them as assets or as layout reference. |
| `BrandGuide/*.psd` | none | Not needed. |

Brand slugs: lowercase kebab-case of the folder name, trimmed (`Astria ` → `astria`, `Eu Yan Sang TCM` → `eu-yan-sang-tcm`, `iKare` → `ikare`, `The Skincare Clinic` → `the-skincare-clinic`).

Generate `src/data/media-manifest.ts` from what actually landed in `public/videos/work/**`, so components never point at missing files.

## 4. Client logos (marquee, homepage [03])

The source of truth is the 30 files in the Drive `Logo/` folder:

ChiropracticFirst, TSC (The Skincare Clinic), illumiaface, illumiamedical, PicassoPS, Betterlife, EYStcm, MSDermatology, AsfordDentalCentre, EzraClinic, SozoAesthetic, DrWongBB, AstriaAesthetic, RedefinePerfection, illumiaTherapeutics, Papilla, CommonTCM, OneWellnessMedical, Dermally, TheGreenOnion, EGAClinic, HealingHandsChiro, TranscendPhysiotherapy, A&G, AmazingHearing, AscendEyeClinic, BMJ-Physiotherapy, BR-Aesthetic, CG210, Oligio.

- Replace `VERIFIED_CLIENTS` with these 30. The client supplied them in the website material folder, which counts as permission for website use. `08` Q14 still asks for written confirmation, but this does not block.
- v2 logos **not** in this set (`parkway.png`, `clarion.png`, `stemcell.png`, `jmedical.png`): **remove them from the marquee** and log `08` Q6. J Medical appears in a testimonial attribution and in a video folder, but it has no supplied logo.
- Marquee style: logos in monochrome teal (`filter` or a pre-tinted PNG) at 60% opacity, full colour on hover. Keep v2 marquee speed and reduced-motion behaviour (static grid).

## 5. Platform-hub / discovery map

Client comment 3/12/26: Fiture is in the centre, connected to Google, Google Maps, ChatGPT, Gemini, Perplexity, Copilot, Instagram, Facebook, TikTok, YouTube, Google Ads, Meta Ads, the clinic website and WhatsApp. The wide version goes on the homepage under Our Services, and the square version on the SEO/GEO/AEO page.

- v2 already has `PatientDiscoveryMap.tsx`, an animated GSAP version.
- **Keep the component.** Recolour it to the tokens and make sure all 14 platforms are present.
- Use the client PNGs as the **reduced-motion and no-JS fallback**, and as a visual cross-check.
- If the animated version can't match the client art's layout after recolouring, use the PNG (`next/image`, `alt="Fiture Health connected to Google, Google Maps, ChatGPT, Gemini, Perplexity, Copilot, Instagram, Facebook, TikTok, YouTube, Google Ads, Meta Ads, clinic website and WhatsApp"`). Log the choice.

## 6. Where each asset goes

| Placement | Assets |
|---|---|
| Hero background / showreel (`Watch Our Showreel`) | There is no dedicated showreel file. The `VideoModalProvider` plays a **sequence of 4–6 real clips** from `public/videos/work/**` (mixed brands). Use the v2 hero image or poster as the backdrop. Log `08` Q12. |
| Homepage `ClinicalImpactSection` reel | 6 clips from 6 different brands, one per content-type chip where you can tell (otherwise in order). Any brand in §2.1 is allowed, labelled with brand name plus chip only (`03` §6.4). |
| Homepage [09] portfolio cards | The 9 brand hover cards (§3) plus website screenshots. |
| `/portfolio/social-media-marketing` | (a) The **9 brand hover cards**. Each card's element `id` is the **old v2 case slug** (`ezra-clinic`, `illumia-medical`, `dermally`, `papilla`, `redefine-perfection`, `the-skincare-clinic`, `betterlife-clinic`, `stem-cell-first`, `msdermatology`), so the redirects in `06` §4 land on it. (b) All processed brand clips grouped by brand, each group with `id="work-<brand-slug>"`. The `work-` prefix avoids duplicate ids with the hover cards (for example `ezra-clinic` vs `work-ezra-clinic`). |
| `/portfolio/web-design-development` | `public/images/portfolio/*-full.jpg` (v2) plus iKare website images from Drive. |
| Service pages §06 portfolio strips | 3–6 relevant clips or screenshots per page (Meta / Google / Social → clips; Website → screenshots; Brand marketing → Crystal Tomato, Linerase, VisioPro, Eu Yan Sang). |
| Case studies 12–16 | Their own brand folder only (`03` §6.4). |
| Case studies 1–11 | No brand media. Use neutral clinic imagery already in `public/images/clinics/`. |
| About | v2 `team.webp` / `team-studio.png`. |

## 7. Budget and hygiene

- Total `public/videos` ≤ ~150 MB. At most one video per page with `preload="metadata"`; all others use `preload="none"`.
- Every `<img>` and `<video>` poster has meaningful `alt` text or an `aria-label`. No claims in alt text, and no patient names.
- Never hot-link Drive or Instagram URLs in production code. Serve everything from `public/`.
