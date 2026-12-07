# PROGRESS — Fiture Health revamp 2027 (v3)

| Phase | Status | Commit | Notes |
|---|---|---|---|
| 0 Baseline | DONE | pending | Copied v2 baseline, branch `revamp-2027`, Node 26.9, build green, 6 before screenshots saved |
| 1 Remove scroll effect (R2) | IN PROGRESS | | Removing Lenis only; keeping all other v2 effects |
| 2 Colour (R3) | TODO | | FH brand teal palette; zero black/near-black |
| 3 Glass (R4) | TODO | | `.glass-*` utilities applied over tint/gradient/media only |
| 4 Copy 1:1 (R1) | TODO | | Verbatim copy from `docs/revamp-2027/copy/*.md` across all routes |
| 5 Assets & case studies (R5) | TODO | | Drive fetch, ffmpeg transcode, 30 logos, 16 case studies, 9 hover cards |
| 6 IA, nav, redirects, SEO | TODO | | Portfolio routes, IG/FB service, nav, 308 redirects, metadata, JSON-LD, sitemap |
| 7 QA & polish | TODO | | Full `09-QA-CHECKLIST.md`, Lighthouse, taste/impeccable review, final report |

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
