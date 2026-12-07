# 05 — Tech stack (inherited from v2; keep it)

## 1. Stack

| Layer | Package / version (v2 `package.json`) | Note |
|---|---|---|
| Framework | `next` ^15.3.3, App Router | Do **not** upgrade the major version. |
| UI | `react` / `react-dom` ^19.1.0 | |
| Language | `typescript` ^5.8.3 | `strict`, path alias `@/*` → `src/*` |
| Styling | `tailwindcss` ^4.1.7 + `@tailwindcss/postcss` | Tokens live in `src/app/globals.css` under `@theme inline`. There is no `tailwind.config.*`. |
| Motion | `gsap` ^3.15.1 (+ ScrollTrigger, dynamically imported in components) | Keep |
| Smooth scroll | `lenis` ^1.3.2 | **Remove in Phase 1 (R2)** |
| Icons | `lucide-react` ^0.511.0 | Keep, and don't add another icon set |
| Utils | `clsx` + `tailwind-merge` → `cn()` in `src/lib/utils.ts` | |
| Font | Inter, self-hosted in `public/fonts/` | Keep |
| Images | `next.config.ts` → `images.unoptimized: true` | Keep. Pre-size images yourself (WebP, ≤ 2560px wide, ≤ 300 KB hero / 150 KB cards). |
| Hosting | Vercel | Node **≥ 22**. Vercel no longer builds on Node 20, and new projects default to 26. Add `"engines": { "node": ">=22" }` to `package.json`. The local machine runs Node 26. |
| Dev port | 3055 (`npm run dev`) | |

Scripts: `dev`, `build`, `start` and `lint` (`next lint`; if it is deprecated or noisy on this Next version, record that and keep going).

## 2. Folder map (v2, carried into v3)

```
src/
  app/
    layout.tsx               # providers: SmoothScrollProvider (becomes native), VideoModalProvider; navbar + footer
    globals.css              # @theme tokens, utilities, reel/blur CSS, (lenis CSS → delete)
    page.tsx                 # homepage section order
    about/ services/ services/[slug]/ clinics/ clinics/[slug]/
    case-studies/ case-studies/[slug]/ resources/ resources/[slug]/ contact/ privacy/
    portfolio/               # NEW in v3: page.tsx, web-design-development/, social-media-marketing/
  components/
    home/       XweatherHero, CustomersMarqueeSection, ClinicalImpactSection, WorkspaceSection,
                SolutionsPipelineSection, InsightsSection, HowItWorksSection, AboutSection,
                FaqSection, GetStartedSection, ClosingCtaSection (unused in v2)
    layout/     XweatherNavbar, GridoraFooter
    pages/      ServiceDetailPageTemplate, ServicesShowcase, ClinicDetailPageTemplate,
                ClinicsOverview, CaseStudiesExplorer, ResourcesHub
    providers/  SmoothScrollProvider, VideoModalProvider
    shared/     PatientDiscoveryMap
    ui/         AnimatedCounter, LiquidTabGroup, TactileButton, LiveGradientCanvas, StarfieldAtmosphereCanvas
  data/
    site-data.ts             # SITE_META, VERIFIED_CLIENTS, FEATURED_VIDEOS, HOMEPAGE_CORE_SERVICES,
                             # FITURE_DIFFERENCE_SLIDES, WHO_WE_WORK_WITH, CLINIC_SEGMENTS,
                             # VERIFIED_PERFORMANCE_METRICS, TESTIMONIALS, PORTFOLIO_CASES,
                             # ONBOARDING_STEPS, ENGAGEMENT_MODELS, FAQ_ITEMS, RESOURCES_ARTICLES
    services-detail-data.ts  # ServiceDetailPageData + SERVICE_DETAIL_PAGES (8 keys → 9 in v3)
    clinics-data.ts          # ClinicSpecialtyData (8 slugs)
    assets.ts                # MEDIA_ASSETS
    # NEW in v3:
    case-studies-data.ts     # 16 CaseStudy records (see §4)
    portfolio-data.ts        # web screenshots + social video items
    media-manifest.ts        # generated list of /public/videos/** with posters (see 07)
public/
  fonts/ images/{articles,brand,clients,clinics,hero,instagram,portfolio,reels,resources,team,videos}
  videos/work/<client-slug>/NN.mp4 + NN.jpg   # NEW (07)
  images/logos/<client-slug>.png              # NEW (07)
```

**Data-driven rule:** components read from `src/data/*`. When copy changes, **edit the data files**, not JSX string literals. If a component has hard-coded strings (most home sections do), move them into a `HOME_*` export in `site-data.ts`, or into a new `src/data/home-data.ts`, while you replace them. This makes copy QA greppable.

## 3. How to add a route (pattern)

1. Create `src/app/<route>/page.tsx` as a Server Component. Export `metadata` (`title`, `description`, `alternates.canonical`, `openGraph`).
2. Dynamic routes: export `generateStaticParams()` from the data keys and `generateMetadata()` per item. Return `notFound()` for unknown slugs.
3. Compose the page from existing components (`pages/*`, `home/*` patterns). A new component is allowed only as a thin wrapper reusing existing pieces.
4. Add the route to `XweatherNavbar` (mega-menu data), the footer (if listed) and `app/sitemap.ts` (create it if missing, listing all static and dynamic routes).
5. JSON-LD:
   - `Organization`/`MedicalBusiness` (legalName `FITURE HEALTH PTE. LTD.`, address from `03` §7) in the root layout;
   - `FAQPage` on pages with FAQs;
   - `BreadcrumbList` on detail pages;
   - `Article` on resources;
   - `CreativeWork` on case studies.

## 4. New data shapes

```ts
// src/data/case-studies-data.ts
export interface CaseStudy {
  slug: string;
  title: string;                 // H1, verbatim (03 §6.1)
  eyebrow?: string;              // e.g. "Case Study: Dental Clinic Marketing & Lead Generation"
  named: boolean;                // true only for KJ Therapy, Ikare, Crystal Tomato®, Linerase, VisioPro®
  brand?: string;                // only when named
  industry: string;              // filter value
  profile: { label: string; value: string }[];   // Clinic Profile / Services / Market Focus / Target Audience / Clinical Focus / Partnership
  sections: { heading: string; paragraphs?: string[]; bullets?: { lead?: string; text: string }[] }[];
  results?: { value: string; label: string }[];  // exact strings; render as stat tiles ONLY when disclaimer exists
  disclaimer?: string;           // verbatim from source; never written by the agent (cases 5 and 10 have none, see 03 §6.2)
  faqs?: { question: string; answer: string }[];
  closing?: string[];
  media?: { videos?: string[]; images?: string[]; logo?: string }; // only when named
}
```

```ts
// src/data/portfolio-data.ts
export interface PortfolioVideo { id: string; brand: string; brandSlug: string; src: string; poster: string; contentType?: string; specialty?: string; }
export interface PortfolioWebsite { id: string; brand: string; image: string; href?: string; }
```

Write a tiny unit-free sanity script, `scripts/check-data.mjs` (optional). It should assert three things: stat tiles render only for cases with a `disclaimer`; every disclaimer string exists verbatim in `copy/40-case-studies.md`; no anonymous case has `media`.

## 5. Video handling

Raw files are fetched by `bash scripts/fetch-drive-assets.sh` into `_incoming/` (git-ignored). Then transcode them (ffmpeg is available at `/opt/homebrew/bin/ffmpeg`):

```bash
# one file → 720p-wide-max, H.264, no audio, faststart, ~1.2–1.8 Mbps
ffmpeg -y -i "$in" -vf "scale='min(720,iw)':-2:flags=lanczos,fps=30" \
  -c:v libx264 -profile:v high -preset slow -crf 26 -maxrate 1800k -bufsize 3600k \
  -pix_fmt yuv420p -movflags +faststart -an "$out.mp4"
# poster at 0.5s
ffmpeg -y -ss 0.5 -i "$out.mp4" -frames:v 1 -vf "scale=540:-2" -q:v 4 "$out.jpg"
```

- Keep sound only if a clip needs it, and only where the user unmutes (`-c:a aac -b:a 96k`). The default is `-an`.
- Target ≤ 4 MB per clip. If a clip is longer than 45 s, trim it to the first 30 s for the reel (`-t 30`) and note this in `PROGRESS.md`.
- Commit the processed outputs in `public/videos/work/**`. **Do not** commit `_incoming/`. If the total is over ~150 MB, stop adding clips (3 per brand max) and log it.
- Optional helper: `scripts/process-videos.sh`, which loops the manifest and writes to `public/videos/work/<brand-slug>/NN.mp4|jpg` plus `src/data/media-manifest.ts`.

## 6. Redirects

Edit `next.config.ts`:

```ts
const nextConfig: NextConfig = {
  images: { unoptimized: true },
  async redirects() {
    const old = ["ezra-clinic","illumia-medical","dermally","papilla","redefine-perfection","the-skincare-clinic","betterlife-clinic","stem-cell-first","msdermatology"];
    return old.map((s) => ({ source: `/case-studies/${s}`, destination: `/portfolio/social-media-marketing#${s}`, permanent: true }));
  },
};
```

## 7. Git

- v3 starts as a copy of v2 **including** `.git` (Phase 0). Create branch `revamp-2027`.
- Rename the remote `origin` to `v2-origin`. **Do not push** anything. Deploy is the human's decision.
- Commit per phase (conventional commits). Never commit `.env*`, `_incoming/` or `node_modules/`.
